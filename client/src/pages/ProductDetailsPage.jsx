import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams, useNavigate } from "react-router-dom";
import {
  BadgeCheck,
  ChevronRight,
  Globe,
  Mail,
  MessageSquarePlus,
  Minus,
  Package,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Truck,
} from "lucide-react";
import toast from "react-hot-toast";
import { fetchProduct, clearProduct, fetchProducts } from "../features/products/productsSlice";
import { createInquiry } from "../features/inquiries/inquiriesSlice";
import ProductCard from "../components/ui/ProductCard";
import ProductImage from "../components/ui/ProductImage";
import Avatar from "../components/ui/Avatar";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import BuyNowModal from "../components/ui/BuyNowModal";
import Modal from "../components/ui/Modal";
import Textarea from "../components/ui/Textarea";
import EmptyState from "../components/ui/EmptyState";
import ErrorState from "../components/ui/ErrorState";
import { formatCurrency } from "../utils/format";

const ProductDetailsPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { product, detailStatus, error } = useSelector((state) => state.products);
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const mutationStatus = useSelector((state) => state.inquiries.mutationStatus);

  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [buyOpen, setBuyOpen] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [message, setMessage] = useState("");

  const allProducts = useSelector((state) => state.products.products);

  useEffect(() => {
    dispatch(fetchProduct(id));
    return () => dispatch(clearProduct());
  }, [dispatch, id]);

  useEffect(() => {
    if (product?.category?._id) {
      dispatch(fetchProducts({ page: 1, limit: 8, category: product.category._id }));
    }
  }, [dispatch, product?.category?._id]);

  useEffect(() => {
    setActiveImage(0);
    setQuantity(1);
  }, [id]);

  const supplier = typeof product?.supplier === "object" ? product.supplier : null;

  const similar = useMemo(
    () =>
      allProducts
        .filter(
          (p) =>
            p._id !== id &&
            (!product?.category?.name ||
              (typeof p.category === "object" && p.category?.name === product.category.name)),
        )
        .slice(0, 4),
    [allProducts, id, product],
  );

  const handleInquiry = async () => {
    if (!message.trim()) {
      toast.error("Please write a message about your requirement.");
      return;
    }
    const result = await dispatch(createInquiry({ product: id, message: message.trim() }));
    if (createInquiry.fulfilled.match(result)) {
      toast.success("Inquiry sent! The supplier will reply soon.");
      setMessage("");
      setInquiryOpen(false);
    } else {
      toast.error(result.payload || "Failed to send inquiry.");
    }
  };

  const openInquiry = () => {
    if (!isAuthenticated) {
      toast.error("Please sign in to send an inquiry.");
      navigate("/login");
      return;
    }
    setInquiryOpen(true);
  };

  if (detailStatus === "loading") {
    return (
      <div className="page-wrap py-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="skeleton aspect-square w-full rounded-2xl" />
          <div className="space-y-4">
            <div className="skeleton h-4 w-24 rounded" />
            <div className="skeleton h-8 w-3/4 rounded" />
            <div className="skeleton h-6 w-32 rounded" />
            <div className="skeleton h-24 w-full rounded" />
            <div className="skeleton h-12 w-full rounded-xl" />
          </div>
        </div>
      </div>
    );
  }

  if (detailStatus === "failed") {
    return (
      <div className="page-wrap py-8">
        <ErrorState message={error || "Failed to load product."} onRetry={() => dispatch(fetchProduct(id))} />
      </div>
    );
  }

  if (!product) return null;

  const images = product.images?.map((img) => img.url).filter(Boolean);
  const categoryName =
    typeof product.category === "object" && product.category?.name
      ? product.category.name
      : "Product";

  return (
    <div className="page-wrap py-8">
      <nav className="mb-5 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs font-medium text-muted">
        <Link to="/" className="hover:text-primary">Home</Link>
        <ChevronRight size={12} />
        <Link to="/products" className="hover:text-primary">Products</Link>
        {categoryName && (
          <>
            <ChevronRight size={12} />
            <span>{categoryName}</span>
          </>
        )}
      </nav>

      <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <div className="card overflow-hidden">
            <ProductImage
              src={images?.[activeImage]}
              alt={product.productName}
              className="aspect-square w-full bg-surface-alt object-cover"
            />
          </div>
          {images && images.length > 1 && (
            <div className="mt-3 flex gap-2.5 overflow-x-auto pb-1">
              {images.map((url, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`h-16 w-16 flex-shrink-0 overflow-hidden rounded-xl border-2 transition-all ${
                    activeImage === i
                      ? "border-primary shadow-card-sm"
                      : "border-edge hover:border-edge-strong"
                  }`}
                >
                  <img src={url} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge color="blue">{categoryName}</Badge>
            {product.brand && <Badge color="slate">{product.brand}</Badge>}
            {product.stock > 0 ? (
              <Badge color="green" dot>In stock · {product.stock} units</Badge>
            ) : (
              <Badge color="red" dot>Out of stock</Badge>
            )}
          </div>

          <h1 className="mt-3 text-2xl font-black leading-tight tracking-tight text-heading sm:text-3xl">
            {product.productName}
          </h1>
          <p className="mt-1 text-sm font-medium text-muted">SKU: {product.sku}</p>

          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-3xl font-black tracking-tight text-price">
              {formatCurrency(product.price)}
            </span>
            <span className="text-sm text-muted">per {product.unit}</span>
          </div>
          <p className="mt-1.5 text-xs font-semibold text-body-strong">
            Minimum order quantity: <span className="text-heading">{product.moq} {product.unit}(s)</span>
          </p>

          <div className="mt-5 rounded-2xl border border-line bg-canvas p-4">
            <p className="flex items-center gap-2 text-xs font-bold text-body-strong">
              <Truck size={15} className="text-primary" />
              Bulk pricing available
            </p>
            <p className="mt-1 text-xs text-muted">
              Contact the supplier directly for volume discounts and delivery timelines.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="flex h-11 items-center overflow-hidden rounded-xl border border-edge-strong bg-surface shadow-card-sm">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="flex h-full w-10 items-center justify-center text-body-mid transition-colors hover:bg-canvas"
                aria-label="Decrease quantity"
              >
                <Minus size={14} />
              </button>
              <span className="flex h-full w-12 items-center justify-center border-x border-line text-sm font-bold text-heading">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="flex h-full w-10 items-center justify-center text-body-mid transition-colors hover:bg-canvas"
                aria-label="Increase quantity"
              >
                <Plus size={14} />
              </button>
            </div>
            <span className="text-xs text-muted">× MOQ {product.moq} = </span>
            <span className="text-lg font-black text-heading">
              {formatCurrency(product.price * product.moq * quantity)}
            </span>
          </div>

          <div className="mt-6">
            <div className="flex flex-wrap gap-3">
              <Button size="lg" className="flex-1 sm:flex-none" onClick={() => setBuyOpen(true)}>
                <ShoppingCart size={17} />
                Buy Now
              </Button>
              <Button size="lg" variant="secondary" className="flex-1 sm:flex-none" onClick={openInquiry}>
                <MessageSquarePlus size={17} />
                Send Inquiry to Supplier
              </Button>
            </div>
          </div>

          <div className="mt-8">
            <h2 className="text-sm font-bold text-heading">Product description</h2>
            <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-body">
              {product.description}
            </p>
          </div>
        </div>
      </div>

      {supplier && (
        <div className="card mt-10 flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <Avatar src={supplier.logo?.url} name={supplier.companyName} size="h-14 w-14" />
            <div>
              <p className="flex items-center gap-1.5 text-sm font-bold text-heading">
                {supplier.companyName}
                {supplier.isVerified && <BadgeCheck size={15} className="text-verified" />}
              </p>
              <p className="mt-0.5 text-xs text-muted">
                {supplier.user?.name || ""} · {supplier.gstNumber ? `GSTIN ${supplier.gstNumber}` : ""}
              </p>
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-body">
                {supplier.address && (
                  <span className="flex items-center gap-1">
                    <Package size={12} className="text-primary" /> {supplier.address}
                  </span>
                )}
                {supplier.website && (
                  <a
                    href={supplier.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-primary hover:underline"
                  >
                    <Globe size={12} /> Website
                  </a>
                )}
              </div>
            </div>
          </div>
          <Link
            to={`/suppliers/${supplier._id}`}
            className="inline-flex h-11 items-center justify-center rounded-xl border border-edge-strong bg-surface px-5 text-sm font-bold text-body-strong transition-colors hover:border-primary hover:text-primary"
          >
            View supplier profile
          </Link>
        </div>
      )}

      {similar.length > 0 && (
        <div className="mt-12">
          <h2 className="section-title text-xl sm:text-2xl">Similar products</h2>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
            {similar.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        </div>
      )}

      <Modal open={inquiryOpen} onClose={() => setInquiryOpen(false)} title="Send inquiry">
        <div className="rounded-2xl border border-line bg-canvas p-4">
          <p className="text-sm font-bold text-heading">{product.productName}</p>
          <p className="mt-0.5 text-xs text-muted">
            {supplier?.companyName || "Supplier"} · {formatCurrency(product.price)} / {product.unit} · MOQ {product.moq}
          </p>
        </div>
        <div className="mt-4">
          <Textarea
            label="Your requirement"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={5}
            placeholder={`I'm interested in ${product.moq} ${product.unit}s of ${product.productName}. Please share your best price and delivery timeline.`}
            hint={`Requesting for ${quantity * product.moq} ${product.unit}s (quantity × MOQ)`}
          />
        </div>
        <div className="mt-5 flex justify-end gap-3">
          <Button variant="secondary" onClick={() => setInquiryOpen(false)}>
            Cancel
          </Button>
          <Button loading={mutationStatus === "loading"} onClick={handleInquiry}>
            Send Inquiry
          </Button>
        </div>
      </Modal>

      <BuyNowModal product={product} open={buyOpen} onClose={() => setBuyOpen(false)} />
    </div>
  );
};

export default ProductDetailsPage;