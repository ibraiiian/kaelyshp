import Image from 'next/image';
import Link from 'next/link';

export default function Hero() {
    return (
        <header className="relative w-full h-[600px] md:h-[700px] flex items-center justify-center overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/images/model.webp"
                    alt="Model Skincare dan Fashion Kaelyshp"
                    fill
                    priority
                    className="object-cover object-top"
                    sizes="100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20 md:bg-gradient-to-r md:from-black/70 md:via-transparent md:to-transparent"></div>
            </div>

            {/* Content */}
            <div className="container mx-auto px-6 relative z-10 text-center md:text-left h-full flex flex-col justify-center md:justify-center">
                <div className="max-w-2xl">
                    <span className="inline-block py-1 px-3 rounded-full bg-pink-600/90 text-white text-xs font-bold uppercase tracking-wider mb-4 shadow-lg backdrop-blur-sm">
                        ✨ New Collection 2025
                    </span>
                    <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight hero-text-shadow">
                        Kurasi Terbaik <br />
                        <span className="text-pink-300">Skincare & Body Care</span>
                    </h1>
                    <p className="text-lg md:text-xl text-gray-100 mb-8 leading-relaxed max-w-lg mx-auto md:mx-0 hero-text-shadow">
                        Temukan produk viral pilihan yang 100% Original dan BPOM. Kami memilah yang terbaik agar Anda tidak perlu ragu lagi.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                        <Link
                            href="#produk"
                            className="bg-pink-600 text-white py-4 px-10 rounded-full font-bold text-lg transition-all hover:bg-pink-500 hover:shadow-xl hover:-translate-y-1 ring-4 ring-pink-600/30"
                        >
                            Belanja Sekarang
                        </Link>
                        <Link
                            href="#testimoni"
                            className="bg-white/10 backdrop-blur-md border border-white/50 text-white py-4 px-10 rounded-full font-bold text-lg transition-all hover:bg-white hover:text-pink-600"
                        >
                            Lihat Testimoni
                        </Link>
                    </div>
                </div>
            </div>
        </header>
    );
}
