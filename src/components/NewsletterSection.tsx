'use client';

import { useState, FormEvent } from 'react';

export default function NewsletterSection() {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSubmitted(true);

        // Reset after 3 seconds
        setTimeout(() => {
            setSubmitted(false);
        }, 3000);
    };

    return (
        <section id="cta" className="bg-pink-100 py-16">
            <div className="container mx-auto px-6 text-center max-w-2xl">
                <h2 className="text-3xl font-bold text-gray-800 mb-4">
                    Jangan Lewatkan Promo!
                </h2>
                <p className="text-gray-600 leading-relaxed mb-8">
                    Dapatkan info produk terbaru dan diskon spesial langsung ke inbox Anda.
                </p>

                <div className="max-w-lg mx-auto">
                    {!submitted ? (
                        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
                            <input
                                type="email"
                                placeholder="Masukkan email Anda..."
                                className="flex-grow p-4 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-400"
                                required
                                aria-label="Email for Newsletter"
                            />
                            <button
                                type="submit"
                                className="bg-pink-600 text-white py-3 px-8 rounded-full font-bold transition-all hover:bg-pink-700 hover:shadow-lg hover:scale-105"
                            >
                                Daftar ✔️
                            </button>
                        </form>
                    ) : (
                        <div className="text-center text-lg font-semibold text-pink-800 bg-pink-200 p-4 rounded-full animate-pulse">
                            ✔️ Terima kasih telah mendaftar!
                        </div>
                    )}
                </div>
                <p className="text-xs text-gray-500 mt-4">
                    Kami menjaga privasi Anda. Bebas spam.
                </p>
            </div>
        </section>
    );
}
