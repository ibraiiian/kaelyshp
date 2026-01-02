"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { subscribeToProducts, Product as FirebaseProduct } from "@/lib/firebase";

// Static product data (fallback/existing products)
const masterProductList = [
    {
        id: 1,
        name: "Glutanya Whitening Body Lotion",
        category: "bodylotion",
        price: "Rp 75.000",
        rating: 4.9,
        reviewCount: 15234,
        imageUrl: "/image/glutanya.webp",
        shopeeUrl: "https://s.shopee.co.id/5VNa85hUGp",
        description: "Body lotion dengan kandungan Glutathione untuk mencerahkan kulit secara alami.",
        specs: ["Isi: 300ml", "BPOM: NA18191200XXX", "Varian: Whitening"],
        review: [
            { name: "Dinda", rating: 5, text: "Wanginya enak banget, awet seharian!" },
            { name: "Rika", rating: 5, text: "Kulit jadi lembut dan cerah, recommended!" },
        ],
    },
    {
        id: 2,
        name: "Nivea Body Lotion UV Protection",
        category: "bodylotion",
        price: "Rp 45.000",
        rating: 4.8,
        reviewCount: 8921,
        imageUrl: "/image/nivea.webp",
        shopeeUrl: "https://s.shopee.co.id/5VNa85hUGp",
        description: "Body lotion dengan perlindungan UV untuk kulit sehat setiap hari.",
        specs: ["Isi: 200ml", "BPOM: NA18201234XXX", "Feature: UV Protection"],
        review: [
            { name: "Sarah", rating: 5, text: "Teksturnya ringan, cepat menyerap!" },
            { name: "Maya", rating: 4, text: "Bagus untuk daily use." },
        ],
    },
    {
        id: 3,
        name: "Purbasari Body Lotion Whitening",
        category: "bodylotion",
        price: "Rp 35.000",
        rating: 4.9,
        reviewCount: 12453,
        imageUrl: "/image/purbasari.webp",
        shopeeUrl: "https://s.shopee.co.id/5VNa85hUGp",
        description: "Body lotion lokal berkualitas untuk kulit cerah dan sehat.",
        specs: ["Isi: 200ml", "BPOM: NA18191567XXX", "Varian: Whitening"],
        review: [
            { name: "Ayu", rating: 5, text: "Produk lokal terbaik, hasilnya bagus!" },
            { name: "Nisa", rating: 5, text: "Harga terjangkau, kualitas oke!" },
        ],
    },
    {
        id: 4,
        name: "Lavojoy Brightening Serum",
        category: "skincare",
        price: "Rp 89.000",
        rating: 4.7,
        reviewCount: 7654,
        imageUrl: "/image/lavojoy.webp",
        shopeeUrl: "https://s.shopee.co.id/5VNa85hUGp",
        description: "Serum pencerah dengan formula ringan untuk kulit glowing.",
        specs: ["Isi: 30ml", "BPOM: NA18180987XXX", "Key: Niacinamide"],
        review: [
            { name: "Lina", rating: 5, text: "Kulit jadi cerah dalam 2 minggu!" },
            { name: "Dewi", rating: 4, text: "Bagus untuk harga segini." },
        ],
    },
    {
        id: 5,
        name: "Grace Skincare Set",
        category: "skincare",
        price: "Rp 159.000",
        rating: 4.8,
        reviewCount: 9876,
        imageUrl: "/image/grace.webp",
        shopeeUrl: "https://s.shopee.co.id/5VNa85hUGp",
        description: "Paket skincare lengkap untuk perawatan wajah harian.",
        specs: ["Isi: 4 items", "BPOM: NA18171234XXX", "Type: Complete Set"],
        review: [
            { name: "Tari", rating: 5, text: "Produk andalan, selalu repurchase!" },
            { name: "Sinta", rating: 5, text: "Hasilnya terlihat dalam 1 minggu." },
        ],
    },
    {
        id: 6,
        name: "Hiza Body Care Premium",
        category: "bodylotion",
        price: "Rp 125.000",
        rating: 4.9,
        reviewCount: 18234,
        imageUrl: "/image/hiza.webp",
        shopeeUrl: "https://s.shopee.co.id/5VNa85hUGp",
        description: "Body care premium dengan kandungan alami untuk kulit lembut.",
        specs: ["Isi: 250ml", "BPOM: NA18211234XXX", "Type: Premium"],
        review: [
            { name: "Fira", rating: 5, text: "Kulit jadi super lembut!" },
            { name: "Gita", rating: 5, text: "Worth the price, wajib coba!" },
        ],
    },
    {
        id: 7,
        name: "Jumuna Herbal Body Lotion",
        category: "bodylotion",
        price: "Rp 55.000",
        rating: 4.6,
        reviewCount: 5432,
        imageUrl: "/image/jumuna.webp",
        shopeeUrl: "https://s.shopee.co.id/5VNa85hUGp",
        description: "Body lotion herbal dengan bahan-bahan alami Indonesia.",
        specs: ["Isi: 200ml", "BPOM: NA18161234XXX", "Type: Herbal"],
        review: [
            { name: "Rani", rating: 4, text: "Wanginya natural, suka banget." },
            { name: "Linda", rating: 5, text: "Cocok untuk kulit sensitif." },
        ],
    },
    {
        id: 8,
        name: "Moik Moisturizing Cream",
        category: "skincare",
        price: "Rp 99.000",
        rating: 4.8,
        reviewCount: 11234,
        imageUrl: "/image/moik.webp",
        shopeeUrl: "https://s.shopee.co.id/5VNa85hUGp",
        description: "Moisturizing cream untuk kulit lembab dan sehat sepanjang hari.",
        specs: ["Isi: 50ml", "BPOM: NA18201567XXX", "Type: Moisturizer"],
        review: [
            { name: "Bella", rating: 5, text: "Kulit jadi lembab seharian!" },
            { name: "Citra", rating: 4, text: "Teksturnya enak, tidak lengket." },
        ],
    },
];

