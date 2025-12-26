export interface Product {
    id: number;
    category: 'skincare' | 'bodylotion';
    name: string;
    price: string;
    imageUrl: string;
    shopeeUrl: string;
    description: string;
    specs: string;
    review: string[];
    rating: number;
    reviewCount: number;
}

export const products: Product[] = [
    {
        id: 1,
        category: "bodylotion",
        name: "PHERINI | Armpit Brightening Cream | Serum Pemutih Ketiak Permanen BPOM",
        price: "Rp 78.800",
        imageUrl: "/images/pherini.webp",
        shopeeUrl: "https://s.shopee.co.id/6VG8EKd6uO",
        description: "Krim spesialis viral untuk mencerahkan area lipatan kulit yang gelap seperti ketiak, siku, selangkangan, dan lutut. Diformulasikan khusus dengan Niacinamide, Centella, dan Olive Oil untuk kulit sensitif. Efektif membuat kulit menjadi putih merata, halus, serta mengurangi bau tak sedap dan peradangan. Jaminan hasil optimal dan permanen dengan pemakaian rutin dan konsisten.",
        specs: "Brand: PHERINI\nVolume: 30ml\nSertifikasi: BPOM RI (NA182 11902388)\nManfaat Utama: Serum Pemutih Ketiak Permanen, Mencerahkan lipatan, menghaluskan tekstur, mengurangi bau badan\nKomposisi Aktif: Niacinamide (Pencerah kuat), Olea Europa Oil (Anti-inflamasi), Centella Asiatica Extract (Elastisitas kulit)",
        review: [
            "Produk viral yang benar-benar memberikan hasil. Dalam 2 minggu pemakaian, area ketiak terlihat lebih cerah dan jauh lebih halus. Teksturnya non-lengket dan cepat meresap. Sangat direkomendasikan.",
            "Sangat membantu mengatasi masalah lipatan hitam di siku dan lutut. Wanginya lembut dan tidak menyengat. Akan repurchase terus!",
            "Krim pencerah ketiak terbaik yang pernah saya coba. Tidak ada efek samping, aman, dan sudah BPOM. Hasilnya terlihat permanen jika dipakai rutin."
        ],
        rating: 4.8,
        reviewCount: 36400
    },
    {
        id: 4,
        category: "bodylotion",
        name: "Lavojoy | Daily Shine Body Serum SPF 50 Tone Up | Skincare Viral Pencerah Instan",
        price: "Rp 67.000",
        imageUrl: "/images/lavojoy.webp",
        shopeeUrl: "https://s.shopee.co.id/9pWaG7Zdw7",
        description: "Body Serum Lavojoy Delicate Rose, Skincare Viral yang memberikan perlindungan matahari superior (SPF 50 PA++++) sekaligus efek pencerah instan (Instant Tone-up) yang natural. Formula non-lengket ini diperkaya 3% Niacinamide dan Ceramide untuk mencerahkan, memperkuat skin barrier, dan hidrasi maksimal. Produk perawatan harian efektif dan beraroma mewah.",
        specs: "Brand: Lavojoy\nVolume: 180ml\nPerlindungan UV: SPF 50 PA++++ (Proteksi Harian)\nKandungan Aktif: 3% Niacinamide, Ceramide, 6X Hyaluronic Acid\nManfaat: Skincare Viral, Mencerahkan Instan, Melindungi Kulit, Tone-Up\nVarian Shade: 00 Silk White, 01 Cream Beige, 02 Warm Sand",
        review: [
            "Wanginya sangat mewah, mirip parfum mahal dan tahan lama. Efek tone up-nya natural, tidak membuat kulit terlihat abu-abu. Cepat meresap dan sangat praktis karena sudah ada SPF 50.",
            "Penyelamat di siang hari! Tone up-nya instan dan tidak luntur saat berkeringat. Kulit jadi glowing sehat seharian.",
            "Baru pertama coba dan langsung jatuh cinta! Kulit jadi lembap dan wanginya disukai banyak orang. Benar-benar worth the hype."
        ],
        rating: 4.8,
        reviewCount: 72500
    },
    {
        id: 5,
        category: "bodylotion",
        name: "Purbasari | White Glow Body Serum | Pemutih Kulit Viral BPOM Halal",
        price: "Rp 27.400",
        imageUrl: "/images/purbasari.webp",
        shopeeUrl: "https://s.shopee.co.id/3LJ6WKlPaS",
        description: "Body serum viral dengan aroma floral segar yang memberikan efek Instant White dan Glow tanpa meninggalkan rasa lengket. Formula ini memiliki 3X Active Whitening (Niacinamide, Ekstrak Radiant White, dan Ekstrak Bengkoang) yang bekerja sinergis untuk mencerahkan kulit secara bertahap dan melindunginya dari sinar UV. Produk pemutih kulit yang ringan dan efektif.",
        specs: "Brand: Purbasari\nTipe: Body Serum (Instant White Glow)\nVolume: 180ml\nManfaat: Pemutih Kulit Viral, Mencerahkan, Perlindungan UV\nKandungan Aktif: 2% Niacinamide, Ekstrak Radiant White, Ekstrak Bengkoang\nKeunggulan: Tekstur ringan, cepat meresap, Halal dan BPOM (NA18220109846)",
        review: [
            "Body serum dengan harga yang sangat terjangkau namun memberikan kualitas juara. Kulit saya jadi lebih cerah dan lembap. Aromanya soft dan enak. Pasti beli lagi.",
            "Teksturnya seperti air, sangat ringan dan langsung meresap. Efek mencerahkannya terasa setelah rutin 1 bulan. Terbaik di kelasnya!",
            "Cocok untuk kulit berminyak karena tidak lengket. Wangi floralnya tahan lama. Kulit terlihat lebih sehat dan plump."
        ],
        rating: 4.8,
        reviewCount: 15400
    },
    {
        id: 7,
        category: "bodylotion",
        name: "MOOI | Brightening Tone Up Booster Body Lotion SPF 30 | 10X Pencerah Kulit Viral",
        price: "Rp 49.900",
        imageUrl: "/images/moik.webp",
        shopeeUrl: "https://s.shopee.co.id/12eYR1j7z",
        description: "Body Lotion Tone Up Viral dari MOOI dengan formula 10X Extra Brightening Power (Glutathio & Niacinamide). Memberikan efek cerah natural yang tahan lama dan melindungi kulit dari matahari (UV Filter setara SPF 30). Mengandung Red Alga dan Allantoin untuk mencerahkan, meratakan warna, dan menutrisi kulit secara intensif. Hasil kulit cerah instan dan terlindungi.",
        specs: "Brand: MOOI Pure Glow\nVolume: 120gr\nPerlindungan: UV Filter (Setara SPF 30)\nManfaat Utama: 10X Pencerah Kulit Viral, Instant Tone Up, Proteksi UV\nKandungan Aktif: Niacinamide, Glutathio, Red Alga, Allantoin\nKeunggulan: Non-Sticky, Fragrance White Floral Tahan Lama. BPOM (NA18240111449)",
        review: [
            "Efek tone up-nya sangat natural, tidak terlihat dempul sama sekali. Wanginya enak, menempel seharian. Formula 10X Brightening-nya terasa bekerja di kulit. Sangat direkomendasikan.",
            "Teksturnya cepat meresap dan tidak meninggalkan residu putih. Kulit saya jadi lebih glowing dan lembap. Harga terjangkau untuk manfaat sebanyak ini.",
            "Saya suka desain kemasannya yang travel-friendly. Efek tone up-nya bekerja sempurna di kulit sawo matang."
        ],
        rating: 4.8,
        reviewCount: 27800
    },
    {
        id: 9,
        category: "bodylotion",
        name: "Grace and Glow | Brightening Sun Body Serum SPF 30 | Body Serum Pemut ih & Parfum Viral",
        price: "Rp 36.900",
        imageUrl: "/images/grace.webp",
        shopeeUrl: "https://s.shopee.co.id/3qFN7hYGaJ",
        description: "Body Serum multifungsi Viral yang memadukan pencerahan, perlindungan, dan aroma mewah. Melindungi kulit dari sinar UV (SPF 30 PA+++) dan mencerahkan dengan Alpha Arbutin dan Bearberry Extract. Memiliki keharuman premium yang terinspirasi dari parfum mahal. Tekstur ringan, cepat meresap, dan non-lengket, menjadikannya serum pemutih harian yang komplit.",
        specs: "Brand: Grace and Glow\nVolume: 100ml\nPerlindungan UV: SPF 30 PA+++\nManfaat: Body Serum Pemutih Viral, Melindungi, Parfum Mewah Tahan Lama\nKandungan Aktif: Alpha Arbutin, Bearberry Extract, UV Filter\nBPOM: NA18220104829",
        review: [
            "Ini body serum sekaligus parfum. Wanginya sangat tahan lama dan mewah. Teksturnya ringan di kulit dan ada SPF 30-nya. Produk yang sangat komplit untuk perawatan harian.",
            "Aromanya benar-benar terinspirasi dari parfum high-end. Kulit jadi lembap dan wangi sepanjang hari tanpa perlu pakai parfum lagi. Kualitas terbaik!",
            "Saya suka karena ada Alpha Arbutin untuk mencerahkan. Formula ini ringan di kulit dan tidak pilling."
        ],
        rating: 4.9,
        reviewCount: 215900
    },
    {
        id: 10,
        category: "bodylotion",
        name: "NIVEA | Body Lotion Extra White Brightening 190ML | Pemutih Kulit Cepat Vitamin C",
        price: "Rp 27.500",
        imageUrl: "/images/nivea.webp",
        shopeeUrl: "https://s.shopee.co.id/4AsDWQdFCt",
        description: "Body Lotion teruji klinis dari NIVEA yang efektif mencerahkan kulit secara intensif. Diperkaya konsentrasi tinggi Vitamin C dan UV Filter untuk melindungi kulit dari kerusakan dan kekusaman harian. Formula NIVEA yang ringan, cepat meresap, dan non-sticky, ideal untuk menjaga kelembapan kulit normal hingga kering. Solusi pemutih kulit cepat dan aman.",
        specs: "Brand: NIVEA\nVarian: Extra White Brightening\nVolume: 190ML\nManfaat Utama: Pemutih Kulit Cepat, Mencerahkan klinis, Melembapkan\nKandungan Utama: Vitamin C, UV Filter\nKeunggulan: Formula Non-Sticky, Teruji Klinis",
        review: [
            "Selalu jadi andalan untuk kulit kering. Lembapnya maksimal, cerahnya juga terasa. Wanginya lembut dan khas NIVEA. Produk yang konsisten dan berkualitas tinggi.",
            "Cocok untuk kulit sensitif, tidak menimbulkan iritasi. Efek melembapkannya tahan lama bahkan di ruangan ber-AC.",
            "NIVEA memang tidak pernah mengecewakan. Harga terjangkau, kualitas bintang lima. Kulit terlihat lebih sehat dan halus."
        ],
        rating: 4.9,
        reviewCount: 10000
    },
    {
        id: 11,
        category: "bodylotion",
        name: "Purbasari BUNDLE | Body Serum Pemutih Gluta Hya + White Glow | Perawatan Kulit Viral",
        price: "Rp 47.500",
        imageUrl: "/images/glutanya.webp",
        shopeeUrl: "https://s.shopee.co.id/3VcWjJm67t",
        description: "Paket Body Serum super hemat yang menggabungkan dua formula pencerah terlaris Purbasari: White Glow (Instant White) dan Gluta Hya/Cybright (Pencerahan Powerful, Meremajakan, Anti-UV). Solusi lengkap 2-in-1 untuk kulit cerah, lembap, terlindungi, dan terawat dengan harga terbaik. Cocok untuk skincare routine pagi dan malam.",
        specs: "Brand: Purbasari\nIsi Paket: 2 Botol Body Serum (Gluta Hya/Cybright & White Glow)\nVolume: 2 x 180ml\nManfaat Utama: Pencerahan superior, Instant Glow, Perlindungan UV, Meremajakan Kulit\nBPOM: NA18220109846, NA18240102926",
        review: [
            "Sangat hemat beli paket bundle ini. Bisa pakai White Glow di pagi hari dan Gluta Hya/Cybright untuk malam hari. Kedua serum efektif mencerahkan dan menghidrasi kulit. Highly recommended.",
            "Kualitas serumnya ringan dan cepat meresap. Kulit jadi terasa lembut dan lebih kenyal setelah pemakaian rutin.",
            "Harga bundelnya murah banget! Saya suka keduanya, memberikan efek cerah yang berbeda-beda. Pilihan terbaik untuk perawatan lengkap."
        ],
        rating: 4.9,
        reviewCount: 2500
    },
    {
        id: 12,
        category: "bodylotion",
        name: "Lavojoy [Share in Jar] | Daily Shine Body Serum Tone Up | Tester Hemat BPOM",
        price: "Rp 10.000",
        imageUrl: "/images/rum.webp",
        shopeeUrl: "https://s.shopee.co.id/50RKWBYbt3",
        description: "Pilihan ideal dan higienis untuk mencoba dan menentukan kecocokan shade Lavojoy Daily Shine Body Serum sebelum membeli ukuran penuh. Produk yang kami jual 100% original, dikemas ulang secara steril (Share in Jar). Solusi hemat dan aman untuk tester produk viral Tone Up.",
        specs: "Tipe: Share in Jar (Kemasan Ulang/Tester)\nProduk: Lavojoy Daily Shine Body Serum\nUkuran Varian: 5ml atau 10ml\nJaminan: Produk 100% Original, Proses Pemindahan Higienis, Solusi Hemat",
        review: [
            "Terima kasih untuk opsi testernya. Sangat membantu untuk memastikan kecocokan shade. Produk original dan wadahnya higienis. Pasti akan beli ukuran besar setelah ini.",
            "Kemasan share in jar yang aman dan tidak tumpah. Saya bisa coba dulu sebelum beli full size. Lajovoy memang sebagus itu!",
            "Baru pertama kali coba, dan ternyata wanginya enak banget. Cepat meresap dan efek tone up-nya langsung terlihat. Puas dengan testernya."
        ],
        rating: 4.0,
        reviewCount: 2000
    },
];
