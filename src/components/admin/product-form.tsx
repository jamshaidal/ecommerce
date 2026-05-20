"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { CATEGORIES } from "@/lib/constants";
import { ProductRecord } from "@/types";

type ProductFormProps = {
  product?: ProductRecord;
};

export function ProductForm({ product }: ProductFormProps) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [uploadedImages, setUploadedImages] = useState<string[]>(product?.images ?? []);

  async function handleFiles(files: FileList | null) {
    if (!files?.length) {
      return;
    }

    const nextImages = await Promise.all(
      Array.from(files).map(
        (file) =>
          new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(String(reader.result));
            reader.onerror = () => reject(new Error(`Could not read ${file.name}`));
            reader.readAsDataURL(file);
          }),
      ),
    );

    setUploadedImages((current) => [...current, ...nextImages].slice(0, 6));
  }

  async function submit(formData: FormData) {
    setLoading(true);
    setError("");

    const urlImages = String(formData.get("imageUrls") || "")
      .split("\n")
      .map((value) => value.trim())
      .filter(Boolean);

    const payload = {
      name: formData.get("name"),
      price: Number(formData.get("price")),
      description: formData.get("description"),
      category: formData.get("category"),
      brand: formData.get("brand"),
      stock: Number(formData.get("stock")),
      rating: Number(formData.get("rating")),
      featured: formData.get("featured") === "on",
      specs: String(formData.get("specs") || "")
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean),
      images: [...uploadedImages, ...urlImages].slice(0, 6),
    };

    const response = await fetch(product ? `/api/products/${product._id}` : "/api/products", {
      method: product ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok) {
      setError(data.error || "Could not save product");
      setLoading(false);
      return;
    }

    router.push("/admin");
    router.refresh();
  }

  return (
    <form action={submit} className="glass rounded-[2rem] p-6">
      <div className="grid gap-4 md:grid-cols-2">
        <input className="input" name="name" placeholder="Product name" defaultValue={product?.name} required />
        <input className="input" name="brand" placeholder="Brand" defaultValue={product?.brand} required />
        <input className="input" name="price" type="number" min="1" placeholder="Price" defaultValue={product?.price} required />
        <input className="input" name="stock" type="number" min="0" placeholder="Stock" defaultValue={product?.stock} required />
        <input
          className="input"
          name="rating"
          type="number"
          step="0.1"
          min="1"
          max="5"
          placeholder="Rating"
          defaultValue={product?.rating ?? 4.5}
          required
        />
        <select className="input" name="category" defaultValue={product?.category ?? CATEGORIES[0]} required>
          {CATEGORIES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <textarea
        className="input mt-4 min-h-32"
        name="description"
        placeholder="Description"
        defaultValue={product?.description}
        required
      />

      <textarea
        className="input mt-4 min-h-28"
        name="specs"
        placeholder={"Add one spec per line\nPremium finish\nFast delivery"}
        defaultValue={product?.specs.join("\n")}
      />

      <textarea
        className="input mt-4 min-h-28"
        name="imageUrls"
        placeholder={"Optional external image URLs, one per line\nhttps://images.unsplash.com/..."}
      />

      <div className="mt-4 rounded-[1.5rem] border border-dashed border-black/10 p-4">
        <label className="text-sm font-medium">Upload product images</label>
        <input className="mt-3 block w-full text-sm" type="file" accept="image/*" multiple onChange={(event) => void handleFiles(event.target.files)} />
        <p className="mt-2 text-xs text-muted">Uploaded files are stored as image data in MongoDB for a self-contained demo deployment.</p>
      </div>

      <label className="mt-4 flex items-center gap-3 text-sm">
        <input type="checkbox" name="featured" defaultChecked={product?.featured} />
        Feature this product on the home page
      </label>

      {uploadedImages.length ? (
        <div className="mt-4 grid grid-cols-3 gap-3">
          {uploadedImages.map((image, index) => (
            <div key={`${image.slice(0, 20)}-${index}`} className="overflow-hidden rounded-2xl border border-black/10 bg-white p-2">
              <div className="relative h-24 w-full overflow-hidden rounded-xl">
                <Image src={image} alt="Uploaded preview" fill className="object-cover" sizes="160px" unoptimized />
              </div>
            </div>
          ))}
        </div>
      ) : null}

      {error ? <p className="mt-4 text-sm text-red-600">{error}</p> : null}
      <button type="submit" disabled={loading} className="btn-primary mt-6">
        {loading ? "Saving..." : product ? "Update product" : "Create product"}
      </button>
    </form>
  );
}
