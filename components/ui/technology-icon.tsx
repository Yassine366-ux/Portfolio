import Image from "next/image";
import { brands, canonicalName, concepts } from "@/lib/technologies";

export function TechnologyIcon({
  name,
  size = 36,
}: {
  name: string;
  size?: number;
}) {
  const label = canonicalName(name);
  const logo = brands[label];
  const Icon = concepts[label];
  return (
    <span
      title={label}
      aria-hidden="true"
      className="tech-mark"
      style={{ width: size, height: size }}
    >
      {logo ? (
        <Image
          unoptimized
          alt=""
          width={size}
          height={size}
          src={"/tech/" + logo[0]}
        />
      ) : (
        <Icon size={size * 0.84} strokeWidth={1.6} />
      )}
    </span>
  );
}
