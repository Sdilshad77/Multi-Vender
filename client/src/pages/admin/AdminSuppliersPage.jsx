import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import { Store, Trash2 } from "lucide-react";
import {
  fetchAllSuppliers,
  approveSupplier,
  rejectSupplier,
  deleteSupplier,
} from "../../features/admin/adminSlice";
import Table from "../../components/ui/Table";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import Avatar from "../../components/ui/Avatar";
import EmptyState from "../../components/ui/EmptyState";
import ErrorState from "../../components/ui/ErrorState";
import ConfirmDialog from "../../components/ui/ConfirmDialog";
import { formatDate } from "../../utils/format";

const AdminSuppliersPage = () => {
  const dispatch = useDispatch();
  const { suppliers, suppliersStatus, error, mutationStatus } = useSelector((state) => state.admin);

  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    if (suppliersStatus === "idle") dispatch(fetchAllSuppliers());
  }, [dispatch, suppliersStatus]);

  const handleAction = async (supplier, action) => {
    const result = await dispatch(action(supplier._id));
    if (action.fulfilled.match(result)) {
      toast.success(supplier.isApproved ? "Supplier rejected." : "Supplier approved!");
    } else {
      toast.error(result.payload || "Action failed.");
    }
  };

  const handleDelete = async () => {
    const result = await dispatch(deleteSupplier(deleteTarget._id));
    if (deleteSupplier.fulfilled.match(result)) {
      toast.success("Supplier deleted.");
      setDeleteTarget(null);
    } else {
      toast.error(result.payload || "Failed to delete supplier.");
    }
  };

  const columns = [
    { key: "company", header: "Supplier", render: (s) => (
        <div className="flex items-center gap-3">
          <Avatar src={s.supplierProfile?.logo?.url} name={s.supplierProfile?.companyName || s.name} size="h-9 w-9" />
          <div>
            <p className="font-bold text-heading">{s.supplierProfile?.companyName || s.name}</p>
            <p className="text-xs text-muted">{s.email}</p>
          </div>
        </div>
      ) },
    { key: "address", header: "Location", render: (s) => (
        <span className="text-xs text-body">{s.supplierProfile?.address || "—"}</span>
      ) },
    { key: "verified", header: "Verified", render: (s) =>
        s.supplierProfile?.isVerified ? <Badge color="green">Verified</Badge> : <Badge color="slate">Unverified</Badge> },
    { key: "approved", header: "Approval", render: (s) =>
        s.isApproved ? <Badge color="green" dot>Approved</Badge> : <Badge color="amber" dot>Pending</Badge> },
    { key: "joined", header: "Joined", render: (s) => <span className="text-xs text-muted">{formatDate(s.createdAt)}</span> },
{ key: "actions", header: "Actions", align: "right", render: (s) => (
        <div className="flex justify-end gap-2">
          {s.isApproved ? (
            <Button
              size="sm"
              variant="dangerOutline"
              disabled={mutationStatus === "loading"}
              onClick={() => handleAction(s, rejectSupplier)}
            >
              Reject
            </Button>
          ) : (
            <Button
              size="sm"
              disabled={mutationStatus === "loading"}
              onClick={() => handleAction(s, approveSupplier)}
            >
              Approve
            </Button>
          )}
          <Button
            size="sm"
            variant="secondary"
            disabled={mutationStatus === "loading"}
            onClick={() => setDeleteTarget(s)}
          >
            <Trash2 size={13} /> Delete
          </Button>
        </div>
      ) },
  ];

  return (
    <>
      <div className="mb-8">
        <span className="eyebrow">Partners</span>
        <h1 className="section-title mt-3">Suppliers</h1>
        <p className="section-subtitle mx-0 mt-2">
          Approve new suppliers so they can access their dashboard and list products.
        </p>
      </div>

      {suppliersStatus === "loading" && (
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="skeleton h-16 w-full rounded-2xl" />
          ))}
        </div>
      )}
      {suppliersStatus === "failed" && (
        <ErrorState message={error} onRetry={() => dispatch(fetchAllSuppliers())} />
      )}
      {suppliersStatus === "succeeded" && suppliers.length === 0 && (
        <EmptyState icon={Store} title="No suppliers yet" description="Registered suppliers will appear here." />
      )}
{suppliersStatus === "succeeded" && suppliers.length > 0 && (
        <Table columns={columns} data={suppliers} />
      )}

      <ConfirmDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        loading={mutationStatus === "loading"}
        title="Delete this supplier?"
        message={`Delete "${deleteTarget?.supplierProfile?.companyName || deleteTarget?.name}"? This also removes all of their products and inquiries permanently.`}
        confirmLabel="Delete supplier"
      />
    </>
  );
};

export default AdminSuppliersPage;

