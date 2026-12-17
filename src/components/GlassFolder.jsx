import React, { useRef } from "react";
import { MoreHorizontal } from "lucide-react";

const GlassFolder = ({
  label,
  meta,
  files = [],
  onSelect,
}) => {
  const rootRef = useRef(null);

  const handlePointerMove = (e) => {
    const el = rootRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const py = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    el.style.setProperty("--gf-px", px.toFixed(3));
    el.style.setProperty("--gf-py", py.toFixed(3));
  };

  const handlePointerLeave = () => {
    const el = rootRef.current;
    if (!el) return;
    el.style.setProperty("--gf-px", "0");
    el.style.setProperty("--gf-py", "0");
  };

  const visibleFiles = files.slice(0, 4);

  return (
    <div
      ref={rootRef}
      role="button"
      tabIndex={0}
      onClick={onSelect}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect?.();
        }
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="gf-root group cursor-pointer focus:outline-none"
      aria-label={`Open ${label}`}
    >
      <div className="gf-tilt">
        {/* Soft ambient shadow */}
        <div className="gf-shadow" />

        {/* Back metallic obsidian folder plate + tab */}
        <div className="gf-tab" />
        <div className="gf-back">
          <div className="gf-back-sheen" />
        </div>

        {/* Peeking photo/preview cards inside folder */}
        <div className="gf-files">
          {visibleFiles.map((file, idx) => (
            <div
              key={idx}
              className={`gf-photo-sheet gf-photo-sheet-${idx}`}
            >
              {file.image ? (
                <img
                  src={file.image}
                  alt={file.title || label}
                  loading="lazy"
                  className={`w-full h-full ${
                    file.contain ? "object-contain p-4 bg-white" : "object-cover"
                  }`}
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-slate-800 via-slate-900 to-blue-950 p-3.5 flex flex-col justify-between text-left">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-blue-300">
                    {file.badge || label}
                  </span>
                  <div>
                    <p className="text-xs font-bold text-white leading-snug line-clamp-2">
                      {file.title}
                    </p>
                    <p className="text-[10px] text-slate-400 mt-1 truncate">
                      {file.meta}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Front frosted dark glass cover */}
        <div className="gf-front">
          <div className="flex items-start justify-between">
            <div className="w-8 h-1 rounded-full bg-white/25" />
            <span className="w-7 h-7 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-white/75 group-hover:bg-[#2c67ed] group-hover:border-[#2c67ed] group-hover:text-white transition-colors">
              <MoreHorizontal className="w-4 h-4" />
            </span>
          </div>

          <div className="flex items-end justify-between gap-2 text-left">
            <div>
              <h3 className="font-display text-xl font-bold text-white tracking-tight leading-none">
                {label}
              </h3>
              <p className="text-xs text-zinc-400 mt-1.5">
                {meta} items
              </p>
            </div>
            <span className="text-[11px] font-semibold text-blue-300 opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300">
              Explore →
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GlassFolder;
