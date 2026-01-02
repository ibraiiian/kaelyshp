"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { getProducts, updateProduct, Product, ProductInput } from "@/lib/firebase";

export default function EditProductPage() {
    const router = useRouter();
    const params = useParams();
    const productId = params.id as string;

    const [isLoading, setIsLoading] = useState(true);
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

    useEffect(() => {
        async function loadProduct() {
            try {
                const products = await getProducts();
                const product = products.find((p) => p.id === productId);
                if (product) {
                    setFormData({
                        category: product.category,
                        name: product.name,
                        price: product.price,
                        imageUrl: product.imageUrl,
                        shopeeUrl: product.shopeeUrl,
                        description: product.description,
                        specs: product.specs,
                        rating: product.rating,
                        reviewCount: product.reviewCount,
                    });
                } else {
                    setError("Produk tidak ditemukan");
                }
            } catch (err) {
                setError("Gagal memuat produk");
            } finally {
                setIsLoading(false);
            }
        }
        loadProduct();
    }, [productId]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setIsSubmitting(true);

        try {
            if (!formData.name.trim()) throw new Error("Nama produk harus diisi");
            if (!formData.price.trim()) throw new Error("Harga harus diisi");

            await updateProduct(productId, formData);
            router.push("/admin/products");
        } catch (err) {
            setError(err instanceof Error ? err.message : "Gagal mengupdate produk");
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="animate-spin w-8 h-8 border-4 border-pink-500 border-t-transparent rounded-full"></div>
            </div>
        );
    }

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
                <h1 className="text-2xl font-bold text-white">Edit Produk</h1>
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
                        />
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
                        {isSubmitting ? "Menyimpan..." : "Update Produk"}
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
