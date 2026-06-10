export function ContourPattern({ className }: { className?: string }) {
  const lines = Array.from({ length: 8 }, (_, i) => i * 60 - 40);

  return (
    <svg
      className={className}
      viewBox="0 0 400 400"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="1">
        {lines.map((y) => (
          <path
            key={y}
            d={`M-40 ${y} C 40 ${y - 30}, 120 ${y + 30}, 200 ${y} S 360 ${y - 30}, 440 ${y}`}
          />
        ))}
      </g>
    </svg>
  );
}
