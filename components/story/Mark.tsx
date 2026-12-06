// The Tessra mark (T-slot badge), static, for the header.
export function Mark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <mask id="tsr-head">
          <rect width="64" height="64" fill="#fff" />
          <path d="M10 44H28.5V30H20.5V23H43.5V30H35.5V44H54" fill="none" stroke="#000" strokeWidth="3" />
          <rect x="27" y="9" width="10" height="3.2" rx="1.6" fill="#000" />
        </mask>
      </defs>
      <rect x="15" y="4" width="34" height="56" rx="6" fill="currentColor" mask="url(#tsr-head)" />
    </svg>
  );
}