interface Product {
    id: number | string;
    name: string;
    category: string;
    price: string;
    rating: number;
    reviewCount: number;
    imageUrl: string;
    shopeeUrl: string;
    description: string;
    specs: string[] | string;
    review: { name: string; rating: number; text: string }[];
}

// Star rating component
const StarRating = ({ rating }: { rating: number }) => {
    return (
        <div className="flex text-yellow-400 text-xs">
            {[1, 2, 3, 4, 5].map((star) => (
                <svg
                    key={star}
                    className={`w-3 h-3 ${star <= Math.round(rating) ? "fill-current" : "fill-gray-200"}`}
                    viewBox="0 0 20 20"
                >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
            ))}
        </div>
    );
};

// Product Modal Component
const ProductModal = ({
    product,
    isOpen,
    onClose,
}: {
    product: Product | null;
    isOpen: boolean;
    onClose: () => void;
}) => {
    if (!isOpen || !product) return null;

    const getCategoryLabel = (category: string) => {
        if (category === "bodylotion") return "Body Care";
        return category.charAt(0).toUpperCase() + category.slice(1);
    };

    // Handle specs as array or string
    const specsArray = Array.isArray(product.specs)
        ? product.specs
        : product.specs?.split('\n').filter(Boolean) || [];

    return (
        <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60] flex items-center justify-center p-4 transition-opacity duration-300"
            onClick={onClose}
        >
            <div
                className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto relative transform transition-transform duration-300"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 bg-gray-100 hover:bg-gray-200 text-gray-600 w-10 h-10 rounded-full flex items-center justify-center z-10 transition-colors"
                    aria-label="Close Product Details Modal"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                <div className="flex flex-col md:flex-row h-full">
                    {/* Product Image */}
                    <div className="w-full md:w-5/12 bg-gray-50 flex items-center justify-center p-6 md:p-8">
                        <div className="relative w-full h-64 md:h-80">
                            <Image
                                src={product.imageUrl}
                                alt={`Detail Produk ${product.name}`}
                                fill
                                className="object-contain rounded-lg shadow-md"
                                onError={(e) => {
                                    const target = e.target as HTMLImageElement;
                                    target.src = `https://placehold.co/400x400/FCE7F3/DB2777?text=${encodeURIComponent(product.name.slice(0, 20))}`;
                                }}
                            />
                        </div>
                    </div>

                    {/* Product Details */}
                    <div className="w-full md:w-7/12 p-6 md:p-8 overflow-y-auto">
                        <span className="text-xs font-bold text-pink-600 bg-pink-100 px-2 py-1 rounded uppercase tracking-wide mb-2 inline-block">
                            {getCategoryLabel(product.category)}
                        </span>
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2 leading-tight">
                            {product.name}
                        </h2>

                        <div className="flex flex-wrap items-center justify-between mb-6 border-b border-gray-100 pb-4">
                            <div className="flex items-center space-x-2">
                                <StarRating rating={product.rating} />
                                <span className="text-sm text-gray-500 font-medium">
                                    {product.rating} ({product.reviewCount.toLocaleString("id-ID")} ulasan)
                                </span>
                            </div>
                            <p className="text-3xl font-extrabold text-pink-600">{product.price}</p>
                        </div>

                        <div className="mb-6">
                            <h4 className="font-bold text-gray-900 mb-2 flex items-center">
                                <svg className="w-4 h-4 mr-2 text-pink-500" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                                </svg>
                                Deskripsi
                            </h4>
                            <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-line bg-gray-50 p-4 rounded-lg border border-gray-100">
                                {product.description}
                            </p>
                        </div>

                        {specsArray.length > 0 && (
                            <div className="mb-8">
                                <h4 className="font-bold text-gray-900 mb-2 flex items-center">
                                    <svg className="w-4 h-4 mr-2 text-pink-500" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                                    </svg>
                                    Spesifikasi
                                </h4>
                                <ul className="text-gray-600 text-sm space-y-1 pl-2">
                                    {specsArray.map((spec, index) => (
                                        <li key={index} className="relative pl-4 before:content-['•'] before:absolute before:left-0 before:text-pink-600 before:font-bold">
                                            {spec}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {product.review && product.review.length > 0 && (
                            <div className="mb-8">
                                <h4 className="font-bold text-gray-900 mb-4 flex items-center justify-between">
                                    <span className="flex items-center">
                                        <svg className="w-4 h-4 mr-2 text-pink-500" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
                                        </svg>
                                        Ulasan Pilihan
                                    </span>
                                    <span className="text-xs font-normal text-gray-500 bg-gray-100 px-2 py-1 rounded">
                                        Terverifikasi ✔️
                                    </span>
                                </h4>
                                <div className="space-y-3">
                                    {product.review.map((rev, index) => (
                                        <div key={index} className="bg-white rounded-lg p-3 border border-gray-100 shadow-sm hover:border-pink-200 transition-colors">
                                            <div className="flex items-center justify-between mb-2">
                                                <span className="font-semibold text-gray-800 text-sm">{rev.name}</span>
                                                <StarRating rating={rev.rating} />
                                            </div>
                                            <p className="text-gray-600 text-sm">{rev.text}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div className="sticky bottom-0 bg-white pt-4 pb-2 border-t border-gray-100 md:static md:border-0 md:pt-0">
                            <a
                                href={product.shopeeUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full bg-pink-600 text-white py-4 px-6 rounded-xl font-bold text-center transition-all hover:bg-pink-700 hover:shadow-lg hover:shadow-pink-200 flex items-center justify-center group"
                            >
                                <svg className="w-5 h-5 mr-2 group-hover:animate-bounce" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 2a4 4 0 00-4 4v1H5a1 1 0 00-.994.89l-1 9A1 1 0 004 18h12a1 1 0 00.994-1.11l-1-9A1 1 0 0015 7h-1V6a4 4 0 00-4-4zm2 5V6a2 2 0 10-4 0v1h4zm-6 3a1 1 0 112 0 1 1 0 01-2 0zm7-1a1 1 0 100 2 1 1 0 000-2z" clipRule="evenodd" />
                                </svg>
                                Beli Aman di Shopee ✔️
                            </a>
                            <p className="text-xs text-center text-gray-400 mt-2">
                                Dijamin 100% Original & Transaksi Aman
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Product Card Component
const ProductCard = ({
    product,
    onClick,
}: {
    product: Product;
    onClick: () => void;
}) => {
    const getCategoryLabel = (category: string) => {
        if (category === "bodylotion") return "Body Care";
        return category.charAt(0).toUpperCase() + category.slice(1);
    };

    return (
        <div
            onClick={onClick}
            className="group product-card bg-white border border-pink-100 rounded-2xl shadow-sm cursor-pointer overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-pink-100 hover:border-pink-300"
        >
            {/* Image Container */}
            <div className="relative aspect-square overflow-hidden bg-gray-50">
                <Image
                    src={product.imageUrl}
                    alt={`Foto produk ${product.name}`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = `https://placehold.co/300x300/FCE7F3/DB2777?text=${encodeURIComponent(product.name.slice(0, 15))}`;
                    }}
                />
                <span className="absolute top-2 left-2 text-[10px] font-bold text-pink-600 bg-pink-100 px-2 py-0.5 rounded uppercase tracking-wide">
                    {getCategoryLabel(product.category)}
                </span>
            </div>

            {/* Product Info */}
            <div className="p-3 md:p-4 flex flex-col flex-grow">
                <h3 className="text-sm md:text-base font-bold text-gray-800 mt-1 line-clamp-2 leading-snug" title={product.name}>
                    {product.name}
                </h3>
                <div className="flex items-center mt-2">
                    <StarRating rating={product.rating} />
                    <span className="text-xs text-gray-400 ml-1">
                        ({product.reviewCount.toLocaleString("id-ID")})
                    </span>
                </div>
                <div className="mt-auto pt-3">
                    <p className="text-lg font-extrabold text-pink-600">{product.price}</p>
                </div>
            </div>
        </div>
    );
};

export default function ProductSection() {
    const [activeCategory, setActiveCategory] = useState("all");
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [firebaseProducts, setFirebaseProducts] = useState<Product[]>([]);

    // Subscribe to Firebase products
    useEffect(() => {
        const unsub = subscribeToProducts((products) => {
            // Convert Firebase products to local format
            const converted: Product[] = products.map((p) => ({
                id: p.id,
                name: p.name,
                category: p.category,
                price: p.price,
                rating: p.rating,
                reviewCount: p.reviewCount,
                imageUrl: p.imageUrl,
                shopeeUrl: p.shopeeUrl,
                description: p.description,
                specs: p.specs,
                review: [], // Firebase products don't have reviews yet
            }));
            setFirebaseProducts(converted);
        });
        return () => unsub();
    }, []);

    // Combine static and Firebase products (Firebase first)
    const allProducts = [...firebaseProducts, ...masterProductList];

    const categories = [
        { id: "all", label: "✔️ Semua" },
        { id: "skincare", label: "Skincare" },
        { id: "bodylotion", label: "Body Lotion" },
    ];

    const filteredProducts =
        activeCategory === "all"
            ? allProducts
            : allProducts.filter((p) => p.category === activeCategory);

    const handleProductClick = (product: Product) => {
        setSelectedProduct(product);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedProduct(null);
    };

    return (
        <section id="produk" className="container mx-auto px-6 py-16">
            {/* Customer Counter */}
            <div className="text-center mb-12 animate-fadeIn">
                <p className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-purple-600 mb-2">
                    43,872+
                </p>
                <p className="text-gray-600 font-medium text-lg">Pelanggan Puas & Terkurasi ✔️</p>
            </div>

            {/* Category Tabs */}
            <div className="mb-10">
                <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
                    Pilih Kategori Favoritmu
                </h2>
                <div className="flex flex-nowrap space-x-3 overflow-x-auto pb-6 justify-start md:justify-center px-4 scrollbar-thin scrollbar-thumb-pink-200 scrollbar-track-pink-50">
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => setActiveCategory(cat.id)}
                            className={`flex-shrink-0 whitespace-nowrap py-3 px-6 rounded-full text-sm font-semibold transition-all hover:shadow-lg hover:-translate-y-1 ${activeCategory === cat.id
                                ? "bg-pink-600 text-white shadow-md"
                                : "bg-white text-gray-600 hover:bg-pink-50 border border-gray-100"
                                }`}
                        >
                            {cat.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 min-h-[500px]">
                {filteredProducts.length > 0 ? (
                    filteredProducts.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            onClick={() => handleProductClick(product)}
                        />
                    ))
                ) : (
                    <p className="text-gray-600 col-span-2 md:col-span-4 text-center p-8 bg-pink-100 rounded-xl">
                        Produk untuk kategori ini akan segera hadir! Kami sedang mengkurasi yang terbaik.
                    </p>
                )}
            </div>

            {/* Product Modal */}
            <ProductModal
                product={selectedProduct}
                isOpen={isModalOpen}
                onClose={handleCloseModal}
            />
        </section>
    );
}
