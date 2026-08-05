import { ImageOff } from "lucide-react";

const ProductImage = ({
  src,
  alt = "Product",
  className = "aspect-[4/3]",
  ratio = undefined,
}) => {
  const cls = ratio
    ? `${ratio} w-full`
    : `w-full ${className.includes("aspect") ? className : `aspect-[4/3] ${className}`}`;

  if (!src) {
    return (
      <div className={`${cls} flex items-center justify-center bg-surface-alt`}>
        <ImageOff size={22} className="text-muted" />
      </div>
    );
  }

  return <img src={src} alt={alt} loading="lazy" className={`${cls} object-cover`} />;
};

export default ProductImage;