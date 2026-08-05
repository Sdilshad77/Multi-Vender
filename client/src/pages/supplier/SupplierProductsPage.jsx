import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import { Boxes, Eye, EyeOff, Package, PackagePlus, Pencil, Trash2 } from "lucide-react";
import { fetchMyProducts, deleteProduct, updateProduct } from "../../features/products/productsSlice";
import ConfirmDialog from "../../components/ui/ConfirmDialog";
import Badge from "../../components/ui/Badge";
import EmptyState from "../../components/ui/EmptyState";
import ErrorState from "../../components/ui/ErrorState";
import { formatCurrency } from "../../utils/format";

const SupplierProductsPage = () => {
  const dispatch = useDispatch();
  const { myProducts, myProductsStatus, error, mutationStatus } = useSelector((state) => state.products);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (myProductsStatus === "idle") dispatch(fetchMyProducts());
  }, [dispatch, myProductsStatus]);

  const handleToggleStatus = async (p) => {
    const formData = new FormData();
    formData.append("productName", p.productName);
    formData.append("category", typeof p.category === "object" && p.category?._id ? p.category._id : p.category);
    formData.append("brand", p.brand || "");
    formData.append("price", p.price);
    formData.append("moq", p.moq);
    formData.append("unit", p.unit);
    formData.append("description", p.description || "");
    formData.append("stock", p.stock);
    formData.append("status", p.status === false ? "true" : "false");

    const result = await dispatch(updateProduct({ id: p._id, formData }));
    if (updateProduct.fulfilled.match(result)) {
      toast.success(p.status === false ? "Product is now live." : "Product marked unavailable.");
    } else {
      toast.error(result.payload || "Failed to update product status.");
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    const result = await dispatch(deleteProduct(deleteTarget._id));
    setDeleting(false);
    if (deleteProduct.fulfilled.match(result)) {
      toast.success("Product deleted.");
      setDeleteTarget(null);
    } else {
      toast.error(result.payload || "Failed to delete product.");
    }
  };

  return (
    <>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="eyebrow">Catalogue</span>
          <h1 className="section-title mt-3">My products</h1>
          <p className="section-subtitle mx-0 mt-2">
            {myProducts.length} product{myProducts.length === 1 ? "" : "s"} live on TradeHub.
          </p>
        </div>
        <Link
          to="/supplier/products/new"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-bold text-surface shadow-card-sm transition-colors hover:bg-primary-hover"
        >
          <PackagePlus size={16} /> Add product
        </Link>
      </div>

      {myProductsStatus === "loading" && (
        <div className="space-y-3">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="skeleton h-24 w-full rounded-2xl" />
          ))}
        </div>
      )}
      {myProductsStatus === "failed" && (
        <ErrorState message={error} onRetry={() => dispatch(fetchMyProducts())} />
      )}
      {myProductsStatus === "succeeded" && myProducts.length === 0 && (
        <EmptyState
          icon={Package}
          title="No products yet"
          description="Add your first product so buyers can discover you."
          action={
            <Link
              to="/supplier/products/new"
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-bold text-surface transition-colors hover:bg-primary-hover"
            >
              <PackagePlus size={15} /> Add your first product
            </Link>
          }
        />
      )}
      {myProductsStatus === "succeeded" && myProducts.length > 0 && (
        <div className="space-y-3">
          {myProducts.map((p) => (
            <div key={p._id} className="card flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
              <Link to={`/products/${p._id}`} className="flex flex-1 items-center gap-4">
                <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-xl border border-line bg-surface-alt">
                  {p.images?.[0]?.url ? (
                    <img src={p.images[0].url} alt="" className="h-full w-full object-cover" />
                  ) : null}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-heading">{p.productName}</p>
                  <p className="mt-0.5 text-xs text-muted">
                    SKU {p.sku} · {typeof p.category === "object" && p.category?.name ? p.category.name : ""}
                  </p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-2">
                    <span className="text-sm font-black text-price">
                      {formatCurrency(p.price)}
                    </span>
                    <span className="text-[11px] text-muted">per {p.unit}</span>
                    <span className="flex items-center gap-1 text-[11px] font-semibold text-body-mid">
                      <Boxes size={12} /> {p.stock} in stock
                    </span>
                    {p.status === false ? (
                      <Badge color="red" dot>Unavailable</Badge>
                    ) : (
                      <Badge color="green" dot>Live</Badge>
                    )}
                  </div>
                </div>
              </Link>
              <div className="flex flex-shrink-0 items-center gap-2 sm:flex-col lg:flex-row">
                <button
                  onClick={() => handleToggleStatus(p)}
                  disabled={mutationStatus === "loading"}
                  className="flex h-10 items-center justify-center gap-2 rounded-xl border border-edge-strong bg-surface px-4 text-sm font-bold text-body-strong transition-colors hover:border-primary hover:text-primary disabled:opacity-60"
                >
                  {p.status === false ? (
                    <><Eye size={14} /> Make live</>
                  ) : (
                    <><EyeOff size={14} /> Unavailable</>
                  )}
                </button>
                <Link
                  to={`/supplier/products/edit/${p._id}`}
                  className="flex h-10 items-center justify-center gap-2 rounded-xl border border-edge-strong bg-surface px-4 text-sm font-bold text-body-strong transition-colors hover:border-primary hover:text-primary"
                >
                  <Pencil size={14} /> Edit
                </Link>
                <button
                  onClick={() => setDeleteTarget(p)}
                  className="flex h-10 items-center justify-center gap-2 rounded-xl border border-danger/30 bg-danger-faint px-4 text-sm font-bold text-danger transition-colors hover:bg-danger hover:text-surface"
                >
                  <Trash2 size={14} /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        loading={deleting}
        title="Delete this product?"
        message={`"${deleteTarget?.productName}" will be removed permanently. Buyers will no longer see it.`}
        confirmLabel="Delete product"
      />
    </>
  );
};

export default SupplierProductsPage;

