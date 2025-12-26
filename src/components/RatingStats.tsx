"use client";

interface RatingStatsProps {
    average: number;
    total: number;
    distribution: {
        5: number;
        4: number;
        3: number;
        2: number;
        1: number;
    };
}

export default function RatingStats({
    average,
    total,
    distribution,
}: RatingStatsProps) {
    const getPercentage = (count: number) => {
        if (total === 0) return 0;
        return (count / total) * 100;
    };

    return (
        <div className="bg-white rounded-2xl p-6 shadow-md border border-pink-100">
            <div className="flex flex-col md:flex-row gap-6">
                {/* Average Rating */}
                <div className="flex flex-col items-center justify-center md:border-r md:pr-6 border-gray-100">
                    <div className="text-5xl font-bold text-gray-800 mb-1">
                        {average.toFixed(1)}
                    </div>
                    <div className="flex text-yellow-400 mb-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <svg
                                key={star}
                                className={`w-5 h-5 ${star <= Math.round(average)
                                        ? "fill-current"
                                        : "fill-gray-200"
                                    }`}
                                viewBox="0 0 20 20"
                            >
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                        ))}
                    </div>
                    <div className="text-gray-500 text-sm">{total} ulasan</div>
                </div>

                {/* Rating Distribution */}
                <div className="flex-grow space-y-2">
                    {[5, 4, 3, 2, 1].map((star) => (
                        <div key={star} className="flex items-center gap-3">
                            <span className="text-sm text-gray-600 w-3">{star}</span>
                            <svg
                                className="w-4 h-4 text-yellow-400 fill-current"
                                viewBox="0 0 20 20"
                            >
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                            <div className="flex-grow h-2 bg-gray-100 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-gradient-to-r from-pink-400 to-pink-500 rounded-full transition-all duration-500"
                                    style={{
                                        width: `${getPercentage(
                                            distribution[star as keyof typeof distribution]
                                        )}%`,
                                    }}
                                />
                            </div>
                            <span className="text-sm text-gray-500 w-8 text-right">
                                {distribution[star as keyof typeof distribution]}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
