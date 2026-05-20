"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function ProductGallery({ images, alt }: { images: string[]; alt: string }) {
  const [active, setActive] = useState(images[0]);

  return (
    <div className="grid gap-4">
      <div className="relative aspect-square overflow-hidden rounded-[2.4rem] bg-transparent">
        <Image src={active} alt={alt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
      </div>
      <div className="grid grid-cols-4 gap-3">
        {images.map((image) => (
          <button
            key={image}
            type="button"
            onClick={() => setActive(image)}
            className={cn("glass relative aspect-square overflow-hidden rounded-2xl p-2", active === image && "ring-2 ring-primary")}
          >
            <div className="relative h-full overflow-hidden rounded-xl">
              <Image src={image} alt={alt} fill className="object-cover" sizes="160px" />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
