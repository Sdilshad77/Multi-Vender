import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import { CheckCircle2, Inbox, Reply, Send, XCircle } from "lucide-react";
import {
  fetchSupplierInquiries,
  replyToInquiry,
  updateInquiryStatus,
} from "../../features/inquiries/inquiriesSlice";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import Textarea from "../../components/ui/Textarea";
import Modal from "../../components/ui/Modal";
import EmptyState from "../../components/ui/EmptyState";
import ErrorState from "../../components/ui/ErrorState";
import { timeAgo } from "../../utils/format";

const badgeColor = (status) =>
  status === "Replied" ? "green" : status === "Closed" ? "slate" : "amber";

const SupplierInquiriesPage = () => {
  const dispatch = useDispatch();
  const { supplierInquiries, supplierStatus, error } = useSelector((state) => state.inquiries);
  const mutationStatus = useSelector((state) => state.inquiries.mutationStatus);

  const [replyTarget, setReplyTarget] = useState(null);
  const [replyText, setReplyText] = useState("");

  useEffect(() => {
    if (supplierStatus === "idle") dispatch(fetchSupplierInquiries());
  }, [dispatch, supplierStatus]);

  const openReply = (inquiry) => {
    setReplyTarget(inquiry);
    setReplyText(inquiry.reply || "");
  };

  const handleReply = async () => {
    if (!replyText.trim()) {
      toast.error("Write a reply before sending.");
      return;
    }
    const result = await dispatch(replyToInquiry({ id: replyTarget._id, reply: replyText.trim() }));
    if (replyToInquiry.fulfilled.match(result)) {
      toast.success("Reply sent to buyer.");
      setReplyTarget(null);
    } else {
      toast.error(result.payload || "Failed to send reply.");
    }
  };

  const handleStatus = async (inquiry, status) => {
    const result = await dispatch(updateInquiryStatus({ id: inquiry._id, status }));
    if (updateInquiryStatus.fulfilled.match(result)) {
      toast.success(`Inquiry marked as ${status}.`);
    } else {
      toast.error(result.payload || "Failed to update status.");
    }
  };

  return (
    <>
      <div className="mb-8">
        <span className="eyebrow">Inbox</span>
        <h1 className="section-title mt-3">Buyer inquiries</h1>
        <p className="section-subtitle mx-0 mt-2">
          Reply fast to win more orders — buyers expect a response within 24 hours.
        </p>
      </div>

      {supplierStatus === "loading" && (
        <div className="space-y-3">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="skeleton h-32 w-full rounded-2xl" />
          ))}
        </div>
      )}
      {supplierStatus === "failed" && (
        <ErrorState message={error} onRetry={() => dispatch(fetchSupplierInquiries())} />
      )}
      {supplierStatus === "succeeded" && supplierInquiries.length === 0 && (
        <EmptyState
          icon={Inbox}
          title="Inbox is empty"
          description="When buyers inquire about your products, their messages will land here."
        />
      )}
      {supplierStatus === "succeeded" && supplierInquiries.length > 0 && (
        <div className="space-y-4">
          {supplierInquiries.map((inquiry) => (
            <div key={inquiry._id} className="card card-pad">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-base font-bold text-heading">
                      {inquiry.buyer?.name || "Buyer"}
                    </p>
                    <Badge dot color={badgeColor(inquiry.status)}>{inquiry.status}</Badge>
                  </div>
                  <p className="mt-1 text-xs text-muted">
                    {inquiry.buyer?.email || ""} · {timeAgo(inquiry.createdAt)} · about{" "}
                    <span className="font-semibold text-body-strong">
                      {inquiry.product?.productName || "a product"}
                    </span>
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {!inquiry.reply && inquiry.status !== "Closed" && (
                    <Button size="sm" onClick={() => openReply(inquiry)}>
                      <Reply size={13} /> Reply
                    </Button>
                  )}
                  {inquiry.status === "Pending" && (
                    <Button size="sm" variant="secondary" onClick={() => handleStatus(inquiry, "Closed")}>
                      <XCircle size={13} /> Close
                    </Button>
                  )}
                  {inquiry.status === "Replied" && (
                    <Button size="sm" variant="secondary" onClick={() => handleStatus(inquiry, "Closed")}>
                      <CheckCircle2 size={13} /> Mark closed
                    </Button>
                  )}
                  {inquiry.status === "Closed" && (
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => handleStatus(inquiry, "Pending")}
                    >
                      Reopen
                    </Button>
                  )}
                </div>
              </div>

              <div className="mt-4 rounded-2xl bg-canvas p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-muted">Buyer's message</p>
                <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-body-strong">
                  {inquiry.message}
                </p>
              </div>

              {inquiry.reply && (
                <div className="mt-3 rounded-2xl border border-primary-soft bg-primary-faint p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-primary-hover">
                    Your reply
                  </p>
                  <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-body-strong">
                    {inquiry.reply}
                  </p>
                  {inquiry.repliedAt && (
                    <p className="mt-2 text-[11px] text-muted">Replied {timeAgo(inquiry.repliedAt)}</p>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <Modal open={!!replyTarget} onClose={() => setReplyTarget(null)} title="Reply to buyer">
        <div className="rounded-2xl border border-line bg-canvas p-4">
          <p className="text-sm font-bold text-heading">{replyTarget?.buyer?.name || "Buyer"}</p>
          <p className="mt-0.5 text-xs text-muted">
            About {replyTarget?.product?.productName || "a product"}
          </p>
        </div>
        <div className="mt-4">
          <Textarea
            label="Your reply"
            rows={5}
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            placeholder="Share your best price, delivery timeline, and next steps..."
            hint="Max 2000 characters"
          />
        </div>
        <div className="mt-5 flex justify-end gap-3">
          <Button variant="secondary" onClick={() => setReplyTarget(null)}>
            Cancel
          </Button>
          <Button loading={mutationStatus === "loading"} onClick={handleReply}>
            <Send size={15} /> Send reply
          </Button>
        </div>
      </Modal>
    </>
  );
};

export default SupplierInquiriesPage;

