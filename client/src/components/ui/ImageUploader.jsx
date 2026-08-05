import { useEffect, useRef } from "react";
import { ImagePlus, X, Upload } from "lucide-react";

const ImageUploader = ({
  label = "Images",
  files,
  onChange,
  previewUrls = [],
  onRemovePreview,
  max = 5,
  hint,
}) => {
  const inputRef = useRef(null);
  const urlMap = useRef(new Map());

  const getUrl = (file) => {
    if (!urlMap.current.has(file)) {
      urlMap.current.set(file, URL.createObjectURL(file));
    }
    return urlMap.current.get(file);
  };

  useEffect(() => {
    const current = new Set(files);
    for (const [file, url] of urlMap.current) {
      if (!current.has(file)) {
        URL.revokeObjectURL(url);
        urlMap.current.delete(file);
      }
    }
  }, [files]);

  useEffect(() => {
    const urls = urlMap.current;
    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
      urls.clear();
    };
  }, []);

  const handleFiles = (e) => {
    const selected = Array.from(e.target.files || []);
    onChange([...files, ...selected].slice(0, max));
    e.target.value = "";
  };

  const removeFile = (index) => {
    onChange(files.filter((_, i) => i !== index));
  };

  const canAdd = files.length + previewUrls.length < max;

  return (
    <div className="w-full">
      <span className="label mb-1.5 block">
        {label}
        {hint && <span className="ml-1 font-normal text-muted">({hint})</span>}
      </span>

      <div className="flex flex-wrap gap-3">
        {previewUrls.map((url, i) => (
          <div
            key={`existing-${i}`}
            className="relative h-24 w-24 overflow-hidden rounded-xl border border-edge bg-canvas"
          >
            <img
              src={url}
              alt={`${label} preview ${i + 1}`}
              className="h-full w-full object-cover"
            />
            {onRemovePreview && (
              <button
                type="button"
                onClick={() => onRemovePreview(i)}
                className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-sidebar/70 text-surface transition-colors hover:bg-danger"
                aria-label="Remove image"
              >
                <X size={12} />
              </button>
            )}
          </div>
        ))}

        {files.map((file, i) => (
          <div
            key={`new-${i}`}
            className="relative h-24 w-24 overflow-hidden rounded-xl border border-edge bg-canvas"
          >
            <img
              src={getUrl(file)}
              alt={`New image ${i + 1}`}
              className="h-full w-full object-cover"
            />
            <button
              type="button"
              onClick={() => removeFile(i)}
              className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-sidebar/70 text-surface transition-colors hover:bg-danger"
              aria-label="Remove image"
            >
              <X size={12} />
            </button>
          </div>
        ))}

        {canAdd && (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="flex h-24 w-24 flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-dashed border-edge-strong bg-canvas text-muted transition-colors hover:border-primary hover:text-primary"
          >
            <ImagePlus size={20} />
            <span className="text-[11px] font-semibold">Add</span>
          </button>
        )}

        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          className="hidden"
          onChange={handleFiles}
        />
      </div>
    </div>
  );
};

export const SingleImageUpload = ({ label, file, onChange, previewUrl, onRemove }) => {
  const inputRef = useRef(null);
  const objectUrl = useRef(null);

  useEffect(() => {
    if (!file) {
      if (objectUrl.current) {
        URL.revokeObjectURL(objectUrl.current);
        objectUrl.current = null;
      }
      return;
    }
    objectUrl.current = URL.createObjectURL(file);
    return () => {
      if (objectUrl.current) URL.revokeObjectURL(objectUrl.current);
      objectUrl.current = null;
    };
  }, [file]);

  return (
    <div className="w-full">
      <span className="label mb-1.5 block">{label}</span>

      {(file || previewUrl) && (
        <div className="relative mb-3 inline-block">
          <div className="h-28 w-28 overflow-hidden rounded-xl border border-edge bg-canvas">
            <img
              src={file ? objectUrl.current : previewUrl}
              alt={`${label} preview`}
              className="h-full w-full object-cover"
            />
          </div>
          <button
            type="button"
            onClick={() => {
              if (file) onChange(null);
              else onRemove?.();
            }}
            className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-sidebar text-surface shadow-card-lg transition-colors hover:bg-danger"
            aria-label="Remove upload"
          >
            <X size={13} />
          </button>
        </div>
      )}

      {!file && !previewUrl && (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="flex h-28 w-28 flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-dashed border-edge-strong bg-canvas text-muted transition-colors hover:border-primary hover:text-primary"
        >
          <Upload size={20} />
          <span className="text-[11px] font-semibold">Upload logo</span>
        </button>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={(e) => onChange(e.target.files?.[0] || null)}
      />
    </div>
  );
};

export default ImageUploader;