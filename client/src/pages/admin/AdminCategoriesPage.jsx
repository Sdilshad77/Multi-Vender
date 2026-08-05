import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import { Pencil, Plus, Tags, Trash2 } from "lucide-react";
import {
  fetchCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../../features/categories/categoriesSlice";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import Modal from "../../components/ui/Modal";
import Table from "../../components/ui/Table";
import Badge from "../../components/ui/Badge";
import EmptyState from "../../components/ui/EmptyState";
import ErrorState from "../../components/ui/ErrorState";
import ConfirmDialog from "../../components/ui/ConfirmDialog";
import { formatDate } from "../../utils/format";

const AdminCategoriesPage = () => {
  const dispatch = useDispatch();
  const { categories, status, mutationStatus, error } = useSelector(
    (state) => state.categories,
  );

  const [name, setName] = useState("");
  const [editTarget, setEditTarget] = useState(null);
  const [editName, setEditName] = useState("");
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    if (status === "idle") dispatch(fetchCategories());
  }, [dispatch, status]);

  const handleCreate = async () => {
    if (!name.trim()) {
      toast.error("Category name is required.");
      return;
    }
    const result = await dispatch(createCategory({ name: name.trim() }));
    if (createCategory.fulfilled.match(result)) {
      toast.success("Category created.");
      setName("");
    } else {
      toast.error(result.payload || "Failed to create category.");
    }
  };

  const handleEdit = async () => {
    if (!editName.trim()) {
      toast.error("Category name is required.");
      return;
    }
    const result = await dispatch(
      updateCategory({ id: editTarget._id, name: editName.trim() }),
    );
    if (updateCategory.fulfilled.match(result)) {
      toast.success("Category updated.");
      setEditTarget(null);
    } else {
      toast.error(result.payload || "Failed to update category.");
    }
  };

  const handleDelete = async () => {
    const result = await dispatch(deleteCategory(deleteTarget._id));
    if (deleteCategory.fulfilled.match(result)) {
      toast.success("Category deleted.");
      setDeleteTarget(null);
    } else {
      toast.error(result.payload || "Failed to delete category.");
    }
  };

  const columns = [
    {
      key: "name",
      header: "Category",
      render: (c) => <p className="font-bold text-heading">{c.name}</p>,
    },
    {
      key: "slug",
      header: "Slug",
      render: (c) => <span className="text-xs text-muted">{c.slug || "—"}</span>,
    },
    {
      key: "status",
      header: "Status",
      render: (c) =>
        c.status === false ? (
          <Badge color="red" dot>Disabled</Badge>
        ) : (
          <Badge color="green" dot>Active</Badge>
        ),
    },
    {
      key: "created",
      header: "Created",
      render: (c) => <span className="text-xs text-muted">{formatDate(c.createdAt)}</span>,
    },
    {
      key: "actions",
      header: "Actions",
      align: "right",
      render: (c) => (
        <div className="flex justify-end gap-2">
          <Button
            size="sm"
            variant="secondary"
            disabled={mutationStatus === "loading"}
            onClick={() => {
              setEditTarget(c);
              setEditName(c.name);
            }}
          >
            <Pencil size={13} /> Edit
          </Button>
          <Button
            size="sm"
            variant="dangerOutline"
            disabled={mutationStatus === "loading"}
            onClick={() => setDeleteTarget(c)}
          >
            <Trash2 size={13} /> Delete
          </Button>
        </div>
      ),
    },
  ];

  return (
    <>
      <div className="mb-8">
        <span className="eyebrow">Marketplace</span>
        <h1 className="section-title mt-3">Categories</h1>
        <p className="section-subtitle mx-0 mt-2">
          Manage the categories buyers use to browse and filter products.
        </p>
      </div>

      <div className="card card-pad mb-6">
        <h2 className="panel-title mb-4">
          <Tags size={16} /> Add new category
        </h2>
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="flex-1">
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleCreate()}
              placeholder="e.g. Electronics"
            />
          </div>
          <Button onClick={handleCreate} loading={mutationStatus === "loading"}>
            <Plus size={15} /> Add category
          </Button>
        </div>
      </div>

      {status === "loading" && (
        <div className="space-y-3">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="skeleton h-14 w-full rounded-2xl" />
          ))}
        </div>
      )}
      {status === "failed" && (
        <ErrorState message={error} onRetry={() => dispatch(fetchCategories())} />
      )}
      {status === "succeeded" && categories.length === 0 && (
        <EmptyState
          icon={Tags}
          title="No categories yet"
          description="Add your first category to organize products."
        />
      )}
      {status === "succeeded" && categories.length > 0 && (
        <Table columns={columns} data={categories} />
      )}

      <Modal
        open={!!editTarget}
        onClose={() => setEditTarget(null)}
        title="Edit category"
      >
        <Input
          label="Category name"
          value={editName}
          onChange={(e) => setEditName(e.target.value)}
          placeholder="Category name"
        />
        <div className="mt-5 flex justify-end gap-3">
          <Button variant="secondary" onClick={() => setEditTarget(null)}>
            Cancel
          </Button>
          <Button loading={mutationStatus === "loading"} onClick={handleEdit}>
            Save changes
          </Button>
        </div>
      </Modal>

      <ConfirmDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        loading={mutationStatus === "loading"}
        title="Delete this category?"
        message={`"${deleteTarget?.name}" will be removed permanently. Categories linked to products cannot be deleted.`}
        confirmLabel="Delete category"
      />
    </>
  );
};

export default AdminCategoriesPage;