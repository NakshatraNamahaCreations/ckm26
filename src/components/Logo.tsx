type LogoProps = {
  className?: string;
  variant?: "dark" | "light";
  showWordmark?: boolean;
};

export function Logo({ className = "", variant = "dark", showWordmark = true }: LogoProps) {
  return (
    <div className={`inline-flex items-center ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/logo.png"
        alt="CKM Exports and Imports"
        className={`${showWordmark ? "h-30" : "h-18"} w-auto object-contain ${
          variant === "light" ? "brightness-0 invert" : ""
        }`}
      />
    </div>
  );
}
