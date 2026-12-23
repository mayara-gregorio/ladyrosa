"use client"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { User, Home } from "lucide-react"

export function HeaderAdmin() {
    const pathname = usePathname()
    const naConta = pathname === "/conta"
    const naDashboard = pathname === "/admin"
    const mostrarConta = !naConta
    const mostrarDashboard = !naDashboard

    return (
        <header className="sticky top-0 z-50 bg-background border-b pt-4 overflow-hidden">
            <div className="flex max-w-7xl mx-auto px-4 h-16 justify-between items-center gap-6">
                <Link href="/admin/" className="shrink-0 mb-2">
                    <Image
                        src="/Logomarca_vermelha_rosa.png"
                        alt="Lady Rosa"
                        width={150}
                        height={50}
                    />
                </Link>

                <div className="ml-auto flex items-center gap-4">
                    {mostrarDashboard && (
                        <Link href="/admin/" className="hover:text-primary">
                            <Home className="size-5" />
                        </Link>
                    )}
                    {mostrarConta && (
                        <Link href="/admin/conta" className="hover:text-primary">
                            <User className="size-5" />
                        </Link>
                    )}
                </div>
            </div>
        </header>
    )
}

export function HeaderCarregando() {
    return (
        <header className="sticky top-0 z-50 bg-background border-b pt-4">
            <div className="max-w-7xl mx-auto px-4 h-16 flex items-center">
                <Image
                    src="/Logomarca_vermelha_rosa.png"
                    alt="Lady Rosa"
                    width={150}
                    height={50}
                />
            </div>
            <div className="h-10" />
        </header>
    )
}

<header className="sticky top-0 z-50 h-(--header-height) flex items-center justify-between px-4 border-b bg-background overflow-hidden">
    <Link href="/admin" className="shrink-0">
        <Image src="/Logomarca_vermelha_rosa.png" alt="Lady Rosa" width={150} height={50} className="h-10 w-auto" />
    </Link>
    <User className="size-5" />
</header>