import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import { Package, Trash2 } from "lucide-react";
import { fetchAllProducts, deleteProductByAdmin } from "../../features/admin/adminSlice";
import Table from "../../components/ui/Table";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import ConfirmDialog from "../../components/ui/ConfirmDialog";
import EmptyState from "../../components/ui/EmptyState";
import ErrorState from "../../components/ui/ErrorState";
import { formatCurrency } from "../../utils/format";

const AdminProductsPage = () => {
  const dispatch = useDispatch();
  const { products, productsStatus, error, mutationStatus } = useSelector((state) => state.admin);
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    if (productsStatus === "idle") dispatch(fetchAllProducts());
  }, [dispatch, productsStatus]);

  const handleDelete = async () => {
    const result = await dispatch(deleteProductByAdmin(deleteTarget._id));
    if (deleteProductByAdmin.fulfilled.match(result)) {
      toast.success("Product deleted.");
      setDeleteTarget(null);
    } else {
      toast.error(result.payload || "Failed to delete product.");
    }
  };

  const columns = [
    { key: "product", header: "Product", render: (p) => (
        <Link to={`/products/${p._id}`} className="flex items-center gap-3">
          <div className="h-10 w-10 flex-shrink-0 overflow-hidden rounded-lg border border-line bg-surface-alt">
            {p.images?.[0]?.url ? (
              <img src={p.images[0].url} alt="" className="h-full w-full object-cover" />
            ) : null}
          </div>
          <div>
            <p className="font-bold text-heading hover:text-primary">{p.productName}</p>
            <p className="text-xs text-muted">SKU {p.sku}</p>
          </div>
        </Link>
      ) },
    { key: "supplier", header: "Supplier", render: (p) => (
        <span className="text-sm text-body">{p.supplier?.companyName || "—"}</span>
      ) },
    { key: "category", header: "Category", render: (p) => (
        <Badge color="blue">{p.category?.name || "—"}</Badge>
      ) },
    { key: "price", header: "Price", render: (p) => (
        <span className="font-bold text-price">{formatCurrency(p.price)}</span>
      ) },
    { key: "stock", header: "Stock", render: (p) => (
        <span className="text-sm font-semibold text-body-strong">{p.stock}</span>
      ) },
    { key: "actions", header: "Actions", align: "right", render: (p) => (
        <Button
          size="sm"
          variant="dangerOutline"
          disabled={mutationStatus === "loading"}
          onClick={() => setDeleteTarget(p)}
        >
          <Trash2 size={13} /> Delete
        </Button>
      ) },
  ];

  return (
    <>
      <div className="mb-8">
        <span className="eyebrow">Catalogue</span>
        <h1 className="section-title mt-3">Products</h1>
        <p className="section-subtitle mx-0 mt-2">
          Everything listed on the marketplace, with full control.
        </p>
      </div>

      {productsStatus === "loading" && (
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="skeleton h-16 w-full rounded-2xl" />
          ))}
        </div>
      )}
      {productsStatus === "failed" && (
        <ErrorState message={error} onRetry={() => dispatch(fetchAllProducts())} />
      )}
      {productsStatus === "succeeded" && products.length === 0 && (
        <EmptyState icon={Package} title="No products yet" description="Supplier listings will appear here." />
      )}
      {productsStatus === "succeeded" && products.length > 0 && (
        <Table columns={columns} data={products} />
      )}

      <ConfirmDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        loading={mutationStatus === "loading"}
        title="Delete this product?"
        message={`"${deleteTarget?.productName}" will be removed from the marketplace permanently.`}
        confirmLabel="Delete product"
      />
    </>
  );
};

export default AdminProductsPage;

