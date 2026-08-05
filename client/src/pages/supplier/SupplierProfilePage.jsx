import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { Building2, ChevronLeft, Save } from "lucide-react";
import {
  fetchSupplierProfile,
  createSupplierProfile,
  updateSupplierProfile,
} from "../../features/suppliers/suppliersSlice";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import Textarea from "../../components/ui/Textarea";
import { SingleImageUpload } from "../../components/ui/ImageUploader";
import EmptyState from "../../components/ui/EmptyState";

const emptyForm = {
  companyName: "",
  gstNumber: "",
  email: "",
  phone: "",
  address: "",
  website: "",
  description: "",
};

const SupplierProfilePage = () => {
  const dispatch = useDispatch();
  const { profile, profileExists, profileStatus, mutationStatus } = useSelector(
    (state) => state.suppliers,
  );

  const [form, setForm] = useState(emptyForm);
  const [logoFile, setLogoFile] = useState(null);
  const [removeLogo, setRemoveLogo] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (profileStatus === "idle") dispatch(fetchSupplierProfile());
  }, [dispatch, profileStatus]);

  useEffect(() => {
    if (profile && profileExists) {
      setForm({
        companyName: profile.companyName || "",
        gstNumber: profile.gstNumber || "",
        email: profile.email || "",
        phone: profile.phone || "",
        address: profile.address || "",
        website: profile.website || "",
        description: profile.description || "",
      });
    }
  }, [profile, profileExists]);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setErrors((errs) => ({ ...errs, [e.target.name]: "" }));
  };

  const validate = () => {
    const errs = {};
    if (form.companyName.trim().length < 2) errs.companyName = "Company name is required";
    if (!/^[0-9A-Z]{15}$/i.test(form.gstNumber.trim()))
      errs.gstNumber = "Enter a valid 15-character GSTIN";
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) errs.email = "Enter a valid email";
    if (!/^[+0-9\s-]{10,15}$/.test(form.phone.trim())) errs.phone = "Enter a valid phone number";
    if (form.address.trim().length < 5) errs.address = "Enter your business address";
    if (form.website && !/^[a-zA-Z0-9.\-]+\.[a-z]{2,}$/i.test(form.website.trim()))
      errs.website = "Enter a valid website URL (without http://)";
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length) return;

    const formData = new FormData();
    Object.entries(form).forEach(([key, value]) => formData.append(key, value));
    if (logoFile) formData.append("logo", logoFile);
    if (removeLogo && !logoFile) formData.append("removeLogo", "true");

    const action = profileExists ? updateSupplierProfile : createSupplierProfile;
    const result = await dispatch(action(formData));
    if (action.fulfilled.match(result)) {
      toast.success(profileExists ? "Company profile updated." : "Company profile created!");
      setRemoveLogo(false);
    } else {
      toast.error(result.payload || "Failed to save company profile.");
    }
  };

  if (profileStatus === "loading") {
    return (
      <div className="space-y-4">
        <div className="skeleton h-8 w-1/3 rounded" />
        <div className="skeleton h-72 w-full rounded-2xl" />
      </div>
    );
  }

  if (profileStatus === "failed") {
    return (
      <EmptyState
        icon={Building2}
        title="Couldn't load profile"
        description="Something went wrong while fetching your company profile."
        action={
          <Button onClick={() => dispatch(fetchSupplierProfile())}>Try again</Button>
        }
      />
    );
  }

  return (
    <>
      <div className="mb-8">
        <Link
          to="/supplier"
          className="mb-4 inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:text-primary-hover"
        >
          <ChevronLeft size={14} /> Back to dashboard
        </Link>
        <span className="eyebrow">Company</span>
        <h1 className="section-title mt-3">Supplier profile</h1>
        <p className="section-subtitle mx-0 mt-2">
          {profileExists
            ? "Keep your company details accurate — buyers see this on your public profile."
            : "Tell buyers who you are. This appears on your public supplier page."}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6">
          <div className="card card-pad space-y-5">
            <h2 className="panel-title">Company information</h2>
            <Input
              label="Company name"
              name="companyName"
              value={form.companyName}
              onChange={handleChange}
              error={errors.companyName}
              placeholder="e.g. MediCare Supplies Pvt Ltd"
            />
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Input
                label="GST number"
                name="gstNumber"
                value={form.gstNumber}
                onChange={handleChange}
                error={errors.gstNumber}
                placeholder="e.g. 27AABCU9603R1ZM"
              />
              <Input
                label="Phone"
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
                error={errors.phone}
                placeholder="+91 98765 43210"
              />
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Input
                label="Business email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                error={errors.email}
                placeholder="sales@company.com"
              />
              <Input
                label="Website (optional)"
                name="website"
                value={form.website}
                onChange={handleChange}
                error={errors.website}
                placeholder="company.com"
              />
            </div>
            <Textarea
              label="Business address"
              name="address"
              rows={2}
              value={form.address}
              onChange={handleChange}
              error={errors.address}
              placeholder="Full address including city and state"
            />
            <Textarea
              label="About your company"
              name="description"
              rows={4}
              value={form.description}
              onChange={handleChange}
              placeholder="What do you manufacture or supply? Mention industries served and capabilities."
            />
          </div>
        </div>

        <div className="space-y-6">
          <div className="card card-pad">
            <h2 className="panel-title mb-4">Company logo</h2>
            <SingleImageUpload
              label="Logo"
              file={logoFile}
              onChange={(file) => {
                setLogoFile(file);
                setRemoveLogo(false);
              }}
              previewUrl={profile?.logo?.url}
              onRemove={() => {
                setRemoveLogo(true);
                setLogoFile(null);
              }}
            />
          </div>

          <div className="card card-pad">
            <h2 className="panel-title mb-3">Verification status</h2>
            <p className="text-sm text-body">
              Your admin-approved account is live. The company profile is visible to
              buyers immediately after saving.
            </p>
          </div>

          <Button
            type="submit"
            size="lg"
            className="w-full"
            loading={mutationStatus === "loading"}
          >
            <Save size={16} />
            {profileExists ? "Save changes" : "Create company profile"}
          </Button>
        </div>
      </form>
    </>
  );
};

export default SupplierProfilePage;

