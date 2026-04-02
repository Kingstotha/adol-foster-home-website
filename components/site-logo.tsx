import Image from "next/image";

type SiteLogoProps = {
  className?: string;
  width?: number;
  height?: number;
};

export function SiteLogo({
  className,
  width = 52,
  height = 52,
}: SiteLogoProps) {
  return (
    <Image
      src="/logo.png"
      alt="ADOL Foster Home logo — a hand cradling a house with a heart"
      width={width}
      height={height}
      className={className}
      priority
    />
  );
}
