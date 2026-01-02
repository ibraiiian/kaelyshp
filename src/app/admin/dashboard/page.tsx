"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { subscribeToProducts, subscribeToRatings, Product, StoreRating } from "@/lib/firebase";

export default function AdminDashboard() {
    const [products, setProducts] = useState<Product[]>([]);
    const [ratings, setRatings] = useState<StoreRating[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const unsubProducts = subscribeToProducts((data) => {
            setProducts(data);
            setIsLoading(false);
        });

        const unsubRatings = subscribeToRatings((data) => {
            setRatings(data);
        });

        return () => {
            unsubProducts();
            unsubRatings();
        };
    }, []);

    const stats = [
        {
            label: "Total Produk",
            value: products.length,
            icon: "📦",
            color: "bg-blue-500/20 text-blue-400",
        },
        {
            label: "Produk Skincare",
            value: products.filter((p) => p.category === "skincare").length,
            icon: "✨",
            color: "bg-purple-500/20 text-purple-400",
        },
        {
            label: "Produk Body Lotion",
            value: products.filter((p) => p.category === "bodylotion").length,
            icon: "🧴",
            color: "bg-pink-500/20 text-pink-400",
        },
        {
            label: "Total Ratings",
            value: ratings.length,
            icon: "⭐",
            color: "bg-yellow-500/20 text-yellow-400",
        },
    ];

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="animate-spin w-8 h-8 border-4 border-pink-500 border-t-transparent rounded-full"></div>
            </div>
        );
    }

    return (
        <div>
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-white">Dashboard</h1>
                <p className="text-gray-400">Selamat datang di Admin Panel Kaelyshp</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {stats.map((stat) => (
                    <div
                        key={stat.label}
                        className="bg-gray-800 rounded-xl p-6 border border-gray-700"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <span className={`text-3xl p-3 rounded-lg ${stat.color}`}>
                                {stat.icon}
                            </span>
                        </div>
                        <h3 className="text-3xl font-bold text-white mb-1">{stat.value}</h3>
                        <p className="text-gray-400 text-sm">{stat.label}</p>
                    </div>
                ))}
            </div>

            {/* Quick Actions */}
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 mb-8">
                <h2 className="text-lg font-semibold text-white mb-4">Aksi Cepat</h2>
                <div className="flex flex-wrap gap-4">
                    <Link
                        href="/admin/products/add"
                        className="flex items-center gap-2 px-4 py-2 bg-pink-600 hover:bg-pink-700 text-white rounded-lg transition-colors"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        Tambah Produk
                    </Link>
                    <Link
                        href="/admin/products"
                        className="flex items-center gap-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                        </svg>
                        Lihat Semua Produk
                    </Link>
                </div>
            </div>

            {/* Recent Products */}
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                <h2 className="text-lg font-semibold text-white mb-4">Produk Terbaru</h2>
                {products.length === 0 ? (
                    <p className="text-gray-400 text-center py-8">
                        Belum ada produk. <Link href="/admin/products/add" className="text-pink-400 hover:underline">Tambah produk pertama</Link>
                    </p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="text-left text-gray-400 text-sm border-b border-gray-700">
                                    <th className="pb-3">Produk</th>
                                    <th className="pb-3">Kategori</th>
                                    <th className="pb-3">Harga</th>
                                    <th className="pb-3">Rating</th>
                                </tr>
                            </thead>
                            <tbody>
                                {products.slice(0, 5).map((product) => (
                                    <tr key={product.id} className="border-b border-gray-700/50">
                                        <td className="py-3">
                                            <span className="text-white">{product.name.substring(0, 40)}...</span>
                                        </td>
                                        <td className="py-3">
                                            <span className={`px-2 py-1 rounded text-xs ${product.category === "skincare"
                                                    ? "bg-purple-500/20 text-purple-400"
                                                    : "bg-pink-500/20 text-pink-400"
                                                }`}>
                                                {product.category}
                                            </span>
                                        </td>
                                        <td className="py-3 text-gray-300">{product.price}</td>
                                        <td className="py-3 text-yellow-400">⭐ {product.rating}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}
