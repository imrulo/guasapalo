import Image from "next/image";
import { captions, type Artwork } from "@/lib/art";
export function Art({
  name,
  eager = false,
}: {
  name: Artwork;
  eager?: boolean;
}) {
  return (
    <Image
      src={"/arte/" + name + ".webp"}
      alt={captions[name]}
      width={1200}
      height={675}
      sizes="(max-width: 800px) 92vw, (max-width: 1400px) 60vw, 840px"
      preload={eager}
      className="w-full h-auto"
    />
  );
}
