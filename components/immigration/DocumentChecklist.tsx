"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Upload, FileText, Clock, AlertCircle } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type Document = {
  id: string;
  file_name: string;
  file_url: string;
  file_type: string;
  category: string;
  uploaded_at: string;
};

type RequiredDocument = {
  name: string;
  description: string;
  required: boolean;
  uploaded: boolean;
  document?: Document;
};

interface DocumentChecklistProps {
  caseId: string;
  visaType: "E2" | "L1" | "O1" | "EB5" | "H1B" | "GREEN_CARD";
}

// Define required documents by visa type
const getRequiredDocuments = (visaType: string): RequiredDocument[] => {
  const baseDocuments: RequiredDocument[] = [
    { name: "Passport", description: "Valid passport with at least 6 months validity", required: true, uploaded: false },
    { name: "Passport Photos", description: "Recent passport-sized photographs", required: true, uploaded: false },
    { name: "Birth Certificate", description: "Official birth certificate", required: true, uploaded: false },
  ];

  switch (visaType) {
    case "E2":
      return [
        ...baseDocuments,
        { name: "Investment Documentation", description: "Proof of investment in US business", required: true, uploaded: false },
        { name: "Business Plan", description: "Detailed business plan", required: true, uploaded: false },
        { name: "Financial Statements", description: "Business financial statements", required: true, uploaded: false },
        { name: "Source of Funds", description: "Documentation showing source of investment funds", required: true, uploaded: false },
      ];
    case "L1":
      return [
        ...baseDocuments,
        { name: "Employment Letter", description: "Letter from current employer", required: true, uploaded: false },
        { name: "Company Documentation", description: "US company incorporation documents", required: true, uploaded: false },
        { name: "Organizational Chart", description: "Company organizational structure", required: true, uploaded: false },
        { name: "Job Description", description: "Detailed job description", required: true, uploaded: false },
      ];
    case "O1":
      return [
        ...baseDocuments,
        { name: "Evidence of Extraordinary Ability", description: "Awards, publications, or recognition", required: true, uploaded: false },
        { name: "Recommendation Letters", description: "Letters from experts in your field", required: true, uploaded: false },
        { name: "Portfolio/Work Samples", description: "Examples of your work", required: true, uploaded: false },
        { name: "Employment Offer", description: "Job offer from US employer", required: true, uploaded: false },
      ];
    case "EB5":
      return [
        ...baseDocuments,
        { name: "Investment Evidence", description: "Proof of $800,000+ investment", required: true, uploaded: false },
        { name: "Business Plan", description: "Comprehensive business plan", required: true, uploaded: false },
        { name: "Source of Funds", description: "Documentation of investment source", required: true, uploaded: false },
        { name: "Job Creation Evidence", description: "Proof of job creation", required: true, uploaded: false },
      ];
    case "H1B":
      return [
        ...baseDocuments,
        { name: "Labor Condition Application", description: "LCA approval notice", required: true, uploaded: false },
        { name: "Employment Offer", description: "Job offer letter", required: true, uploaded: false },
        { name: "Educational Credentials", description: "Degree certificates and transcripts", required: true, uploaded: false },
        { name: "Resume/CV", description: "Detailed resume", required: true, uploaded: false },
      ];
    case "GREEN_CARD":
      return [
        ...baseDocuments,
        { name: "I-485 Form", description: "Application to Register Permanent Residence", required: true, uploaded: false },
        { name: "Medical Examination", description: "Medical exam results", required: true, uploaded: false },
        { name: "Police Clearance", description: "Police clearance certificates", required: true, uploaded: false },
        { name: "Affidavit of Support", description: "Form I-864 if applicable", required: true, uploaded: false },
      ];
    default:
      return baseDocuments;
  }
};

