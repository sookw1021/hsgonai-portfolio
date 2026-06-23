const BARS = [
  { color: "#FFFFFF", label: "W" },
  { color: "#FFFF00", label: "Y" },
  { color: "#00FFFF", label: "C" },
  { color: "#00FF00", label: "G" },
  { color: "#FF00FF", label: "M" },
  { color: "#FF0000", label: "R" },
  { color: "#0000FF", label: "B" },
];

export default function SmpteDivider() {
  return (
    <div
      className="w-full flex"
      style={{ height: "5px" }}
      role="separator"
      aria-hidden="true"
    >
      {BARS.map((bar) => (
        <div
          key={bar.label}
          className="flex-1"
          style={{ backgroundColor: bar.color, opacity: 0.55 }}
          title={bar.label}
        />
      ))}
    </div>
  );
}
