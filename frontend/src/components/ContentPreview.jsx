import { useState } from "react";
const DEFAULT_CONTENT = {
  heading: "Welcome to Content Manager",
  paragraph:
    "Create beautiful content sections with custom backgrounds, rich text, and personalized styling. Use the editor on the left to get started.",
  backgroundImage:
    "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80",
  textColor: "#FFFFFF",
};
export default function ContentPreview({ content }) {
  const displayContent = content || DEFAULT_CONTENT;
  const isDefault = !content;
  const [isFullscreen, setIsFullscreen] = useState(false);
  return (
    <>
      <div className="animate-fade-in">
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-white text-lg font-bold"
              style={{ background: "var(--gradient-primary)" }}
            >
              ◉
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Live Preview</h2>
              <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>
                {isDefault
                  ? "Showing default content — submit to update"
                  : "Updated with your submitted content"}
              </p>
            </div>
          </div>
        </div>
        <div
          className="relative rounded-2xl overflow-hidden transition-all duration-500"
          style={{
            minHeight: "420px",
            boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
          }}
        >
          <button
            onClick={() => setIsFullscreen(true)}
            className="absolute top-4 right-4 z-30 p-2.5 rounded-xl bg-black/40 hover:bg-black/70 text-white backdrop-blur-md transition-all flex items-center justify-center cursor-pointer border border-white/10 hover:border-white/30 hover:scale-105 active:scale-95"
            title="View Fullscreen"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
            </svg>
          </button>
          <img
            src={displayContent.backgroundImage}
            alt="Content Background"
            className="absolute inset-0 w-full h-full object-cover z-0 transition-all duration-700"
          />
          <div className="relative z-10 flex flex-col justify-end h-full p-8" style={{ minHeight: "420px" }}>
            {!isDefault && (
              <div className="mb-4 animate-fade-in">
                <span
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold"
                  style={{
                    background: "rgba(74, 222, 128, 0.2)",
                    color: "#4ADE80",
                    backdropFilter: "blur(8px)",
                    border: "1px solid rgba(74, 222, 128, 0.3)",
                  }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                  Live Content
                </span>
              </div>
            )}
            <h1
              className="text-3xl md:text-4xl font-extrabold mb-4 leading-tight transition-colors duration-500"
              style={{ color: displayContent.textColor }}
            >
              {displayContent.heading}
            </h1>
            <div
              className="text-base md:text-lg leading-relaxed transition-colors duration-500 prose prose-invert max-w-none overflow-y-auto pr-3 custom-scrollbar"
              style={{
                color: displayContent.textColor,
                opacity: 0.95,
                maxHeight: "220px",
                textShadow: "0 1px 8px rgba(0,0,0,0.4)",
              }}
              dangerouslySetInnerHTML={{ __html: displayContent.paragraph }}
            />
          </div>
        </div>
        {content && content.createdAt && (
          <div
            className="mt-4 flex items-center gap-2 text-xs animate-fade-in"
            style={{ color: "var(--color-text-muted)" }}
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Last updated: {
              (() => {
                const d = new Date(content.createdAt);
                const date = `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
                const time = d.toLocaleTimeString('en-US');
                return `${date}, ${time}`;
              })()
            }
          </div>
        )}
      </div>
      {isFullscreen && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/95 backdrop-blur-md animate-fade-in cursor-pointer p-4"
          onClick={() => setIsFullscreen(false)}
        >
          <button
            className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all z-50 cursor-pointer border border-white/20"
            onClick={(e) => { e.stopPropagation(); setIsFullscreen(false); }}
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <img
            src={displayContent.backgroundImage}
            alt="Fullscreen Content Background"
            className="max-w-full max-h-full object-contain rounded-lg shadow-2xl cursor-default"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}
