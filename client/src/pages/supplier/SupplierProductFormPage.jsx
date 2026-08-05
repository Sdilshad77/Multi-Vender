import { useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { ChevronLeft, PackagePlus, Save } from "lucide-react";
import { fetchCategories } from "../../features/categories/categoriesSlice";
import {
  createProduct,
  updateProduct,
  fetchMyProducts,
} from "../../features/products/productsSlice";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import Textarea from "../../components/ui/Textarea";
import Select from "../../components/ui/Select";
import ImageUploader from "../../components/ui/ImageUploader";

const unitOptions = ["Piece", "Kg", "Gram", "Liter", "Box", "Packet", "Dozen"];

const emptyForm = {
  productName: "",
  category: "",
  brand: "",
  price: "",
  moq: "",
  unit: "Piece",
  description: "",
  stock: "",
};

const SupplierProductFormPage = () => {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const categories = useSelector((state) => state.categories.categories);
  const categoriesStatus = useSelector((state) => state.categories.status);
  const myProducts = useSelector((state) => state.products.myProducts);
  const mutationStatus = useSelector((state) => state.products.mutationStatus);

  const editingProduct = useMemo(
    () => (isEdit ? myProducts.find((p) => p._id === id) : null),
    [isEdit, id, myProducts],
  );

  const [form, setForm] = useState(emptyForm);
  const [files, setFiles] = useState([]);
  const [existingImages, setExistingImages] = useState([]);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (categoriesStatus === "idle") dispatch(fetchCategories());
    if (isEdit && myProducts.length === 0) dispatch(fetchMyProducts());
  }, [dispatch, categoriesStatus, isEdit, myProducts.length]);

  useEffect(() => {
    if (isEdit && editingProduct) {
      setForm({
        productName: editingProduct.productName,
        category: editingProduct.category?._id || editingProduct.category || "",
        brand: editingProduct.brand,
        price: String(editingProduct.price ?? ""),
        moq: String(editingProduct.moq ?? ""),
        unit: editingProduct.unit,
        description: editingProduct.description,
        stock: String(editingProduct.stock ?? ""),
      });
      setExistingImages(
        (editingProduct.images || []).filter((img) => img.url).map((img) => img.url),
      );
    }
  }, [isEdit, editingProduct]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((errs) => ({ ...errs, [name]: "" }));
  };

  const validate = () => {
    const errs = {};
    if (form.productName.trim().length < 2) errs.productName = "Product name is required";
    if (!form.category) errs.category = "Select a category";
    if (form.brand.trim().length < 2) errs.brand = "Brand is required";
    const price = Number(form.price);
    if (!price || price <= 0) errs.price = "Enter a valid price";
    const moq = Number(form.moq);
    if (!moq || moq < 1) errs.moq = "MOQ must be at least 1";
    const stock = Number(form.stock);
    if (stock < 0 || Number.isNaN(stock)) errs.stock = "Enter a valid stock count";
    if (form.description.trim().length < 20)
      errs.description = "Description must be at least 20 characters";
    if (!isEdit && existingImages.length === 0 && files.length === 0)
      errs.images = "Add at least one product image";
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length) return;

    const formData = new FormData();
    Object.entries(form).forEach(([key, value]) => formData.append(key, value));
    files.forEach((file) => formData.append("images", file));

    if (isEdit) {
      const result = await dispatch(updateProduct({ id, formData }));
      if (updateProduct.fulfilled.match(result)) {
        toast.success("Product updated successfully.");
        navigate("/supplier/products");
      } else {
        toast.error(result.payload || "Failed to update product.");
      }
    } else {
      const result = await dispatch(createProduct(formData));
      if (createProduct.fulfilled.match(result)) {
        toast.success("Product created and is now live.");
        navigate("/supplier/products");
      } else {
        toast.error(result.payload || "Failed to create product.");
      }
    }
  };

  return (
    <>
      <div className="mb-8">
        <Link
          to="/supplier/products"
          className="mb-4 inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:text-primary-hover"
        >
          <ChevronLeft size={14} /> Back to products
        </Link>
        <span className="eyebrow">{isEdit ? "Edit listing" : "New listing"}</span>
        <h1 className="section-title mt-3">
          {isEdit ? "Edit product" : "Add a product"}
        </h1>
        <p className="section-subtitle mx-0 mt-2">
          Fill in the details below. Your listing goes live immediately for buyers.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6">
          <div className="card card-pad space-y-5">
            <h2 className="panel-title">
              <PackagePlus size={16} /> Product details
            </h2>
            <Input
              label="Product name"
              name="productName"
              value={form.productName}
              onChange={handleChange}
              error={errors.productName}
              placeholder="e.g. 3-Ply Disposable Face Masks"
            />
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Select
                label="Category"
                name="category"
                value={form.category}
                onChange={handleChange}
                error={errors.category}
                placeholder="Select category"
                options={categories.map((c) => ({ value: c._id, label: c.name }))}
              />
              <Input
                label="Brand"
                name="brand"
                value={form.brand}
                onChange={handleChange}
                error={errors.brand}
                placeholder="e.g. MediCare"
              />
            </div>
            <Textarea
              label="Description"
              name="description"
              rows={5}
              value={form.description}
              onChange={handleChange}
              error={errors.description}
              placeholder="Describe specifications, material, packaging, MOQ benefits..."
            />
          </div>

          <div className="card card-pad">
            <h2 className="panel-title mb-5">
              <PackagePlus size={16} /> Pricing & inventory
            </h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
              <Input
                label="Price (₹)"
                name="price"
                type="number"
                min="0"
                step="0.01"
                value={form.price}
                onChange={handleChange}
                error={errors.price}
                placeholder="0.00"
              />
              <Input
                label="Minimum order qty"
                name="moq"
                type="number"
                min="1"
                step="1"
                value={form.moq}
                onChange={handleChange}
                error={errors.moq}
                placeholder="e.g. 100"
              />
              <div>
                <label className="label">Unit</label>
                <Select
                  name="unit"
                  value={form.unit}
                  onChange={handleChange}
                  options={unitOptions.map((u) => ({ value: u, label: u }))}
                />
              </div>
            </div>
            <div className="mt-5 max-w-xs">
              <Input
                label="Stock available"
                name="stock"
                type="number"
                min="0"
                step="1"
                value={form.stock}
                onChange={handleChange}
                error={errors.stock}
                placeholder="e.g. 5000"
              />
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="card card-pad">
            <h2 className="panel-title mb-4">Product images</h2>
            <ImageUploader
              label="Upload up to 5 images"
              hint="JPG/PNG/WebP"
              files={files}
              onChange={setFiles}
              previewUrls={existingImages}
              onRemovePreview={(i) =>
                setExistingImages((imgs) => imgs.filter((_, idx) => idx !== i))
              }
              max={5}
            />
            {errors.images && (
              <p className="mt-2 text-xs font-medium text-danger">{errors.images}</p>
            )}
          </div>

          <div className="card card-pad">
            <h2 className="panel-title mb-3">Before you publish</h2>
            <ul className="space-y-2.5 text-xs leading-relaxed text-body">
              <li className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                Clear photos help buyers make decisions faster.
              </li>
              <li className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                Accurate pricing avoids back-and-forth negotiations.
              </li>
              <li className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                Your SKU is generated automatically.
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <Button
              type="submit"
              size="lg"
              className="w-full"
              loading={mutationStatus === "loading"}
            >
              <Save size={16} />
              {isEdit ? "Save changes" : "Publish product"}
            </Button>
            <Button variant="secondary" size="lg" className="w-full" to="/supplier/products">
              Cancel
            </Button>
          </div>
        </div>
      </form>
    </>
  );
};

export default SupplierProductFormPage;

