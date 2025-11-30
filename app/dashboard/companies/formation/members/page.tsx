"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useFormation } from "@/contexts/FormationContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Trash2 } from "lucide-react";

interface Member {
  id?: string;
  fullName: string;
  email: string;
  phone: string;
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  ownershipPercentage: number;
  role: string;
  ssn?: string;
  citizenship: string;
  isPrimaryContact: boolean;
}

export default function MembersPage() {
  const router = useRouter();
  const { formationData, updateFormationData, goToNextStep, goToPreviousStep, saveAsDraft } = useFormation();
  
  const [members, setMembers] = useState<Member[]>(
    formationData.members && formationData.members.length > 0
      ? formationData.members
      : [
          {
            fullName: "",
            email: "",
            phone: "",
            address: {
              street: "",
              city: "",
              state: "",
              zipCode: "",
              country: "US",
            },
            ownershipPercentage: 0,
            role: "Member",
            citizenship: "US",
            isPrimaryContact: true,
          },
        ]
  );

  const totalOwnership = members.reduce((sum, m) => sum + (m.ownershipPercentage || 0), 0);
  const ownershipError = totalOwnership !== 100 && members.length > 0;

  const updateMember = (index: number, field: keyof Member | string, value: any) => {
    const updated = [...members];
    if (field.includes(".")) {
      const [parent, child] = field.split(".");
      (updated[index] as any)[parent][child] = value;
    } else {
      (updated[index] as any)[field] = value;
    }
    setMembers(updated);
  };

  const addMember = () => {
    setMembers([
      ...members,
      {
        fullName: "",
        email: "",
        phone: "",
        address: {
          street: "",
          city: "",
          state: "",
          zipCode: "",
          country: "US",
        },
        ownershipPercentage: 0,
        role: "Member",
        citizenship: "US",
        isPrimaryContact: false,
      },
    ]);
  };

  const removeMember = (index: number) => {
    if (members.length > 1) {
      setMembers(members.filter((_, i) => i !== index));
    }
  };

  const handleContinue = async () => {
    if (ownershipError) {
      alert("Total ownership percentage must equal 100%");
      return;
    }

    const hasPrimaryContact = members.some((m) => m.isPrimaryContact);
    if (!hasPrimaryContact) {
      alert("Please designate at least one primary contact");
      return;
    }

    updateFormationData("step4", { members });
    await saveAsDraft();
    goToNextStep();
    router.push("/dashboard/companies/formation/packages");
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Owner/Member Information
        </h2>
        <p className="text-gray-600">
          Add all members or shareholders of your business
        </p>
      </div>

      {members.map((member, index) => (
        <Card key={index}>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Member {index + 1}</CardTitle>
              {members.length > 1 && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => removeMember(index)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label>Full Legal Name *</Label>
                <Input
                  value={member.fullName}
                  onChange={(e) => updateMember(index, "fullName", e.target.value)}
                  placeholder="John Doe"
                />
              </div>
              <div>
                <Label>Email Address *</Label>
                <Input
                  type="email"
                  value={member.email}
                  onChange={(e) => updateMember(index, "email", e.target.value)}
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <Label>Phone Number *</Label>
                <Input
                  type="tel"
                  value={member.phone}
                  onChange={(e) => updateMember(index, "phone", e.target.value)}
                  placeholder="+1 (555) 123-4567"
                />
              </div>
              <div>
                <Label>Citizenship/Residency *</Label>
                <Select
                  value={member.citizenship}
                  onValueChange={(value) => updateMember(index, "citizenship", value)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-white/80 backdrop-blur-sm border-gray-200 shadow-lg">
                    <SelectItem value="US">US Citizen</SelectItem>
                    <SelectItem value="Non-US">Non-US Resident</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Ownership Percentage (%) *</Label>
                <Input
                  type="number"
                  min="0"
                  max="100"
                  step="0.01"
                  value={member.ownershipPercentage || ""}
                  onChange={(e) =>
                    updateMember(index, "ownershipPercentage", parseFloat(e.target.value) || 0)
                  }
                  placeholder="50"
                />
              </div>
              <div>
                <Label>Role *</Label>
                <Select
                  value={member.role}
                  onValueChange={(value) => updateMember(index, "role", value)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-white/80 backdrop-blur-sm border-gray-200 shadow-lg">
                    <SelectItem value="Managing Member">Managing Member</SelectItem>
                    <SelectItem value="Member">Member</SelectItem>
                    <SelectItem value="Shareholder">Shareholder</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Residential Address *</Label>
              <Input
                value={member.address.street}
                onChange={(e) => updateMember(index, "address.street", e.target.value)}
                placeholder="Street Address"
                className="mb-2"
              />
              <div className="grid md:grid-cols-3 gap-2">
                <Input
                  value={member.address.city}
                  onChange={(e) => updateMember(index, "address.city", e.target.value)}
                  placeholder="City"
                />
                <Input
                  value={member.address.state}
                  onChange={(e) => updateMember(index, "address.state", e.target.value)}
                  placeholder="State"
                />
                <Input
                  value={member.address.zipCode}
                  onChange={(e) => updateMember(index, "address.zipCode", e.target.value)}
                  placeholder="ZIP Code"
                />
              </div>
            </div>

            <div className="flex items-center gap-4">
              <input
                type="checkbox"
                checked={member.isPrimaryContact}
                onChange={(e) => {
                  const updated = members.map((m, i) => ({
                    ...m,
                    isPrimaryContact: i === index ? e.target.checked : false,
                  }));
                  setMembers(updated);
                }}
                className="h-4 w-4"
              />
              <Label>Primary Contact</Label>
            </div>
          </CardContent>
        </Card>
      ))}

      <div className="flex justify-between items-center">
        <Button variant="outline" onClick={addMember}>
          <Plus className="h-4 w-4 mr-2" />
          Add Member
        </Button>
        <div className="text-right">
          <p className="text-sm text-gray-600">
            Total Ownership: <span className={ownershipError ? "text-red-600 font-bold" : "font-semibold"}>{totalOwnership.toFixed(2)}%</span>
          </p>
          {ownershipError && (
            <p className="text-xs text-red-600 mt-1">
              Ownership must equal 100%
            </p>
          )}
        </div>
      </div>

      <div className="flex justify-between pt-6">
        <Button
          variant="outline"
          onClick={() => {
            goToPreviousStep();
            router.push("/dashboard/companies/formation/company-details");
          }}
        >
          Back
        </Button>
        <Button
          onClick={handleContinue}
          disabled={ownershipError}
          className="bg-blue-600 hover:bg-blue-700"
        >
          Continue to Packages
        </Button>
      </div>
    </div>
  );
}

