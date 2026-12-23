"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

// Boro photo ar niche chhoto thumbnail. Thumbnail e click korle boro photo bodlay
export default function VehicleGallery({ images, title }) {
  // Kon photo ta boro kore dekhacchi (index)
  const [selectedIndex, setSelectedIndex] = useState(0);

  const hasManyImages = images.length > 1;

  return (
    <div className="space-y-3">
      <div className="relative aspect-4/3 overflow-hidden rounded-xl border bg-muted">
        <Image
          src={images[selectedIndex]}
          alt={`${title}, photo ${selectedIndex + 1} of ${images.length}`}
          fill
          priority
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      </div>

      {hasManyImages && (
        <ul className="grid grid-cols-4 gap-2">
          {images.map((image, index) => (
            <li key={image}>
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`Show photo ${index + 1}`}
                aria-pressed={index === selectedIndex}
                className={cn(
                  "relative block aspect-4/3 w-full overflow-hidden rounded-lg border outline-none focus-visible:ring-2 focus-visible:ring-primary",
                  index === selectedIndex ? "ring-2 ring-primary" : "opacity-80 hover:opacity-100"
                )}
              >
                <Image src={image} alt="" fill sizes="25vw" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
