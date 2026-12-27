type Props = { className?: string; title?: string };

export default function SwanLogo({ className, title = "Saachi Labs swan" }: Props) {
  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label={title}>
      <path
        d="M18 41c0 7.5 9.5 11.5 22 10.5 9.5-.8 16.5-6 19.5-15-5.5 3-12 3.2-17.5 1.2-5.5-2-11-1.6-15.5.6-3 1.4-6 1.8-8.5 2.7z"
        fill="currentColor"
      />
      <path
        d="M27 39c5.5-8 5.5-15.5 1-20.5-2.6-2.9-6-3.6-8.3-2.2"
        fill="none"
        stroke="currentColor"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <circle cx="20.5" cy="16.2" r="3.4" fill="currentColor" />
      <path d="M17.6 14.8 11 17.6l6.8 1.1z" fill="#F4A259" />
      <path
        d="M33 43.5c5-3 12-3.6 19-1.6"
        fill="none"
        stroke="white"
        strokeOpacity=".55"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
