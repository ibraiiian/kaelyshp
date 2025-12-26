'use client';

import { useState } from 'react';

const faqData = [
    {
        question: 'Apakah produknya 100% Original?',
        answer: 'Tentu! Kami menjamin 100% keaslian semua produk. Kami mengambil langsung dari distributor resmi dan setiap produk sudah terdaftar BPOM (untuk kecantikan).',
    },
    {
        question: 'Bagaimana cara memesannya?',
        answer: 'Sangat mudah! Cukup klik produk yang Anda suka untuk melihat detail, lalu klik tombol "Beli Aman di Shopee". Anda akan langsung diarahkan ke halaman Shopee kami untuk checkout.',
    },
    {
        question: 'Berapa lama proses pengirimannya?',
        answer: 'Semua proses pengiriman mengikuti standar Shopee. Kami memproses pesanan di hari yang sama (untuk pembayaran sebelum jam 15.00) dan sisanya mengikuti estimasi dari jasa kirim yang Anda pilih di Shopee.',
    },
    {
        question: 'Bagaimana saya tahu stok produknya ready?',
        answer: 'Semua stok produk kami sinkron secara real-time dengan stok di Shopee. Selama produk bisa dimasukkan ke keranjang di Shopee, berarti produk tersebut 100% siap untuk dikirim.',
    },
];

export default function FAQSection() {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    const toggleAccordion = (index: number) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <section id="faq" className="bg-white py-16">
            <div className="container mx-auto px-6 max-w-3xl">
                <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
                    Pertanyaan Umum (FAQ)
                </h2>
                <div className="space-y-4">
                    {faqData.map((faq, index) => (
                        <div
                            key={index}
                            className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
                        >
                            <button
                                className="w-full flex justify-between items-center text-left"
                                onClick={() => toggleAccordion(index)}
                                aria-expanded={activeIndex === index}
                            >
                                <span className="text-lg font-semibold text-gray-800">
                                    {faq.question}
                                </span>
                                <svg
                                    className={`w-6 h-6 text-pink-600 flex-shrink-0 transition-transform duration-300 ${activeIndex === index ? 'rotate-180' : ''
                                        }`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>
                            <div
                                className={`overflow-hidden transition-all duration-400 ease-out ${activeIndex === index ? 'max-h-96 mt-2' : 'max-h-0'
                                    }`}
                            >
                                <p className="text-gray-600">{faq.answer}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
