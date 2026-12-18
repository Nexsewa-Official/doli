import logo from "../../assets/doli.png";
import { brand } from "../../config/brand";

interface BrandMarkProps {
  compact?: boolean;
}

export default function BrandMark({ compact = false }: BrandMarkProps) {
  return (
    <a
      aria-label={`${brand.name} home`}
      className="inline-flex items-center gap-2.5"
      href="#home"
    >
      <img
        alt=""
        className={`block object-contain ${
          compact ? "h-[45px] w-[97px]" : "h-[40px] w-[90px]"
        }`}
        height={compact ? 40 : 55}
        src={brand.logoImageUrl || logo}
        width={compact ? 97 : 118}
      />
    </a>
  );
}
