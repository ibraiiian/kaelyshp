'use client';

import { useState, useEffect } from 'react';

const trustFeatures = [
    {
        icon: 'fas fa-shield-halved',
        title: '100% Original & BPOM',
        description: 'Garansi uang kembali jika produk palsu.',
    },
    {
        icon: 'far fa-credit-card',
        title: 'Pembayaran Aman',
        description: 'Transaksi terpercaya via Shopee.',
    },
    {
        icon: 'fas fa-star',
        title: 'Produk Pilihan Terbaik',
        description: 'Hanya menjual produk berkualitas.',
        rating: 'Rating 4.8+',
    },
];

export default function TrustSlider() {
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % trustFeatures.length);
        }, 4000);

        return () => clearInterval(interval);
    }, []);

    return (
        <section
            id="jaminan"
            className="bg-white py-10 overflow-hidden shadow-sm relative z-20 -mt-8 mx-4 md:mx-auto md:max-w-5xl rounded-xl border border-gray-100"
        >
            <div className="container mx-auto px-6">
                <div className="relative max-w-3xl mx-auto">
                    {/* Slider Track */}
                    <div
                        className="flex transition-transform duration-700 ease-in-out"
                        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                    >
                        {trustFeatures.map((feature, index) => (
                            <div key={index} className="w-full flex-shrink-0">
                                <div className="text-center px-4">
                                    <div className="flex items-center justify-center mb-2">
                                        <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center">
                                            <i className={`${feature.icon} text-pink-600 text-xl`}></i>
                                        </div>
                                    </div>
                                    <h3 className="text-base font-bold text-gray-800">{feature.title}</h3>
                                    {feature.rating && (
                                        <p className="text-lg font-bold text-gray-800">{feature.rating}</p>
                                    )}
                                    <p className="text-gray-500 text-sm">{feature.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Dots Navigation */}
                <div className="flex justify-center space-x-2 mt-4">
                    {trustFeatures.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentSlide(index)}
                            className={`w-2 h-2 rounded-full transition-all ${currentSlide === index ? 'bg-pink-600 w-6' : 'bg-gray-300'
                                }`}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
