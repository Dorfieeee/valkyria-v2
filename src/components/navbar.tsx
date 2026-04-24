"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { navLinks, brand } from "@/lib/siteConfig"
import Image from "next/image"
import clsx from "clsx"
import { NavButtons } from "./nav-links"

export function Navbar() {
  const pathname = usePathname()

  return (
    <header className="h-14 sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container w-full h-full flex items-center gap-2 px-2 pr-2 xl:pl-2 xl:pr-4">
        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              className="mr-2 px-0 [&_svg]:size-6 text-base hover:bg-transparent focus-visible:bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 lg:hidden"
            >
              <Menu className="h-6 w-6" />
              <span className="sr-only">Toggle Menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="pr-0">
          <SheetHeader>
            <SheetTitle className="flex items-center gap-2 mb-8">
                <Image src={brand.logo} alt={brand.name} width={30} height={33} />
                <span className="font-bold">{brand.name}</span>
            </SheetTitle>
          </SheetHeader>
            <nav className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.url}
                  href={link.url}
                  className={clsx("text-lg font-medium transition-colors hover:text-primary",
                    pathname === link.url ? "text-primary" : "text-muted-foreground")}
                >
                  {link.alwaysVisibleIcon ? (
                    <div className="flex items-center gap-2">
                      <link.icon className="w-4 h-4" />
                      {link.title}
                    </div>
                  ) : (
                    <>{link.title}</> 
                  )}
                </Link>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Image src={brand.logo} alt={brand.name} width={30} height={33} />
          <span className="hidden font-bold lg:inline-block">{brand.name}</span>
        </Link>
        <nav className="hidden items-center space-x-6 text-sm font-medium lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.url}
              href={link.url}
              className={clsx("transition-colors hover:text-primary",
                pathname === link.url && "text-primary")}
            >
              {link.alwaysVisibleIcon ? (
                <div className="flex items-center gap-2">
                  <link.icon className="w-4 h-4" />
                  {link.title}
                </div>
              ) : (
                <>{link.title}</> 
              )}
            </Link>
          ))}
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <nav className="flex items-center space-x-2">
            <NavButtons />
          </nav>
        </div>
      </div>
    </header>
  )
}