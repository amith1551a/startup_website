"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useFormation } from "@/contexts/FormationContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Trash2, Users, Percent, Mail, Phone, MapPin, User, Crown, Building2 } from "lucide-react";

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
    <div className="space-y-8">
      {/* Enhanced Header Section */}
      <div className="text-center space-y-4 mb-10">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg shadow-blue-500/25 mb-4">
          <Users className="h-8 w-8 text-white" />
        </div>
        <h2 className="text-4xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 bg-clip-text text-transparent mb-3">
          Owner/Member Information
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Add all members or shareholders of your business. Ensure ownership percentages total 100%.
        </p>
      </div>

      {/* Member Cards */}
      <div className="space-y-6">
        {members.map((member, index) => (
          <Card 
            key={index}
            className="relative overflow-hidden border-2 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10 hover:border-blue-300 group"
          >
            {/* Gradient Accent Bar */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
            
            <CardHeader className="bg-gradient-to-br from-gray-50 to-blue-50/30 pb-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-white font-bold shadow-md">
                    {index + 1}
                  </div>
                  <div>
                    <CardTitle className="text-xl font-semibold text-gray-900 flex items-center gap-2">
                      <User className="h-5 w-5 text-blue-600" />
                      Member {index + 1}
                    </CardTitle>
                    {member.isPrimaryContact && (
                      <div className="flex items-center gap-1 mt-1">
                        <Crown className="h-3 w-3 text-amber-500" />
                        <span className="text-xs font-medium text-amber-600">Primary Contact</span>
                      </div>
                    )}
                  </div>
                </div>
                {members.length > 1 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeMember(index)}
                    className="text-red-500 hover:text-red-700 hover:bg-red-50 transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </CardHeader>
            
            <CardContent className="pt-6 space-y-6">
              {/* Personal Information Section */}
              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide flex items-center gap-2">
                  <User className="h-4 w-4" />
                  Personal Information
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                      <User className="h-3.5 w-3.5 text-gray-400" />
                      Full Legal Name *
                    </Label>
                    <Input
                      value={member.fullName}
                      onChange={(e) => updateMember(index, "fullName", e.target.value)}
                      placeholder="John Doe"
                      className="transition-all focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                      <Mail className="h-3.5 w-3.5 text-gray-400" />
                      Email Address *
                    </Label>
                    <Input
                      type="email"
                      value={member.email}
                      onChange={(e) => updateMember(index, "email", e.target.value)}
                      placeholder="john@example.com"
                      className="transition-all focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                      <Phone className="h-3.5 w-3.5 text-gray-400" />
                      Phone Number *
                    </Label>
                    <Input
                      type="tel"
                      value={member.phone}
                      onChange={(e) => updateMember(index, "phone", e.target.value)}
                      placeholder="+1 (555) 123-4567"
                      className="transition-all focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-gray-700">Citizenship/Residency *</Label>
                    <Select
                      value={member.citizenship}
                      onValueChange={(value) => updateMember(index, "citizenship", value)}
                    >
                      <SelectTrigger className="transition-all focus:ring-2 focus:ring-blue-500">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-white/95 backdrop-blur-sm border-gray-200 shadow-xl">
                        <SelectItem value="US">US Citizen</SelectItem>
                        <SelectItem value="Non-US">Non-US Resident</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              {/* Business Information Section */}
              <div className="space-y-4 pt-4 border-t border-gray-100">
                <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide flex items-center gap-2">
                  <Building2 className="h-4 w-4" />
                  Business Information
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                      <Percent className="h-3.5 w-3.5 text-gray-400" />
                      Ownership Percentage (%) *
                    </Label>
                    <Input
                      type="number"
                      min="0"
                      max="100"
                      step="0.01"
                      value={member.ownershipPercentage || ""}
                      onChange={(e) =>
                        updateMember(index, "ownershipPercentage", parseFloat(e.target.value) || 0)
                      }
                      placeholder="50.00"
                      className="transition-all focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                    {member.ownershipPercentage > 0 && (
                      <div className="mt-2">
                        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-500"
                            style={{ width: `${Math.min(member.ownershipPercentage, 100)}%` }}
                          ></div>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-gray-700">Role *</Label>
                    <Select
                      value={member.role}
                      onValueChange={(value) => updateMember(index, "role", value)}
                    >
                      <SelectTrigger className="transition-all focus:ring-2 focus:ring-blue-500">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-white/95 backdrop-blur-sm border-gray-200 shadow-xl">
                        <SelectItem value="Managing Member">Managing Member</SelectItem>
                        <SelectItem value="Member">Member</SelectItem>
                        <SelectItem value="Shareholder">Shareholder</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              {/* Address Section */}
              <div className="space-y-4 pt-4 border-t border-gray-100">
                <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  Residential Address *
                </h3>
                <div className="space-y-3">
                  <Input
                    value={member.address.street}
                    onChange={(e) => updateMember(index, "address.street", e.target.value)}
                    placeholder="Street Address"
                    className="transition-all focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                  <div className="grid md:grid-cols-3 gap-3">
                    <Input
                      value={member.address.city}
                      onChange={(e) => updateMember(index, "address.city", e.target.value)}
                      placeholder="City"
                      className="transition-all focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                    <Input
                      value={member.address.state}
                      onChange={(e) => updateMember(index, "address.state", e.target.value)}
                      placeholder="State"
                      className="transition-all focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                    <Input
                      value={member.address.zipCode}
                      onChange={(e) => updateMember(index, "address.zipCode", e.target.value)}
                      placeholder="ZIP Code"
                      className="transition-all focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
              </div>

              {/* Primary Contact Toggle */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                <input
                  type="checkbox"
                  id={`primary-${index}`}
                  checked={member.isPrimaryContact}
                  onChange={(e) => {
                    const updated = members.map((m, i) => ({
                      ...m,
                      isPrimaryContact: i === index ? e.target.checked : false,
                    }));
                    setMembers(updated);
                  }}
                  className="h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-2 focus:ring-blue-500 cursor-pointer transition-all"
                />
                <Label 
                  htmlFor={`primary-${index}`}
                  className="text-sm font-medium text-gray-700 cursor-pointer flex items-center gap-2"
                >
                  <Crown className="h-4 w-4 text-amber-500" />
                  Set as Primary Contact
                </Label>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Add Member & Ownership Summary */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-6 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl border border-blue-100">
        <Button 
          variant="outline" 
          onClick={addMember}
          className="bg-white hover:bg-blue-50 border-blue-200 hover:border-blue-300 transition-all shadow-sm hover:shadow-md"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Member
        </Button>
        
        <div className="flex flex-col items-end gap-2">
          <div className="flex items-center gap-3">
            <div className="text-sm font-medium text-gray-700">Total Ownership:</div>
            <div className={`text-2xl font-bold ${ownershipError ? "text-red-600" : "text-green-600"}`}>
              {totalOwnership.toFixed(2)}%
            </div>
          </div>
          {ownershipError && (
            <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 px-3 py-1.5 rounded-lg border border-red-200">
              <span className="font-medium">⚠</span>
              <span>Ownership must equal 100%</span>
            </div>
          )}
          {!ownershipError && totalOwnership === 100 && (
            <div className="flex items-center gap-2 text-sm text-green-600 bg-green-50 px-3 py-1.5 rounded-lg border border-green-200">
              <span>✓</span>
              <span>Ownership complete</span>
            </div>
          )}
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between items-center pt-6 border-t border-gray-200">
        <Button
          variant="outline"
          onClick={() => {
            goToPreviousStep();
            router.push("/dashboard/companies/formation/company-details");
          }}
          className="px-6 hover:bg-gray-50 transition-all"
        >
          Back
        </Button>
        <Button
          onClick={handleContinue}
          disabled={ownershipError}
          className="px-8 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Continue to Packages
        </Button>
      </div>
    </div>
  );
}

