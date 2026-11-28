// Instagram (outline glyph) and X (official mark) icons, sized to the text around them.
export function SocialIcon({ name, size = "1.05em" }: { name: string; size?: string }) {
  const key = name.toLowerCase();
  if (key === "instagram") {
    return (
      <svg className="social-icon" viewBox="0 0 24 24" width={size} height={size} aria-hidden focusable="false">
        <rect x="2.75" y="2.75" width="18.5" height="18.5" rx="5.25" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="12" cy="12" r="4.25" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="17.4" cy="6.6" r="1.15" fill="currentColor" />
      </svg>
    );
  }
  if (key === "x") {
    return (
      <svg className="social-icon" viewBox="0 0 24 24" width={size} height={size} aria-hidden focusable="false">
        <path fill="currentColor" d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
      </svg>
    );
  }
  return null;
}
