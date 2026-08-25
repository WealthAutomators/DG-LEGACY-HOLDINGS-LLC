"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { company } from "@/data/company";
import { navigationLinks, secondaryNavLinks } from "@/data/navigation";
import { searchProducts } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

interface NavbarProps {
  compact?: boolean;
}

export function Navbar({ compact = false }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const searchRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pathname = usePathname();
  const { itemCount } = useCart();
  const { wishlist } = useWishlist();

  const searchResults = searchQuery.length > 0 ? searchProducts(searchQuery).slice(0, 5) : [];

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery("");
      setMobileOpen(false);
    }
  };

  const isActiveSecondary = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="bg-muted">
      <Container>
        <div
          className={cn(
            "flex items-center gap-4 transition-all duration-300",
            compact ? "h-12 lg:h-[3.25rem]" : "h-14 lg:h-16"
          )}
        >
          <Link href="/" className="flex shrink-0 items-center">
            <Image
              src="/logo/logo.svg"
              alt={company.name}
              width={260}
              height={40}
              priority
              className={cn(
                "w-auto transition-all duration-300",
                compact ? "h-7 sm:h-8" : "h-8 sm:h-9 lg:h-10"
              )}
            />
          </Link>

          <nav className="hidden flex-1 justify-center lg:flex">
            <ul className="flex items-center gap-0.5">
              {navigationLinks.map((link) => (
                <li
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => link.children && setActiveDropdown(link.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    href={link.href}
                    className="font-heading px-3 py-2 text-[13px] font-medium tracking-wide text-foreground/80 transition-colors hover:text-accent"
                  >
                    {link.label}
                  </Link>
                  {link.children && activeDropdown === link.label && (
                    <div className="absolute left-1/2 top-full z-50 mt-0 min-w-[220px] -translate-x-1/2 border border-border bg-card py-2 shadow-sm">
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-4 py-2 text-sm text-foreground/80 transition-colors hover:bg-muted hover:text-accent"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-0.5">
            <div className="relative hidden sm:block" ref={searchRef}>
              <Button
                variant="ghost"
                size="icon"
                className="h-9 w-9"
                aria-label="Search"
                onClick={() => setSearchOpen((v) => !v)}
              >
                <Search className="h-4 w-4" />
              </Button>
              {searchOpen && (
                <div className="absolute right-0 top-full z-50 mt-2 w-[min(90vw,360px)] border border-border bg-card p-3 shadow-sm">
                  <form onSubmit={handleSearchSubmit}>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        autoFocus
                        type="search"
                        placeholder="Search the collection…"
                        className="h-10 rounded-sm border-border bg-background pl-9 text-sm"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                    </div>
                  </form>
                  {searchQuery.trim().length > 0 && (
                    <div className="mt-2 max-h-72 overflow-auto">
                      {searchResults.length > 0 ? (
                        searchResults.map((product) => (
                          <Link
                            key={product.id}
                            href={`/product/${product.slug}`}
                            className="flex items-center gap-3 px-1 py-2 transition-colors hover:bg-muted"
                            onClick={() => {
                              setSearchOpen(false);
                              setSearchQuery("");
                            }}
                          >
                            <div className="relative h-10 w-10 shrink-0 overflow-hidden border border-border">
                              <Image
                                src={product.images[0]}
                                alt={product.name}
                                fill
                                className="object-cover"
                                sizes="40px"
                              />
                            </div>
                            <div>
                              <p className="text-sm font-medium">{product.name}</p>
                              <p className="text-xs text-muted-foreground">
                                {formatPrice(product.salePrice ?? product.price)}
                              </p>
                            </div>
                          </Link>
                        ))
                      ) : (
                        <p className="px-1 py-2 text-sm text-muted-foreground">No products found.</p>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>

            <Button variant="ghost" size="icon" asChild className="relative hidden h-9 w-9 sm:inline-flex">
              <Link href="/wishlist" aria-label="Wishlist">
                <Heart className="h-4 w-4" />
                {wishlist.length > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-white">
                    {wishlist.length}
                  </span>
                )}
              </Link>
            </Button>

            <Button variant="ghost" size="icon" asChild className="hidden h-9 w-9 sm:inline-flex">
              <Link href="/profile" aria-label="Account">
                <User className="h-4 w-4" />
              </Link>
            </Button>

            <Button variant="ghost" size="icon" asChild className="relative h-9 w-9">
              <Link href="/cart" aria-label="Cart">
                <ShoppingBag className="h-4 w-4" />
                {itemCount > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                    {itemCount}
                  </span>
                )}
              </Link>
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9 sm:hidden"
              aria-label="Search"
              onClick={() => {
                setMobileOpen(true);
                setSearchOpen(true);
              }}
            >
              <Search className="h-4 w-4" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9 lg:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </Button>
          </div>
        </div>
      </Container>

      <div className="border-t border-border/70 bg-muted">
        <Container>
          <nav className="architectural-scroll -mx-1 flex items-center gap-0 overflow-x-auto py-2.5 lg:justify-center">
            {secondaryNavLinks.map((link, index) => (
              <div key={`${link.label}-${link.href}`} className="flex shrink-0 items-center">
                {index > 0 && (
                  <span aria-hidden className="mx-2 h-3 w-px bg-border sm:mx-3" />
                )}
                <Link
                  href={link.href}
                  className={cn(
                    "font-heading relative pb-1 text-[11px] font-medium uppercase tracking-[0.14em] transition-colors",
                    isActiveSecondary(link.href)
                      ? "text-foreground after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-accent"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {link.label}
                </Link>
              </div>
            ))}
          </nav>
        </Container>
      </div>

      {mobileOpen && (
        <div className="border-t border-border bg-muted lg:hidden">
          <Container className="space-y-4 py-4">
            <form onSubmit={handleSearchSubmit} className="sm:hidden">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search the collection…"
                  className="h-10 rounded-sm pl-9 text-sm"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </form>
            <ul className="space-y-0.5">
              {navigationLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-heading block px-1 py-2.5 text-sm font-medium tracking-wide"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                  {link.children && (
                    <ul className="ml-2 space-y-0.5 border-l border-border pl-3">
                      {link.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            className="block px-1 py-1.5 text-sm text-muted-foreground hover:text-accent"
                            onClick={() => setMobileOpen(false)}
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
              <li>
                <Link
                  href="/wishlist"
                  className="block px-1 py-2.5 text-sm font-medium"
                  onClick={() => setMobileOpen(false)}
                >
                  Wishlist
                </Link>
              </li>
              <li>
                <Link
                  href="/profile"
                  className="block px-1 py-2.5 text-sm font-medium"
                  onClick={() => setMobileOpen(false)}
                >
                  Account
                </Link>
              </li>
            </ul>
          </Container>
        </div>
      )}
    </header>
  );
}
