import Image from "next/image";
import Link from "next/link";

export default function Logo({
  light = false,
  compact = false,
}: {
  light?: boolean;
  compact?: boolean;
}) {
  if (compact) {
    return (
      <Link
        href="/"
        aria-label="Sewwandi Products"
        className="group flex items-center"
      >
        <Image
          src="/sewwandi-logo.png"
          alt="Sewwandi Products"
          width={1527}
          height={676}
          className="h-10 w-auto sm:h-12"
          priority
        />
      </Link>
    );
  }

  return (
    <Link href="/" className="group flex items-center">
      <span className="leading-none">
        <span
          className={`block font-serif text-[1.35rem] font-semibold tracking-[0.04em] ${
            light ? "text-parchment" : "text-ink"
          }`}
        >
          Sewwandi
        </span>
        {!compact ? (
          <span
            className={`mt-1 block text-[0.62rem] font-medium uppercase tracking-[0.28em] ${
              light ? "text-parchment/70" : "text-cinnamon"
            }`}
          >
            Products · Est. 2003
          </span>
        ) : null}
      </span>
    </Link>
  );
}
