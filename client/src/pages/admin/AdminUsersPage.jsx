import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import { Ban, CheckCircle2, RotateCcw, Users } from "lucide-react";
import { fetchAllUsers, toggleBlockUser } from "../../features/admin/adminSlice";
import Table from "../../components/ui/Table";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import ConfirmDialog from "../../components/ui/ConfirmDialog";
import EmptyState from "../../components/ui/EmptyState";
import ErrorState from "../../components/ui/ErrorState";
import { formatDate } from "../../utils/format";

const roleColor = { buyer: "blue", supplier: "amber", admin: "purple" };

const AdminUsersPage = () => {
  const dispatch = useDispatch();
  const { users, usersStatus, error, mutationStatus } = useSelector((state) => state.admin);
  const [blockTarget, setBlockTarget] = useState(null);

  useEffect(() => {
    if (usersStatus === "idle") dispatch(fetchAllUsers());
  }, [dispatch, usersStatus]);

  const handleToggleBlock = async () => {
    const result = await dispatch(
      toggleBlockUser({ id: blockTarget._id, blocked: blockTarget.isBlocked }),
    );
    if (toggleBlockUser.fulfilled.match(result)) {
      toast.success(blockTarget.isBlocked ? "User unblocked." : "User blocked.");
      setBlockTarget(null);
    } else {
      toast.error(result.payload || "Action failed.");
    }
  };

  const columns = [
    { key: "name", header: "Name", render: (u) => (
        <div>
          <p className="font-bold text-heading">{u.name}</p>
          <p className="text-xs text-muted">{u.email}</p>
        </div>
      ) },
    { key: "role", header: "Role", render: (u) => <Badge color={roleColor[u.role] || "slate"}>{u.role}</Badge> },
    { key: "status", header: "Status", render: (u) => (
        u.isBlocked ? <Badge color="red" dot>Blocked</Badge> : <Badge color="green" dot>Active</Badge>
      ) },
    { key: "approved", header: "Approval", render: (u) =>
        u.role === "supplier" ? (
          u.isApproved ? <Badge color="green">Approved</Badge> : <Badge color="amber">Pending</Badge>
        ) : (
          <span className="text-xs text-muted">—</span>
        ) },
    { key: "createdAt", header: "Joined", render: (u) => <span className="text-xs text-muted">{formatDate(u.createdAt)}</span> },
    { key: "actions", header: "Actions", align: "right", render: (u) => (
        <Button
          size="sm"
          variant={u.isBlocked ? "secondary" : "dangerOutline"}
          disabled={u.role === "admin" || mutationStatus === "loading"}
          onClick={() => setBlockTarget(u)}
        >
          {u.isBlocked ? <RotateCcw size={13} /> : <Ban size={13} />}
          {u.isBlocked ? "Unblock" : "Block"}
        </Button>
      ) },
  ];

  return (
    <>
      <div className="mb-8">
        <span className="eyebrow">People</span>
        <h1 className="section-title mt-3">Users</h1>
        <p className="section-subtitle mx-0 mt-2">
          Manage buyer and supplier accounts across the marketplace.
        </p>
      </div>

      {usersStatus === "loading" && (
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="skeleton h-16 w-full rounded-2xl" />
          ))}
        </div>
      )}
      {usersStatus === "failed" && (
        <ErrorState message={error} onRetry={() => dispatch(fetchAllUsers())} />
      )}
      {usersStatus === "succeeded" && users.length === 0 && (
        <EmptyState icon={Users} title="No users yet" description="Registered users will appear here." />
      )}
      {usersStatus === "succeeded" && users.length > 0 && (
        <Table columns={columns} data={users} />
      )}

      <ConfirmDialog
        open={!!blockTarget}
        onClose={() => setBlockTarget(null)}
        onConfirm={handleToggleBlock}
        loading={mutationStatus === "loading"}
        title={blockTarget?.isBlocked ? "Unblock this user?" : "Block this user?"}
        message={
          blockTarget?.isBlocked
            ? `${blockTarget?.name} will regain access to their account.`
            : `${blockTarget?.name} will be unable to sign in until unblocked.`
        }
        confirmLabel={blockTarget?.isBlocked ? "Unblock user" : "Block user"}
        variant={blockTarget?.isBlocked ? "success" : "danger"}
      />
    </>
  );
};

export default AdminUsersPage;

