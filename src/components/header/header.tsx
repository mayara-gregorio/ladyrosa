"use client"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Heart, Search, ShoppingBag, User } from "lucide-react"

const categorias = [
    { nome: "Novidades", href: "/produtos" },
    { nome: "Vestidos", href: "/categorias/vestidos" },
    { nome: "Saias", href: "/categorias/saias" },
    { nome: "Blusas", href: "/categorias/blusas" },
]

export function Header() {
    const pathname = usePathname()
    const quantidadeCarrinho = 0

    const noCarrinho = pathname === "/carrinho"
    const nosFavoritos = pathname === "/conta/favoritos"
    const naConta = pathname === "/conta"
    const noCheckout = pathname.startsWith("/checkout")

    const mostrarBusca = !noCarrinho && !noCheckout
    const mostrarSacola = !noCarrinho && !noCheckout
    const mostrarFavoritos = !nosFavoritos && !noCheckout
    const mostrarConta = !naConta && !noCheckout
    const mostrarCategorias = !noCheckout && !noCarrinho && !nosFavoritos && !naConta

    return (
        <header className="sticky top-0 z-50 bg-background border-b pt-4">
            <div className="flex max-w-7xl mx-auto px-4 h-16 justify-between items-center gap-6">
                <Link href="/" className="shrink-0">
                    <Image
                        src="/Logomarca_vermelha_rosa.png"
                        alt="Lady Rosa"
                        width={150}
                        height={50}
                        priority
                    />
                </Link>

                {mostrarBusca && (
                    <form action="/produtos" className="flex-1 max-w-xl relative hidden md:block">
                        <input
                            name="q"
                            placeholder="O que você procura?"
                            className="w-full h-10 rounded-full border bg-muted pl-4 pr-10 text-sm outline-none focus:ring-2 focus:ring-ring"
                        />
                        <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                            <Search className="size-4" />
                        </button>
                    </form>
                )}

                <div className="ml-auto flex items-center gap-4">
                    {mostrarSacola && (
                        <Link href="/carrinho" className="relative hover:text-primary">
                            <ShoppingBag className="size-5" />
                            {quantidadeCarrinho > 0 && (
                                <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-[10px] font-bold rounded-full size-4 flex items-center justify-center">
                                    {quantidadeCarrinho}
                                </span>
                            )}
                        </Link>
                    )}

                    {mostrarFavoritos && (
                        <Link href="/conta/favoritos" className="hover:text-primary">
                            <Heart className="size-5" />
                        </Link>
                    )}

                    {mostrarConta && (
                        <Link href="/conta" className="hover:text-primary">
                            <User className="size-5" />
                        </Link>
                    )}
                </div>
            </div>

            {mostrarCategorias && (
                <nav className="max-w-7xl mx-auto px-4 h-10 flex items-center gap-6 text-sm overflow-x-auto">
                    {categorias.map(categoria => (
                        <Link
                            key={categoria.href}
                            href={categoria.href}
                            className={`whitespace-nowrap hover:text-primary ${pathname === categoria.href ? "text-primary font-semibold" : ""}`}
                        >
                            {categoria.nome}
                        </Link>
                    ))}
                </nav>
            )}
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