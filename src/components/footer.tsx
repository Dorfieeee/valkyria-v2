import { brand } from "@/lib/siteConfig";
import Link from "next/link";
import { BsDiscord } from "react-icons/bs";
import { FaFacebook, FaYoutube } from "react-icons/fa";
import { FaSteam } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import Image from "next/image";

export function Footer() {

  return (
    <footer className="border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {/* Column 1: About */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Image src={brand.logo} alt={brand.name} width={30} height={33} className="object-cover" />
              <span className="font-bold text-lg">Valkyria</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Česko-Slovenská herní komunita zaměřená na Hell Let Loose.
              Připojte se k nám a staňte se součástí největší české a slovenské
              komunity Hell Let Loose.
            </p>
            <div className="flex items-center gap-3">
              <Link
                href={brand.social.discord}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <BsDiscord className="h-5 w-5" />
                <span className="sr-only">Discord</span>
              </Link>
              <Link
                href={brand.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <FaYoutube className="h-5 w-5" />
                <span className="sr-only">YouTube</span>
              </Link>
              <Link
                href={brand.social.steam}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <FaSteam className="h-5 w-5" />
                <span className="sr-only">Steam</span>
              </Link>
              <Link
                href={brand.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <FaInstagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </Link>
              <Link
                href={brand.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <FaFacebook className="h-5 w-5" />
                <span className="sr-only">Facebook</span>
              </Link>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h3 className="font-bold text-lg">Rychlé odkazy</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Domů
                </Link>
              </li>
              <li>
                <Link
                  href="/servery"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Herní servery
                </Link>
              </li>
              <li>
                <Link
                  href="/clanky"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Články
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  O nás
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Community */}
          <div className="space-y-4">
            <h3 className="font-bold text-lg">Komunita</h3>
            <ul className="space-y-2 text-sm">
            <li>
                <Link
                  href="/guide"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  HLL Návody
                </Link>
              </li>
              <li>
                <Link
                  href="/zebricky"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Žebříčky
                </Link>
              </li>
              <li>
                <Link
                  href="/events"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Události
                </Link>
              </li>
              <li>
                <Link
                  href="/tournaments"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Turnaje
                </Link>
              </li>
              <li>
                <Link
                  href="https://transparentniucty.moneta.cz/256862392"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Podpořit nás
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}