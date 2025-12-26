"use client";

import { useState, useEffect, useCallback } from "react";

// Testimonial data
const testimonials = [
    {
        id: 1,
        name: "Dinda Permata",
        location: "Jakarta",
        rating: 5,
        text: "Produknya 100% original! Sudah beberapa kali beli di sini dan selalu puas. Pengiriman cepat, packaging rapi dan aman. Pasti balik lagi! ❤️",
        avatar: "D",
    },
    {
        id: 2,
        name: "Sarah Aulia",
        location: "Bandung",
        rating: 5,
        text: "Akhirnya nemu toko yang jual skincare ori dengan harga reasonable. Pelayanannya ramah banget, fast respon. Highly recommended! ✨",
        avatar: "S",
    },
    {
        id: 3,
        name: "Maya Anggraini",
        location: "Surabaya",
        rating: 5,
        text: "Beli Somethinc Moisturizer di sini, hasilnya bagus banget di kulit! Beneran ori, beda sama yang pernah beli di tempat lain. Thank you kaelyshp! 🌟",
        avatar: "M",
    },
    {
        id: 4,
        name: "Rika Wulandari",
        location: "Yogyakarta",
        rating: 5,
        text: "Scarlett body lotion favorit aku! Di sini harganya paling worth it dan packagingnya selalu aman sampai tujuan. Love it! 💖",
        avatar: "R",
    },
    {
        id: 5,
        name: "Ayu Lestari",
        location: "Semarang",
        rating: 5,
        text: "Gak nyesel belanja di sini. Produknya fresh, exp date masih lama, dan seller super helpful kasih rekomendasi produk yang cocok buat kulit aku.",
        avatar: "A",
    },
    {
        id: 6,
        name: "Nisa Maharani",
        location: "Medan",
        rating: 5,
        text: "Avoskin Toner yang aku beli kualitasnya terjamin. Sudah pake 2 minggu dan hasilnya udah keliatan. Kulit jadi lebih cerah dan glowing! 🌸",
        avatar: "N",
    },
];

// Star rating component
const StarRating = ({ rating }: { rating: number }) => {
    return (
        <div className="flex text-yellow-400 text-sm">
            {[1, 2, 3, 4, 5].map((star) => (
                <svg
                    key={star}
                    className={`w-4 h-4 ${star <= rating ? "fill-current" : "fill-gray-200"}`}
                    viewBox="0 0 20 20"
                >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
            ))}
        </div>
    );
};

// Testimonial Card Component
const TestimonialCard = ({
    testimonial,
}: {
    testimonial: (typeof testimonials)[0];
}) => {
    return (
        <div className="testimonial-item bg-white border-b-4 border-pink-200 rounded-2xl p-6 shadow-md min-h-56 flex flex-col transition-all duration-300 hover:scale-[1.01] hover:shadow-lg">
            {/* Header */}
            <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-pink-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-md">
                    {testimonial.avatar}
                </div>
                <div className="ml-3">
                    <p className="font-bold text-gray-800">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.location}</p>
                </div>
            </div>

            {/* Rating */}
            <div className="mb-3">
                <StarRating rating={testimonial.rating} />
            </div>

            {/* Testimonial Text */}
            <p className="text-gray-600 text-sm leading-relaxed flex-grow">
                &quot;{testimonial.text}&quot;
            </p>

            {/* Verified Badge */}
            <div className="mt-4 pt-3 border-t border-gray-100">
                <span className="text-xs text-green-600 font-medium flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                        />
                    </svg>
                    Pembelian Terverifikasi
                </span>
            </div>
        </div>
    );
};

export default function TestimonialSection() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [slidesPerView, setSlidesPerView] = useState(3);

    // Determine slides per view based on screen size
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 640) {
                setSlidesPerView(1);
            } else if (window.innerWidth < 1024) {
                setSlidesPerView(2);
            } else {
                setSlidesPerView(3);
            }
        };

        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const totalSlides = Math.ceil(testimonials.length / slidesPerView);

    const nextSlide = useCallback(() => {
        setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, [totalSlides]);

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
    };

    // Auto-slide effect
    useEffect(() => {
        const interval = setInterval(nextSlide, 5000);
        return () => clearInterval(interval);
    }, [nextSlide]);

    return (
        <section
            id="testimoni"
            className="bg-gradient-to-b from-pink-50 to-white py-20"
        >
            <div className="container mx-auto px-6 max-w-6xl">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                        Kata Mereka Tentang Kami
                    </h2>
                    <div className="w-20 h-1 bg-pink-500 mx-auto rounded-full"></div>
                </div>

                {/* Slider Container */}
                <div className="relative">
                    {/* Slider Track */}
                    <div className="overflow-hidden">
                        <div
                            className="flex transition-transform duration-500 ease-out"
                            style={{
                                transform: `translateX(-${currentSlide * 100}%)`,
                            }}
                        >
                            {Array.from({ length: totalSlides }).map((_, slideIndex) => (
                                <div
                                    key={slideIndex}
                                    className="w-full flex-shrink-0 flex gap-4 px-2"
                                >
                                    {testimonials
                                        .slice(
                                            slideIndex * slidesPerView,
                                            (slideIndex + 1) * slidesPerView
                                        )
                                        .map((testimonial) => (
                                            <div
                                                key={testimonial.id}
                                                className="flex-1 min-w-0"
                                                style={{ flex: `0 0 ${100 / slidesPerView}%` }}
                                            >
                                                <TestimonialCard testimonial={testimonial} />
                                            </div>
                                        ))}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Navigation Arrows */}
                    <button
                        onClick={prevSlide}
                        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white w-10 h-10 rounded-full shadow-lg flex items-center justify-center text-pink-600 hover:bg-pink-50 transition-colors z-10 hidden md:flex"
                        aria-label="Previous testimonial"
                    >
                        <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M15 19l-7-7 7-7"
                            />
                        </svg>
                    </button>
                    <button
                        onClick={nextSlide}
                        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white w-10 h-10 rounded-full shadow-lg flex items-center justify-center text-pink-600 hover:bg-pink-50 transition-colors z-10 hidden md:flex"
                        aria-label="Next testimonial"
                    >
                        <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M9 5l7 7-7 7"
                            />
                        </svg>
                    </button>
                </div>

                {/* Dots Navigation */}
                <div className="flex justify-center space-x-2 mt-8">
                    {Array.from({ length: totalSlides }).map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentSlide(index)}
                            className={`w-3 h-3 rounded-full transition-all duration-300 ${currentSlide === index
                                    ? "bg-pink-600 w-8"
                                    : "bg-pink-200 hover:bg-pink-300"
                                }`}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
