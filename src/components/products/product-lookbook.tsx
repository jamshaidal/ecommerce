import Image from "next/image";

export function ProductLookbook({ images, name }: { images: string[]; name: string }) {
  return (
    <div className="overflow-hidden rounded-[2rem] bg-[radial-gradient(circle_at_top,#fff8f0_0%,#f2e5d8_60%,#eadacc_100%)] p-6">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-muted">Product views</p>
          <h3 className="mt-1 text-lg font-semibold">Borderless image presentation</h3>
        </div>
        <span className="rounded-full border border-black px-3 py-1 text-xs font-medium">3 image set</span>
      </div>
      <div className="grid gap-4 md:grid-cols-[1.2fr_0.8fr]">
        <div className="relative min-h-[360px] overflow-hidden rounded-[2.4rem] bg-transparent">
          <Image src={images[0]} alt={name} fill className="object-cover" sizes="(max-width: 768px) 100vw, 60vw" />
        </div>
        <div className="grid gap-4">
          {images.slice(1, 3).map((image, index) => (
            <div key={`${image}-${index}`} className="relative min-h-[172px] overflow-hidden rounded-[2rem] bg-transparent">
              <Image src={image} alt={`${name} view ${index + 2}`} fill className="object-cover" sizes="(max-width: 768px) 100vw, 30vw" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
