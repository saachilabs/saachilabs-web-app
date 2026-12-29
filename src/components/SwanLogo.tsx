type Props = { className?: string; title?: string };

export default function SwanLogo({ className, title = "Saachi Labs swan" }: Props) {
  return (
    <svg viewBox="20 24 94 78" className={className} role="img" aria-label={title || undefined} aria-hidden={title ? undefined : true}>
      <polygon points="34,82 72,98 50,97" fill="currentColor" />
      <polygon points="34,82 110,66 72,98" fill="#1E6FD9" />
      <polygon points="56,72 96,42 110,66" fill="#5BC0EB" />
      <polygon points="56,72 110,66 34,82" fill="#3B95EC" />
      <polygon points="36,82 44,44 54,42 54,74" fill="currentColor" />
      <polygon points="44,44 38,30 50,28 54,42" fill="currentColor" fillOpacity="0.85" />
      <polygon points="38,30 24,37 40,37" fill="#F4A259" />
    </svg>
  );
}
