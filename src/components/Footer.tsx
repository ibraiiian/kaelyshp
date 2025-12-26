import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-white pt-16 pb-8">
            <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
                {/* Brand Info */}
                <div>
                    <h4 className="text-3xl font-bold text-white mb-6 tracking-tight">kaelyshp</h4>
                    <p className="text-gray-400 leading-relaxed text-sm">
                        Kurator terdepan yang berfokus pada kualitas. Kami menyajikan produk kecantikan pilihan dengan jaminan 100% Original, BPOM, dan standar mutu tinggi.
                    </p>
                    <div className="mt-6 flex space-x-4">
                        <a
                            href="#"
                            aria-label="Instagram"
                            className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-pink-600 transition-colors"
                        >
                            <i className="fab fa-instagram"></i>
                        </a>
                        <a
                            href="#"
                            aria-label="TikTok"
                            className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-pink-600 transition-colors"
                        >
                            <i className="fab fa-tiktok"></i>
                        </a>
                    </div>
                </div>

                {/* Quick Menu */}
                <div>
                    <h5 className="text-lg font-bold text-white mb-6 border-b border-gray-700 pb-2 inline-block">
                        Menu Cepat
                    </h5>
                    <ul className="space-y-3 text-gray-400 text-sm">
                        <li>
                            <Link href="#produk" className="hover:text-pink-400 transition-colors">
                                Belanja Produk
                            </Link>
                        </li>
                        <li>
                            <Link href="#jaminan" className="hover:text-pink-400 transition-colors">
                                Keunggulan Kami
                            </Link>
                        </li>
                        <li>
                            <Link href="#testimoni" className="hover:text-pink-400 transition-colors">
                                Ulasan Pelanggan
                            </Link>
                        </li>
                        <li>
                            <Link href="#faq" className="hover:text-pink-400 transition-colors">
                                Bantuan / FAQ
                            </Link>
                        </li>
                    </ul>
                </div>

                {/* Official Store */}
                <div>
                    <h5 className="text-lg font-bold text-white mb-6 border-b border-gray-700 pb-2 inline-block">
                        Official Store
                    </h5>
                    <p className="text-gray-400 text-sm mb-4">
                        Temukan kami di marketplace kesayangan Anda:
                    </p>
                    <a
                        href="https://s.shopee.co.id/5VNa85hUGp"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center bg-orange-600 hover:bg-orange-700 text-white py-3 px-5 rounded-lg transition-all w-fit"
                    >
                        <i className="fas fa-store text-xl mr-3 group-hover:scale-110 transition-transform"></i>
                        <div className="text-left">
                            <div className="text-xs opacity-90">Belanja Aman di</div>
                            <div className="font-bold">Shopee</div>
                        </div>
                    </a>
                </div>
            </div>

            {/* Copyright */}
            <div className="mt-12 pt-8 border-t border-gray-800 text-center">
                <p className="text-gray-500 text-sm">
                    &copy; 2025 kaelyshp. Seluruh Hak Cipta Dilindungi.
                </p>
            </div>
        </footer>
    );
}
