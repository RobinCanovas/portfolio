/**
 * Brand mark: a tiny perceptron in paper on a night-blue tile, three inputs and one output in vermilion,
 * the same little network the opening intro computes. Same drawing as public/favicon.svg.
 */
export function Logo({ className = 'size-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect x="0" y="0" width="32" height="32" rx="7" fill="#15233b" />
      <path d="M10 10 L22 16 M10 16 L22 16 M10 22 L22 16" stroke="#f3eee3" strokeOpacity=".75" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="10" cy="10" r="2" fill="#f3eee3" />
      <circle cx="10" cy="16" r="2" fill="#f3eee3" />
      <circle cx="10" cy="22" r="2" fill="#f3eee3" />
      <circle cx="22" cy="16" r="3" fill="#e0714f" />
    </svg>
  );
}
