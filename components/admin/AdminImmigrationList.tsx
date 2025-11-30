"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, UserPlus, Eye } from "lucide-react";
import Link from "next/link";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

type ImmigrationCase = {
  id: string;
  visa_type: string;
  first_name: string;
  last_name: string;
  status: "PENDING" | "IN_PROGRESS" | "UNDER_REVIEW" | "APPROVED" | "DENIED" | "WITHDRAWN";
  priority: "LOW" | "MEDIUM" | "HIGH" | "URGENT";
  created_at: string;
  user?: {
    id: string;
    name: string;
    email: string;
  };
  attorney?: {
    id: string;
    name: string;
    email: string;
  } | null;
};

type CaseStatus = "PENDING" | "IN_PROGRESS" | "UNDER_REVIEW" | "APPROVED" | "DENIED" | "WITHDRAWN" | "ALL";

export function AdminImmigrationList() {
  const [cases, setCases] = useState<ImmigrationCase[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<CaseStatus>("ALL");
  const [visaTypeFilter, setVisaTypeFilter] = useState<string>("ALL");
  const [attorneys, setAttorneys] = useState<Array<{ id: string; name: string; email: string }>>([]);
  const [selectedCase, setSelectedCase] = useState<ImmigrationCase | null>(null);
  const [assignDialogOpen, setAssignDialogOpen] = useState(false);
  const [selectedAttorneyId, setSelectedAttorneyId] = useState<string>("");
  const [newStatus, setNewStatus] = useState<ImmigrationCase["status"]>("PENDING");
  const [newPriority, setNewPriority] = useState<ImmigrationCase["priority"]>("MEDIUM");

  useEffect(() => {
    fetchCases();
    fetchAttorneys();
  }, [searchQuery, statusFilter, visaTypeFilter]);

  const fetchCases = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (searchQuery) {
        params.append("search", searchQuery);
      }
      if (statusFilter !== "ALL") {
        params.append("status", statusFilter);
      }
      if (visaTypeFilter !== "ALL") {
        params.append("visa_type", visaTypeFilter);
      }

      const response = await fetch(`/api/admin/immigration?${params.toString()}`);
      if (!response.ok) {
        throw new Error("Failed to fetch immigration cases");
      }

      const data = await response.json();
      setCases(data.cases || []);
    } catch (error) {
      console.error("Error fetching immigration cases:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchAttorneys = async () => {
    try {
      const response = await fetch("/api/admin/users?role=ATTORNEY");
      if (response.ok) {
        const data = await response.json();
        setAttorneys(data.users || []);
      }
    } catch (error) {
      console.error("Error fetching attorneys:", error);
    }
  };

  const handleAssign = (caseItem: ImmigrationCase) => {
    setSelectedCase(caseItem);
    setSelectedAttorneyId(caseItem.attorney?.id || "");
    setNewStatus(caseItem.status);
    setNewPriority(caseItem.priority);
    setAssignDialogOpen(true);
  };

  const handleSaveAssignment = async () => {
    if (!selectedCase) return;

    try {
      const response = await fetch(`/api/admin/immigration/${selectedCase.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          attorney_id: selectedAttorneyId || null,
          status: newStatus,
          priority: newPriority,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to update case");
      }

      setAssignDialogOpen(false);
      fetchCases();
    } catch (error) {
      console.error("Error updating case:", error);
      alert("Failed to update case");
    }
  };

  const getStatusColor = (status: ImmigrationCase["status"]) => {
    switch (status) {
      case "PENDING":
        return "bg-yellow-100 text-yellow-800";
      case "IN_PROGRESS":
        return "bg-blue-100 text-blue-800";
      case "UNDER_REVIEW":
        return "bg-purple-100 text-purple-800";
      case "APPROVED":
        return "bg-green-100 text-green-800";
      case "DENIED":
        return "bg-red-100 text-red-800";
      case "WITHDRAWN":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getPriorityColor = (priority: ImmigrationCase["priority"]) => {
    switch (priority) {
      case "URGENT":
        return "bg-red-100 text-red-800";
      case "HIGH":
        return "bg-orange-100 text-orange-800";
      case "MEDIUM":
        return "bg-yellow-100 text-yellow-800";
      case "LOW":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  if (loading) {
    return (
      <Card>
        <CardContent className="py-12">
          <div className="text-center text-gray-500">Loading immigration cases...</div>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>All Immigration Cases</CardTitle>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search cases..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-8 w-64"
                />
              </div>
              <Select
                value={statusFilter}
                onValueChange={(value) => setStatusFilter(value as CaseStatus)}
              >
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ALL">All Statuses</SelectItem>
                  <SelectItem value="PENDING">Pending</SelectItem>
                  <SelectItem value="IN_PROGRESS">In Progress</SelectItem>
                  <SelectItem value="UNDER_REVIEW">Under Review</SelectItem>
                  <SelectItem value="APPROVED">Approved</SelectItem>
                  <SelectItem value="DENIED">Denied</SelectItem>
                  <SelectItem value="WITHDRAWN">Withdrawn</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {cases.length === 0 ? (
            <div className="text-center py-12 text-gray-500">No immigration cases found</div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Applicant</TableHead>
                  <TableHead>Visa Type</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Client</TableHead>
                  <TableHead>Attorney</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {cases.map((caseItem) => (
                  <TableRow key={caseItem.id}>
                    <TableCell className="font-medium">
                      {caseItem.first_name} {caseItem.last_name}
                    </TableCell>
                    <TableCell>{caseItem.visa_type}</TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(caseItem.status)}>
                        {caseItem.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className={getPriorityColor(caseItem.priority)}>
                        {caseItem.priority}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {caseItem.user ? (
                        <div>
                          <div className="font-medium">{caseItem.user.name}</div>
                          <div className="text-xs text-gray-500">{caseItem.user.email}</div>
                        </div>
                      ) : (
                        "N/A"
                      )}
                    </TableCell>
                    <TableCell>
                      {caseItem.attorney ? (
                        <div>
                          <div className="font-medium">{caseItem.attorney.name}</div>
                          <div className="text-xs text-gray-500">{caseItem.attorney.email}</div>
                        </div>
                      ) : (
                        <span className="text-gray-400">Unassigned</span>
                      )}
                    </TableCell>
                    <TableCell>
                      {new Date(caseItem.created_at).toLocaleDateString()}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link href={`/dashboard/immigration/${caseItem.id}`}>
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </Link>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleAssign(caseItem)}
                        >
                          <UserPlus className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <Dialog open={assignDialogOpen} onOpenChange={setAssignDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Assign Case</DialogTitle>
            <DialogDescription>Assign attorney and update case details</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="attorney">Attorney</Label>
              <Select
                value={selectedAttorneyId}
                onValueChange={setSelectedAttorneyId}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select attorney" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">Unassigned</SelectItem>
                  {attorneys.map((attorney) => (
                    <SelectItem key={attorney.id} value={attorney.id}>
                      {attorney.name} ({attorney.email})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="status">Status</Label>
              <Select
                value={newStatus}
                onValueChange={(value) => setNewStatus(value as ImmigrationCase["status"])}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="PENDING">Pending</SelectItem>
                  <SelectItem value="IN_PROGRESS">In Progress</SelectItem>
                  <SelectItem value="UNDER_REVIEW">Under Review</SelectItem>
                  <SelectItem value="APPROVED">Approved</SelectItem>
                  <SelectItem value="DENIED">Denied</SelectItem>
                  <SelectItem value="WITHDRAWN">Withdrawn</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="priority">Priority</Label>
              <Select
                value={newPriority}
                onValueChange={(value) => setNewPriority(value as ImmigrationCase["priority"])}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="LOW">Low</SelectItem>
                  <SelectItem value="MEDIUM">Medium</SelectItem>
                  <SelectItem value="HIGH">High</SelectItem>
                  <SelectItem value="URGENT">Urgent</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAssignDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveAssignment}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

