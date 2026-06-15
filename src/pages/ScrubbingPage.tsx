import { useEffect, useState } from "react";

import { toast } from "sonner";

import { PageHeader } from "@/components/shared/PageHeader";

import { AppCard } from "@/components/ui/AppCard";

import { PrimaryButton } from "@/components/ui/PrimaryButton";

import { StatusBadge } from "@/components/ui/StatusBadge";

import { AppTable } from "@/components/shared/AppTable";

import type { TableColumn } from "@/types/table";
import { useNavigate } from "react-router-dom";

import {
  uploadInventory,
  getInventories,
  runScrub,
  type InventoryItem,
} from "@/services/scrub";

export default function ScrubbingPage() {
  const [inventories, setInventories] = useState<InventoryItem[]>([]);

  const [loading, setLoading] = useState(false);

  const [uploading, setUploading] = useState(false);

  const [clientId, setClientId] = useState(1);

  const [inventoryName, setInventoryName] = useState("");

  const [file, setFile] = useState<File | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const navigate = useNavigate();
  async function loadData() {
    try {
      setLoading(true);

      const result = await getInventories(1, 100);

      setInventories(result.items);
    } finally {
      setLoading(false);
    }
  }

  async function handleUpload() {
    if (!file) {
      toast.error("Select a CSV file");
      return;
    }

    try {
      setUploading(true);

      await uploadInventory(clientId, inventoryName, file);

      toast.success("Inventory uploaded");

      setInventoryName("");

      setFile(null);

      await loadData();
    } catch {
      toast.error("Upload failed");
    } finally {
      setUploading(false);
    }
  }

  async function handleRun(inventoryId: number) {
    try {
      setLoading(true);

      await runScrub(inventoryId);

      toast.success("Scrub started");

      await loadData();
    } catch {
      toast.error("Failed to run scrub");
    } finally {
      setLoading(false);
    }
  }

  const inputClass = `
      w-full
      rounded-xl
      border
      px-3
      py-2
      bg-transparent
      outline-none
    `;

  const columns: TableColumn<InventoryItem>[] = [
    {
      key: "name",
      title: "Name",
    },

    {
      key: "status",
      title: "Status",

      render: (value) => {
        const status = String(value).toLowerCase();

        return (
          <StatusBadge
            status={
              status === "completed"
                ? "success"
                : status === "pending"
                  ? "warning"
                  : status === "failed"
                    ? "danger"
                    : "default"
            }
            text={String(value)}
          />
        );
      },
    },

    {
      key: "uploadedOnUtc",
      title: "Uploaded",

      render: (value) => new Date(value).toLocaleString(),
    },

    {
      key: "lastRunOnUtc",
      title: "Last Run",

      render: (value) => (value ? new Date(value).toLocaleString() : "-"),
    },

    {
      key: "id",
      title: "Actions",

      render: (_, row) => {
        const status = row.status?.toLowerCase();

        if (status === "pending") {
          return (
            <PrimaryButton
              size="sm"
              disabled={loading}
              onClick={() => handleRun(row.id)}
            >
              Run Scrub
            </PrimaryButton>
          );
        }

        if (status === "running") {
          return (
            <PrimaryButton size="sm" disabled>
              Processing...
            </PrimaryButton>
          );
        }

        if (status === "completed" || status === "processed") {
          return (
            <PrimaryButton
              size="sm"
              onClick={() => navigate(`/scrubbing/${row.id}`)}
            >
              View
            </PrimaryButton>
          );
        }

        if (status === "failed") {
          return (
            <PrimaryButton size="sm" onClick={() => handleRun(row.id)}>
              Run Again
            </PrimaryButton>
          );
        }

        return "-";
      },
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Scrubbing"
        description="Upload inventory and run bankruptcy matching."
      />

      <AppCard>
        <div className="space-y-4">
          <div className="text-lg font-semibold">Upload Inventory</div>

          <div
            className="
              grid
              grid-cols-1
              md:grid-cols-4
              gap-4
              items-end
            "
          >
            <div>
              <label
                className="
                  text-sm
                  mb-2
                  block
                "
                style={{
                  color: "var(--text-muted)",
                }}
              >
                Client Id
              </label>

              <input
                type="number"
                value={clientId}
                onChange={(e) => setClientId(Number(e.target.value))}
                className={inputClass}
                style={{
                  borderColor: "var(--border)",
                  color: "var(--text)",
                }}
              />
            </div>

            <div>
              <label
                className="
                  text-sm
                  mb-2
                  block
                "
                style={{
                  color: "var(--text-muted)",
                }}
              >
                Inventory Name
              </label>

              <input
                type="text"
                value={inventoryName}
                placeholder="Inventory Name"
                onChange={(e) => setInventoryName(e.target.value)}
                className={inputClass}
                style={{
                  borderColor: "var(--border)",
                  color: "var(--text)",
                }}
              />
            </div>

            <div>
              <label
                className="
                  text-sm
                  mb-2
                  block
                "
                style={{
                  color: "var(--text-muted)",
                }}
              >
                CSV File
              </label>

              <input
                type="file"
                accept=".csv"
                onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                className={inputClass}
                style={{
                  borderColor: "var(--border)",
                  color: "var(--text)",
                }}
              />
            </div>

            <PrimaryButton disabled={uploading} onClick={handleUpload}>
              {uploading ? "Uploading..." : "Upload"}
            </PrimaryButton>
          </div>
        </div>
      </AppCard>

      <AppTable
        title="Inventories"
        columns={columns}
        data={inventories}
        loading={loading}
      />
    </div>
  );
}
