import { useState } from "react";
import ContentForm from "./components/ContentForm";
import ContentPreview from "./components/ContentPreview";
export default function App() {
  const [previewContent, setPreviewContent] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessages, setErrorMessages] = useState([]);
  const handleSuccess = (result) => {
    setPreviewContent(result.data);
    setSuccessMessage(result.message || "Content submitted successfully!");
    setErrorMessages([]);
    setTimeout(() => setSuccessMessage(""), 5000);
  };
  const handleError = (error) => {
    setErrorMessages(error.errors || [error.message || "An unexpected error occurred."]);
    setSuccessMessage("");
  };
  const clearMessages = () => {
    setSuccessMessage("");
    setErrorMessages([]);
  };
  return (
    <div
      className="min-h-screen"
      style={{ background: "var(--gradient-dark)" }}
    >
      <header
        className="sticky top-0 z-50 backdrop-blur-xl"
        style={{
          background: "rgba(26, 26, 46, 0.85)",
          borderBottom: "1px solid var(--color-border)",
        }}
      >
        <div className="w-full px-4 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 flex items-center justify-center">
              <img 
                src="/nidish-icon.png" 
                alt="Nidish Icon" 
                className="w-full h-full object-contain drop-shadow-md" 
              />
            </div>
            <h1 className="text-xl font-bold text-white tracking-tight">
              Nidish Content Manager
            </h1>
          </div>
          <div className="flex items-center">
            <img 
              src="/nidish-logo.png.png" 
              alt="Nidish Logo" 
              className="h-7 w-auto object-contain" 
            />
          </div>
        </div>
      </header>
      <main className="w-full px-2 lg:px-6 py-8">
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] flex flex-col gap-4 w-full max-w-md pointer-events-none">
          {successMessage && (
            <div
              className="px-5 py-4 rounded-xl flex items-center gap-3 animate-fade-in shadow-2xl pointer-events-auto"
              style={{
                background: "rgba(20, 20, 30, 0.95)",
                border: "1px solid rgba(74, 222, 128, 0.3)",
                backdropFilter: "blur(12px)",
              }}
            >
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: "rgba(74, 222, 128, 0.2)" }}
              >
                <svg
                  className="w-4 h-4"
                  style={{ color: "var(--color-success)" }}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <p
                className="text-sm font-medium flex-1"
                style={{ color: "var(--color-success)" }}
              >
                {successMessage}
              </p>
              <button
                onClick={() => setSuccessMessage("")}
                className="text-green-300/60 hover:text-green-300 transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>
          )}
          {errorMessages.length > 0 && (
            <div
              className="px-5 py-4 rounded-xl shadow-2xl animate-fade-in pointer-events-auto"
              style={{
                background: "rgba(20, 20, 30, 0.95)",
                border: "1px solid rgba(248, 113, 113, 0.3)",
                backdropFilter: "blur(12px)",
              }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: "rgba(248, 113, 113, 0.2)" }}
                >
                  <svg
                    className="w-4 h-4"
                    style={{ color: "var(--color-error)" }}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </div>
                <p
                  className="text-sm font-semibold flex-1"
                  style={{ color: "var(--color-error)" }}
                >
                  Validation Failed
                </p>
                <button
                  onClick={() => setErrorMessages([])}
                  className="text-red-300/60 hover:text-red-300 transition-colors cursor-pointer"
                >
                  ✕
                </button>
              </div>
              <ul className="ml-11 space-y-1.5 pb-1">
                {errorMessages.map((err, i) => (
                  <li
                    key={i}
                    className="text-sm animate-slide-in leading-snug"
                    style={{
                      color: "rgba(248, 113, 113, 0.9)",
                      animationDelay: `${i * 80}ms`,
                    }}
                  >
                    • {err}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          <div
            className="lg:col-span-4 xl:col-span-5 rounded-2xl p-6 md:p-8"
            style={{
              background: "var(--color-surface-light)",
              border: "1px solid var(--color-border)",
              boxShadow: "0 4px 24px rgba(0,0,0,0.15)",
            }}
          >
            <ContentForm
              onSuccess={handleSuccess}
              onError={handleError}
              clearMessages={clearMessages}
            />
          </div>
          <div
            className="lg:col-span-8 xl:col-span-7 rounded-2xl p-6 md:p-8"
            style={{
              background: "var(--color-surface-light)",
              border: "1px solid var(--color-border)",
              boxShadow: "0 4px 24px rgba(0,0,0,0.15)",
            }}
          >
            <ContentPreview content={previewContent} />
          </div>
        </div>
      </main>
      <footer className="py-6 text-center">
        <p
          className="text-xs"
          style={{ color: "var(--color-text-muted)" }}
        >
          Built with React + Express • Full Stack Assignment
        </p>
      </footer>
    </div>
  );
}
