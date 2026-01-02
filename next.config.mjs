/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'placehold.co',
                port: '',
                pathname: '/**',
            },
            {
                protocol: 'https',
                hostname: 'img.lazcdn.com',
                port: '',
                pathname: '/**',
            },
            {
                protocol: 'https',
                hostname: '**.lazcdn.com',
                port: '',
                pathname: '/**',
            },
            {
                protocol: 'https',
                hostname: '**.shopee.co.id',
                port: '',
                pathname: '/**',
            },
            {
                protocol: 'https',
                hostname: 'down-id.img.susercontent.com',
                port: '',
                pathname: '/**',
            },
            {
                protocol: 'https',
                hostname: '**.susercontent.com',
                port: '',
                pathname: '/**',
            },
            {
                protocol: 'https',
                hostname: 'i.ibb.co',
                port: '',
                pathname: '/**',
            },
            {
                protocol: 'https',
                hostname: 'images.unsplash.com',
                port: '',
                pathname: '/**',
            },
        ],
    },
};

export default nextConfig;

