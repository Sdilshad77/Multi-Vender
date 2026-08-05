import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { CalendarDays, Mail, Pencil, Phone, ShieldCheck, UserRound } from "lucide-react";
import { fetchProfile, updateProfile } from "../features/auth/authSlice";
import Avatar from "../components/ui/Avatar";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import Modal from "../components/ui/Modal";
import { formatDate } from "../utils/format";

const roleMeta = {
  admin: { color: "purple", label: "Administrator" },
  supplier: { color: "amber", label: "Supplier" },
  buyer: { color: "blue", label: "Buyer" },
};

const ProfilePage = () => {
  const dispatch = useDispatch();
  const { user, status } = useSelector((state) => state.auth);

  const [editOpen, setEditOpen] = useState(false);
  const [editName, setEditName] = useState("");
  const [editPhone, setEditPhone] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (status === "idle") dispatch(fetchProfile());
  }, [dispatch, status]);

  const openEdit = () => {
    setEditName(user.name || "");
    setEditPhone(user.phone || "");
    setEditOpen(true);
  };

  const handleSave = async () => {
    if (!editName.trim()) {
      toast.error("Name is required.");
      return;
    }
    setSaving(true);
    const result = await dispatch(
      updateProfile({ name: editName.trim(), phone: editPhone.trim() }),
    );
    setSaving(false);
    if (updateProfile.fulfilled.match(result)) {
      toast.success("Profile updated.");
      setEditOpen(false);
    } else {
      toast.error(result.payload || "Failed to update profile.");
    }
  };

  if (!user) {
    return (
      <div className="space-y-4">
        <div className="skeleton h-8 w-1/3 rounded" />
        <div className="skeleton h-64 w-full rounded-2xl" />
      </div>
    );
  }

  const meta = roleMeta[user.role] || roleMeta.buyer;

  return (
    <>
      <div className="mb-8">
        <span className="eyebrow">Account</span>
        <h1 className="section-title mt-3">My profile</h1>
        <p className="section-subtitle mx-0 mt-2">
          Your TradeHub account details and status.
        </p>
      </div>

      <div className="card card-pad">
        <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
          <Avatar name={user.name || user.email} size="h-20 w-20" />
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl font-black text-heading">{user.name}</h2>
              <Badge color={meta.color} dot>{meta.label}</Badge>
              {user.isApproved === false && (
                <Badge color="amber">Approval pending</Badge>
              )}
            </div>
            <p className="mt-1 text-sm text-muted">Member since {formatDate(user.createdAt)}</p>
          </div>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-4 border-t border-line pt-7 sm:grid-cols-2 lg:grid-cols-3">
          <div className="flex items-center gap-3 rounded-xl border border-line p-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-faint">
              <Mail size={16} className="text-primary" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-wider text-muted">Email</p>
              <p className="truncate text-sm font-semibold text-heading">{user.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-line p-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-success-faint">
              <Phone size={16} className="text-success-hover" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-wider text-muted">Phone</p>
              <p className="truncate text-sm font-semibold text-heading">{user.phone || "Not provided"}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-line p-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-warning-faint">
              <CalendarDays size={16} className="text-warning-hover" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-wider text-muted">Joined</p>
              <p className="truncate text-sm font-semibold text-heading">{formatDate(user.createdAt)}</p>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row">
          <Button onClick={openEdit}>
            <Pencil size={15} /> Edit profile
          </Button>
          {user.role === "supplier" && (
            <Link
              to="/supplier/profile"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-bold text-surface shadow-card-sm transition-colors hover:bg-primary-hover"
            >
              <UserRound size={15} /> Manage company profile
            </Link>
          )}
          <Link
            to={user.role === "admin" ? "/admin" : user.role === "supplier" ? "/supplier" : "/buyer"}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-edge-strong bg-surface px-5 text-sm font-bold text-body-strong transition-colors hover:border-primary hover:text-primary"
          >
            <ShieldCheck size={15} /> Go to dashboard
          </Link>
        </div>
      </div>

      <Modal open={editOpen} onClose={() => setEditOpen(false)} title="Edit profile">
        <div className="space-y-4">
          <Input
            label="Full name"
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
            placeholder="Your full name"
          />
          <Input
            label="Phone"
            value={editPhone}
            onChange={(e) => setEditPhone(e.target.value)}
            placeholder="+91 98765 43210"
            hint="Email cannot be changed."
          />
        </div>
        <div className="mt-5 flex justify-end gap-3">
          <Button variant="secondary" onClick={() => setEditOpen(false)}>
            Cancel
          </Button>
          <Button loading={saving} onClick={handleSave}>
            Save changes
          </Button>
        </div>
      </Modal>
    </>
  );
};

export default ProfilePage;