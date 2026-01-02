"use client";

import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import AdminSidebar from "./AdminSidebar";

interface AdminLayoutProps {
    children: React.ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        // Check if user is authenticated
        const authToken = localStorage.getItem("admin_auth");
        if (authToken === "authenticated") {
            setIsAuthenticated(true);
        } else if (pathname !== "/admin") {
            router.push("/admin");
        }
        setIsLoading(false);
    }, [pathname, router]);

    const handleLogout = () => {
        localStorage.removeItem("admin_auth");
        router.push("/admin");
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gray-900 flex items-center justify-center">
                <div className="animate-spin w-8 h-8 border-4 border-pink-500 border-t-transparent rounded-full"></div>
            </div>
        );
    }

    if (!isAuthenticated && pathname !== "/admin") {
        return null;
    }

    if (pathname === "/admin") {
        return <>{children}</>;
    }

    return (
        <div className="min-h-screen bg-gray-900 flex">
            <AdminSidebar onLogout={handleLogout} />
            <main className="flex-1 ml-64 p-8">
                {children}
            </main>
        </div>
    );
}
