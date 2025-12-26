'use client';

import { useState, useEffect } from 'react';

const aboutFeatures = [
    {
        icon: 'fas fa-microscope',
        title: 'Kurasi Ultra Ketat',
        description: 'Kami menganalisis rating, membaca ribuan ulasan, dan memastikan efikasi terbukti. Kami adalah filter Anda di tengah banyaknya pilihan.',
    },
    {
        icon: 'fas fa-certificate',
        title: 'Jaminan Otentik',
        description: 'Semua produk dijamin 100% Original dan bersertifikasi resmi BPOM. Kami hanya bekerja sama dengan distributor terverifikasi.',
    },
    {
        icon: 'fas fa-hand-holding-dollar',
        title: 'Harga Terbaik',
        description: 'Kami memastikan harga kompetitif. Transaksi aman dan transparan melalui platform Shopee, menjamin perlindungan konsumen.',
    },
];

export default function AboutSection() {
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % aboutFeatures.length);
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    return (
        <section id="tentang" className="bg-white py-16 border-t border-pink-100">
            <div className="container mx-auto px-6 max-w-5xl">
                <div className="text-center mb-10">
                    <h2 className="text-3xl font-bold text-gray-800 mb-4">
                        Kenapa Memilih kaelyshp?
                    </h2>
                    <p className="text-gray-600 leading-relaxed max-w-3xl mx-auto text-lg">
                        Kami lebih dari sekadar toko online. Kami adalah asisten belanja pribadi Anda yang memastikan setiap Rupiah yang Anda keluarkan mendapatkan kualitas terbaik.
                    </p>
                </div>

                <div className="relative overflow-hidden">
                    <div
                        className="flex transition-transform duration-500 ease-out"
                        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                    >
                        {aboutFeatures.map((feature, index) => (
                            <div key={index} className="w-full flex-shrink-0 px-3">
                                <div className="bg-white rounded-xl p-8 shadow-md border border-transparent hover:border-pink-300 transition-all text-center min-h-[15rem] flex flex-col justify-center">
                                    <div className="w-20 h-20 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <i className={`${feature.icon} text-4xl text-pink-600`}></i>
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-800 mb-2">
                                        {feature.title}
                                    </h3>
                                    <p className="text-gray-600 text-sm leading-relaxed">
                                        {feature.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Dots */}
                <div className="flex justify-center space-x-2 mt-6">
                    {aboutFeatures.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentSlide(index)}
                            className={`w-2 h-2 rounded-full transition-all ${currentSlide === index ? 'bg-pink-600 w-6' : 'bg-gray-300'
                                }`}
                            aria-label={`Go to about slide ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
