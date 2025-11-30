import { requireAuth } from "@/lib/middleware/auth";
import { ImmigrationCasesList } from "@/components/immigration/ImmigrationCasesList";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import Link from "next/link";

export default async function ImmigrationPage() {
  const session = await requireAuth();

  return (
    <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Immigration Cases</h1>
            <p className="text-gray-600 mt-1">
              Manage your visa applications and track their progress
            </p>
          </div>
          <Link href="/dashboard/immigration/new">
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Start New Application
            </Button>
          </Link>
        </div>

        <ImmigrationCasesList />
      </div>
  );
}

