import Image from "next/image";

type SiteLogoProps = {
  className?: string;
  title?: string;
};

export function SiteLogo({
  className,
  title = "ADOL GROUP SERVICES PARTNERS logo",
}: SiteLogoProps) {
  return (
    <Image
      src="/ADOL_FOSTER_HOME_logo.png"
      alt={title}
      width={1536}
      height={1024}
      className={className}
      priority
    />
  );
}
