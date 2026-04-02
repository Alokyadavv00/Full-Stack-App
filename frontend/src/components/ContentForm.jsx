import { useState, useRef } from "react";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";
import { submitContent } from "../services/api";
const QUILL_MODULES = {
  toolbar: [
    [{ header: [1, 2, 3, false] }],
    ["bold", "italic", "underline", "strike"],
    [{ list: "ordered" }, { list: "bullet" }],
    ["blockquote", "code-block"],
    ["link"],
    ["clean"],
  ],
};
const QUILL_FORMATS = [
  "header",
  "bold",
  "italic",
  "underline",
  "strike",
  "list",
  "blockquote",
  "code-block",
  "link",
];
const isValidHex = (color) => /^#([0-9A-Fa-f]{3}){1,2}$/.test(color);
const hasTextContent = (html) => {
  if (!html) return false;
  const stripped = html
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ")
    .trim();
  return stripped.length > 0;
};
export default function ContentForm({ onSuccess, onError, clearMessages }) {
  const [heading, setHeading] = useState("");
  const [paragraph, setParagraph] = useState("");
  const [backgroundImage, setBackgroundImage] = useState("");
  const [textColor, setTextColor] = useState("#FFFFFF");
  const [fieldErrors, setFieldErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const colorInputRef = useRef(null);
  const validate = () => {
    const errors = {};
    if (!heading.trim()) {
      errors.heading = "Heading is required.";
    }
    if (!hasTextContent(paragraph)) {
      errors.paragraph = "Paragraph content is required.";
    }
    if (!backgroundImage.trim()) {
      errors.backgroundImage = "Background image URL is required.";
    } else {
      try {
        new URL(backgroundImage.trim());
      } catch {
        errors.backgroundImage = "Please enter a valid URL.";
      }
    }
    if (!textColor.trim()) {
      errors.textColor = "Text color is required.";
    } else if (!isValidHex(textColor.trim())) {
      errors.textColor =
        'Invalid HEX color. Use format #RGB or #RRGGBB (e.g., #FFF or #FF5733).';
    }
    return errors;
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    clearMessages();
    setFieldErrors({});
    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }
    setIsSubmitting(true);
    try {
      const result = await submitContent({
        heading: heading.trim(),
        paragraph,
        backgroundImage: backgroundImage.trim(),
        textColor: textColor.trim(),
      });
      if (result.success) {
        onSuccess(result);
      } else {
        onError(result);
      }
    } catch (err) {
      onError(err);
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-white text-lg font-bold"
            style={{ background: "var(--gradient-primary)" }}
          >
            ✎
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Content Editor</h2>
            <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>
              Fill in the fields below to update the preview
            </p>
          </div>
        </div>
      </div>
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div>
          <label
            htmlFor="heading"
            className="block text-sm font-semibold mb-2 text-white"
          >
            Heading <span style={{ color: "var(--color-accent)" }}>*</span>
          </label>
          <input
            id="heading"
            type="text"
            value={heading}
            onChange={(e) => {
              setHeading(e.target.value);
              if (fieldErrors.heading) {
                setFieldErrors((prev) => ({ ...prev, heading: undefined }));
              }
            }}
            placeholder="Enter your heading..."
            className="w-full px-4 py-3 rounded-xl text-sm font-medium outline-none transition-all duration-200"
            style={{
              background: "var(--color-surface)",
              border: fieldErrors.heading
                ? "1.5px solid var(--color-error)"
                : "1.5px solid var(--color-border)",
              color: "var(--color-text)",
            }}
            onFocus={(e) => {
              if (!fieldErrors.heading)
                e.target.style.borderColor = "var(--color-primary)";
              e.target.style.boxShadow = "var(--shadow-glow)";
            }}
            onBlur={(e) => {
              if (!fieldErrors.heading)
                e.target.style.borderColor = "var(--color-border)";
              e.target.style.boxShadow = "none";
            }}
          />
          {fieldErrors.heading && (
            <p
              className="mt-1.5 text-xs font-medium animate-slide-in"
              style={{ color: "var(--color-error)" }}
            >
              ⚠ {fieldErrors.heading}
            </p>
          )}
        </div>
        <div>
          <label className="block text-sm font-semibold mb-2 text-white">
            Paragraph <span style={{ color: "var(--color-accent)" }}>*</span>
          </label>
          <ReactQuill
            theme="snow"
            value={paragraph}
            onChange={(value) => {
              setParagraph(value);
              if (fieldErrors.paragraph) {
                setFieldErrors((prev) => ({ ...prev, paragraph: undefined }));
              }
            }}
            modules={QUILL_MODULES}
            formats={QUILL_FORMATS}
            placeholder="Write your content here..."
          />
          {fieldErrors.paragraph && (
            <p
              className="mt-1.5 text-xs font-medium animate-slide-in"
              style={{ color: "var(--color-error)" }}
            >
              ⚠ {fieldErrors.paragraph}
            </p>
          )}
        </div>
        <div>
          <label
            htmlFor="backgroundImage"
            className="block text-sm font-semibold mb-2 text-white"
          >
            Background Image URL{" "}
            <span style={{ color: "var(--color-accent)" }}>*</span>
          </label>
          <input
            id="backgroundImage"
            type="url"
            value={backgroundImage}
            onChange={(e) => {
              setBackgroundImage(e.target.value);
              if (fieldErrors.backgroundImage) {
                setFieldErrors((prev) => ({
                  ...prev,
                  backgroundImage: undefined,
                }));
              }
            }}
            placeholder="https://example.com/image.jpg"
            className="w-full px-4 py-3 rounded-xl text-sm font-medium outline-none transition-all duration-200"
            style={{
              background: "var(--color-surface)",
              border: fieldErrors.backgroundImage
                ? "1.5px solid var(--color-error)"
                : "1.5px solid var(--color-border)",
              color: "var(--color-text)",
            }}
            onFocus={(e) => {
              if (!fieldErrors.backgroundImage)
                e.target.style.borderColor = "var(--color-primary)";
              e.target.style.boxShadow = "var(--shadow-glow)";
            }}
            onBlur={(e) => {
              if (!fieldErrors.backgroundImage)
                e.target.style.borderColor = "var(--color-border)";
              e.target.style.boxShadow = "none";
            }}
          />
          {fieldErrors.backgroundImage && (
            <p
              className="mt-1.5 text-xs font-medium animate-slide-in"
              style={{ color: "var(--color-error)" }}
            >
              ⚠ {fieldErrors.backgroundImage}
            </p>
          )}
        </div>
        <div>
          <label
            htmlFor="textColor"
            className="block text-sm font-semibold mb-2 text-white"
          >
            Text Color (HEX){" "}
            <span style={{ color: "var(--color-accent)" }}>*</span>
          </label>
          <div className="flex items-center gap-3">
            <input
              id="textColor"
              type="text"
              value={textColor}
              onChange={(e) => {
                let val = e.target.value;
                if (val && !val.startsWith("#")) {
                  val = "#" + val;
                }
                setTextColor(val);
                if (fieldErrors.textColor) {
                  setFieldErrors((prev) => ({
                    ...prev,
                    textColor: undefined,
                  }));
                }
              }}
              placeholder="#FFFFFF"
              className="flex-1 px-4 py-3 rounded-xl text-sm font-mono font-medium outline-none transition-all duration-200"
              style={{
                background: "var(--color-surface)",
                border: fieldErrors.textColor
                  ? "1.5px solid var(--color-error)"
                  : "1.5px solid var(--color-border)",
                color: "var(--color-text)",
              }}
              onFocus={(e) => {
                if (!fieldErrors.textColor)
                  e.target.style.borderColor = "var(--color-primary)";
                e.target.style.boxShadow = "var(--shadow-glow)";
              }}
              onBlur={(e) => {
                if (!fieldErrors.textColor)
                  e.target.style.borderColor = "var(--color-border)";
                e.target.style.boxShadow = "none";
              }}
            />
            <div className="relative">
              <button
                type="button"
                onClick={() => colorInputRef.current?.click()}
                className="w-11 h-11 rounded-xl border-2 cursor-pointer transition-transform duration-200 hover:scale-110"
                style={{
                  backgroundColor: isValidHex(textColor) ? textColor : "#FFFFFF",
                  borderColor: "var(--color-border)",
                }}
                title="Pick a color"
              />
              <input
                ref={colorInputRef}
                type="color"
                value={isValidHex(textColor) ? textColor : "#FFFFFF"}
                onChange={(e) => {
                  setTextColor(e.target.value.toUpperCase());
                  if (fieldErrors.textColor) {
                    setFieldErrors((prev) => ({
                      ...prev,
                      textColor: undefined,
                    }));
                  }
                }}
                className="absolute inset-0 opacity-0 w-0 h-0"
                tabIndex={-1}
              />
            </div>
          </div>
          {fieldErrors.textColor && (
            <p
              className="mt-1.5 text-xs font-medium animate-slide-in"
              style={{ color: "var(--color-error)" }}
            >
              ⚠ {fieldErrors.textColor}
            </p>
          )}
        </div>
        <button
          id="submit-button"
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3.5 rounded-xl text-white font-semibold text-sm tracking-wide
                     transition-all duration-300 cursor-pointer
                     disabled:opacity-60 disabled:cursor-not-allowed
                     hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
          style={{
            background: isSubmitting
              ? "var(--color-surface-lighter)"
              : "var(--gradient-primary)",
            boxShadow: isSubmitting ? "none" : "0 4px 15px rgba(255, 75, 43, 0.4)",
          }}
        >
          {isSubmitting ? (
            <span className="flex items-center justify-center gap-2">
              <svg
                className="w-4 h-4 animate-spin"
                viewBox="0 0 24 24"
                fill="none"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                />
              </svg>
              Validating & Submitting...
            </span>
          ) : (
            "Submit Content"
          )}
        </button>
      </form>
    </div>
  );
}
