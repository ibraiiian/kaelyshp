"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { addProduct, ProductInput } from "@/lib/firebase";

export default function AddProductPage() {
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState("");

    const [formData, setFormData] = useState<ProductInput>({
        category: "bodylotion",
        name: "",
        price: "",
        imageUrl: "",
        shopeeUrl: "",
        description: "",
        specs: "",
        rating: 4.8,
        reviewCount: 0,
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setIsSubmitting(true);

        try {
            // Validation
            if (!formData.name.trim()) throw new Error("Nama produk harus diisi");
            if (!formData.price.trim()) throw new Error("Harga harus diisi");
            if (!formData.imageUrl.trim()) throw new Error("URL gambar harus diisi");
            if (!formData.shopeeUrl.trim()) throw new Error("URL Shopee harus diisi");

            await addProduct(formData);
            router.push("/admin/products");
        } catch (err) {
            setError(err instanceof Error ? err.message : "Gagal menambahkan produk");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="max-w-3xl">
            {/* Header */}
            <div className="mb-8">
                <Link
                    href="/admin/products"
                    className="text-gray-400 hover:text-white text-sm mb-2 inline-block"
                >
                    ← Kembali ke Produk
                </Link>
                <h1 className="text-2xl font-bold text-white">Tambah Produk Baru</h1>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 space-y-6">
                    {/* Category */}
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                            Kategori
                        </label>
                        <select
                            value={formData.category}
                            onChange={(e) =>
                                setFormData({ ...formData, category: e.target.value as "skincare" | "bodylotion" })
                            }
                            className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none"
                        >
                            <option value="bodylotion">Body Lotion</option>
                            <option value="skincare">Skincare</option>
                        </select>
                    </div>

                    {/* Name */}
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                            Nama Produk *
                        </label>
                        <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none"
                            placeholder="Nama lengkap produk..."
                        />
                    </div>

                    {/* Price */}
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                            Harga *
                        </label>
                        <input
                            type="text"
                            value={formData.price}
                            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                            className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none"
                            placeholder="Rp 50.000"
                        />
                    </div>

                    {/* Image URL */}
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                            URL Gambar *
                        </label>
                        <input
                            type="text"
                            value={formData.imageUrl}
                            onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                            className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none"
                            placeholder="https://example.com/image.jpg atau /images/product.webp"
                        />
                        <p className="text-xs text-gray-500 mt-1">
                            Gunakan URL gambar publik atau path lokal seperti /images/product.webp
                        </p>
                    </div>

                    {/* Shopee URL */}
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                            URL Shopee *
                        </label>
                        <input
                            type="url"
                            value={formData.shopeeUrl}
                            onChange={(e) => setFormData({ ...formData, shopeeUrl: e.target.value })}
                            className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none"
                            placeholder="https://s.shopee.co.id/..."
                        />
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                            Deskripsi
                        </label>
                        <textarea
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            rows={4}
                            className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none resize-none"
                            placeholder="Deskripsi lengkap produk..."
                        />
                    </div>

                    {/* Specs */}
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                            Spesifikasi
                        </label>
                        <textarea
                            value={formData.specs}
                            onChange={(e) => setFormData({ ...formData, specs: e.target.value })}
                            rows={3}
                            className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none resize-none"
                            placeholder="Brand: ABC\nVolume: 100ml\nBPOM: NA..."
                        />
                    </div>

                    {/* Rating & Review Count */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                                Rating (1-5)
                            </label>
                            <input
                                type="number"
                                min="1"
                                max="5"
                                step="0.1"
                                value={formData.rating}
                                onChange={(e) => setFormData({ ...formData, rating: parseFloat(e.target.value) })}
                                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                                Jumlah Review
                            </label>
                            <input
                                type="number"
                                min="0"
                                value={formData.reviewCount}
                                onChange={(e) => setFormData({ ...formData, reviewCount: parseInt(e.target.value) })}
                                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none"
                            />
                        </div>
                    </div>
                </div>

                {/* Error */}
                {error && (
                    <div className="p-4 bg-red-500/20 border border-red-500/50 rounded-lg text-red-400">
                        {error}
                    </div>
                )}

                {/* Submit */}
                <div className="flex gap-4">
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="flex-1 bg-pink-600 hover:bg-pink-700 text-white py-3 rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isSubmitting ? "Menyimpan..." : "Simpan Produk"}
                    </button>
                    <Link
                        href="/admin/products"
                        className="px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors"
                    >
                        Batal
                    </Link>
                </div>
            </form>
        </div>
    );
}
