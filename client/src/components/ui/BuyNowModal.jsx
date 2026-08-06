import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Minus, Plus } from "lucide-react";
import toast from "react-hot-toast";
import { createInquiry } from "../../features/inquiries/inquiriesSlice";
import Modal from "./Modal";
import Button from "./Button";
import Textarea from "./Textarea";
import { formatCurrency } from "../../utils/format";

const BuyNowModal = ({ product, open, onClose }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { isAuthenticated } = useSelector((state) => state.auth);
  const mutationStatus = useSelector((state) => state.inquiries.mutationStatus);

  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");

  if (!product) return null;

  const supplier = typeof product.supplier === "object" ? product.supplier : null;
  const totalUnits = quantity * product.moq;

  const handleBuy = async () => {
    if (!isAuthenticated) {
      toast.error("Please sign in to buy a product.");
      onClose();
      navigate("/login");
      return;
    }
    if (!message.trim()) {
      toast.error("Please write a message about your requirement.");
      return;
    }
    const result = await dispatch(
      createInquiry({ product: product._id, message: message.trim() }),
    );
    if (createInquiry.fulfilled.match(result)) {
      toast.success("Purchase request sent! The supplier will reply soon.");
      setMessage("");
      setQuantity(1);
      onClose();
    } else {
      toast.error(result.payload || "Failed to send purchase request.");
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Buy now"
      subtitle="Send a purchase request — the supplier will confirm price and delivery."
    >
      <div className="rounded-2xl border border-line bg-canvas p-4">
        <p className="text-sm font-bold text-heading">{product.productName}</p>
        <p className="mt-0.5 text-xs text-muted">
          {supplier?.companyName || "Supplier"} · {formatCurrency(product.price)} / {product.unit} ·
          MOQ {product.moq}
        </p>
      </div>

      <div className="mt-4">
        <p className="label">Quantity (lots of {product.moq})</p>
        <div className="mt-1.5 flex items-center gap-3">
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
          <span className="text-sm font-bold text-heading">
            {totalUnits} {product.unit}(s) = {formatCurrency(product.price * totalUnits)}
          </span>
        </div>
      </div>

      <div className="mt-4">
        <Textarea
          label="Your requirement"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={4}
          placeholder={`I want to buy ${totalUnits} ${product.unit}s of ${product.productName}. Please share the final price and delivery timeline.`}
        />
      </div>

      <div className="mt-5 flex justify-end gap-3">
        <Button variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button loading={mutationStatus === "loading"} onClick={handleBuy}>
          Confirm Purchase Request
        </Button>
      </div>
    </Modal>
  );
};

export default BuyNowModal;
