"use client";

import { useState, useEffect } from "react";
import { subscribeToRatings, StoreRating, BASE_REVIEW_COUNT } from "@/lib/firebase";

export default function AdminRatingsPage() {
    const [ratings, setRatings] = useState<StoreRating[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const unsub = subscribeToRatings((data) => {
            setRatings(data);
            setIsLoading(false);
        });
        return () => unsub();
    }, []);

    const totalDisplayed = BASE_REVIEW_COUNT + ratings.length;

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
                <h1 className="text-2xl font-bold text-white">Ratings</h1>
                <p className="text-gray-400">Lihat ulasan dari pelanggan</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                    <p className="text-gray-400 text-sm mb-1">Total Ditampilkan</p>
                    <p className="text-3xl font-bold text-white">{totalDisplayed.toLocaleString()}</p>
                </div>
                <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                    <p className="text-gray-400 text-sm mb-1">Ulasan Real (Firebase)</p>
                    <p className="text-3xl font-bold text-pink-400">{ratings.length}</p>
                </div>
                <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                    <p className="text-gray-400 text-sm mb-1">Base Count (Dummy)</p>
                    <p className="text-3xl font-bold text-gray-500">{BASE_REVIEW_COUNT.toLocaleString()}</p>
                </div>
            </div>

            {/* Ratings List */}
            <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
                <div className="p-6 border-b border-gray-700">
                    <h2 className="text-lg font-semibold text-white">Ulasan Terbaru (Real)</h2>
                </div>

                {ratings.length === 0 ? (
                    <div className="text-center py-12 text-gray-400">
                        Belum ada ulasan dari Firebase
                    </div>
                ) : (
                    <div className="divide-y divide-gray-700">
                        {ratings.map((rating) => (
                            <div key={rating.id} className="p-6">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-pink-600 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                                        {rating.avatar}
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="font-semibold text-white">{rating.name}</span>
                                            <span className="text-gray-500 text-sm">• {rating.location}</span>
                                        </div>
                                        <div className="flex text-yellow-400 mb-2">
                                            {[1, 2, 3, 4, 5].map((star) => (
                                                <svg
                                                    key={star}
                                                    className={`w-4 h-4 ${star <= rating.rating ? "fill-current" : "fill-gray-600"}`}
                                                    viewBox="0 0 20 20"
                                                >
                                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                                </svg>
                                            ))}
                                        </div>
                                        <p className="text-gray-300">&quot;{rating.text}&quot;</p>
                                        <p className="text-gray-500 text-xs mt-2">
                                            {rating.createdAt.toLocaleDateString("id-ID", {
                                                day: "numeric",
                                                month: "long",
                                                year: "numeric",
                                            })}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
