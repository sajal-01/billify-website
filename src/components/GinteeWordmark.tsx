type GinteeWordmarkProps = {
  className: string;
  tone?: "light" | "dark";
  decorative?: boolean;
};

export function GinteeWordmark({
  className,
  tone = "light",
  decorative = false,
}: GinteeWordmarkProps) {
  return (
    <img
      src={`/logo/gintee-${tone}-nobg.png`}
      width={1847}
      height={923}
      alt={decorative ? "" : "Gintee"}
      className={`block h-auto shrink-0 ${className}`}
    />
  );
}