export function DocumentChecklist({ caseId, visaType }: DocumentChecklistProps) {
  const [requiredDocs, setRequiredDocs] = useState<RequiredDocument[]>([]);
  const [uploadedDocs, setUploadedDocs] = useState<Document[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDocuments();
  }, [caseId]);

  const fetchDocuments = async () => {
    setLoading(true);
    try {
      const supabase = createClient();
      const { data: documents, error } = await supabase
        .from("documents")
        .select("*")
        .eq("immigration_case_id", caseId)
        .eq("category", "IMMIGRATION");

      if (error) {
        console.error("Error fetching documents:", error);
      } else {
        setUploadedDocs(documents || []);
      }

      // Merge required documents with uploaded documents
      const required = getRequiredDocuments(visaType);
      const merged = required.map((reqDoc) => {
        const uploaded = documents?.find(
          (doc) => doc.file_name.toLowerCase().includes(reqDoc.name.toLowerCase())
        );
        return {
          ...reqDoc,
          uploaded: !!uploaded,
          document: uploaded,
        };
      });

      setRequiredDocs(merged);
    } catch (error) {
      console.error("Error fetching documents:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const supabase = createClient();
      const fileExt = file.name.split(".").pop();
      const fileName = `${caseId}/${Date.now()}.${fileExt}`;

      // Upload file to Supabase Storage
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from("documents")
        .upload(fileName, file);

      if (uploadError) {
        throw uploadError;
      }

      // Get public URL
      const { data: urlData } = supabase.storage
        .from("documents")
        .getPublicUrl(fileName);

      // Create document record
      const { error: insertError } = await supabase
        .from("documents")
        .insert({
          file_name: file.name,
          file_url: urlData.publicUrl,
          file_type: file.type,
          category: "IMMIGRATION",
          immigration_case_id: caseId,
        });

      if (insertError) {
        throw insertError;
      }

      // Refresh documents
      await fetchDocuments();
      
      // Reset file input
      if (event.target) {
        event.target.value = "";
      }
    } catch (error) {
      console.error("Error uploading document:", error);
      alert("Failed to upload document. Please try again.");
    }
  };

  const uploadedCount = requiredDocs.filter((doc) => doc.uploaded).length;
  const totalRequired = requiredDocs.filter((doc) => doc.required).length;
  const completionPercentage = totalRequired > 0 ? (uploadedCount / totalRequired) * 100 : 0;

  if (loading) {
    return (
      <Card>
        <CardContent className="py-12">
          <div className="text-center text-gray-500">Loading documents...</div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Document Checklist</CardTitle>
            <CardDescription>
              Required documents for your {visaType} visa application
            </CardDescription>
          </div>
          <div className="text-right">
            <p className="text-sm font-medium">
              {uploadedCount} of {totalRequired} uploaded
            </p>
            <p className="text-xs text-gray-500">{Math.round(completionPercentage)}% complete</p>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {requiredDocs.map((doc, index) => (
            <div
              key={index}
              className="flex items-start gap-4 p-4 border rounded-lg hover:bg-gray-50"
            >
              <div className="flex-shrink-0 mt-1">
                {doc.uploaded ? (
                  <CheckCircle className="h-5 w-5 text-green-600" />
                ) : (
                  <Clock className="h-5 w-5 text-gray-400" />
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h4 className="font-medium">{doc.name}</h4>
                  {doc.required && (
                    <Badge variant="outline" className="text-xs">
                      Required
                    </Badge>
                  )}
                  {doc.uploaded && (
                    <Badge className="bg-green-100 text-green-800 text-xs">
                      Uploaded
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-gray-600 mt-1">{doc.description}</p>
                {doc.document && (
                  <div className="mt-2 flex items-center gap-2 text-sm text-gray-500">
                    <FileText className="h-4 w-4" />
                    <span>{doc.document.file_name}</span>
                    <span className="text-xs">
                      ({new Date(doc.document.uploaded_at).toLocaleDateString()})
                    </span>
                  </div>
                )}
              </div>
              <div>
                {!doc.uploaded && (
                  <label>
                    <Button variant="outline" size="sm">
                      <Upload className="h-4 w-4 mr-2" />
                      Upload
                    </Button>
                    <input
                      type="file"
                      className="hidden"
                      onChange={handleFileUpload}
                      accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                    />
                  </label>
                )}
              </div>
            </div>
          ))}

          {requiredDocs.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              No documents required for this visa type.
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

