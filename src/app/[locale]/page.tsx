import { Button } from '@/components/ui/button';
import { Link } from '@/i18n/navigation';
import {useTranslations} from 'next-intl';
import Image from 'next/image';
import { BsDiscord } from "react-icons/bs";
 
export default function HomePage() {
  const t = useTranslations('HomePage');
  return (
    <main>
            {/* Hero Section */}
      <section className="relative w-full h-screen-minus-navbar overflow-hidden lg:py-0 lg:min-h-[50vh] lg:h-[50vh]">
        {/* Animated overlay */}
        <div className="absolute inset-0 bg-black/30 z-10"></div>

        {/* Parallax background */}
        <div className="absolute inset-0 z-0 scale-105 animate-subtle-zoom">
          <Image
            src="/hll-banner.webp"
            alt="Hero background"
            fill
            className="object-cover transition-transform duration-10000 hover:scale-110"
            priority
          />
          <Image
            src="/hll-vietnam-banner.webp"
            alt="Hero background"
            fill
            className="object-cover transition-transform duration-10000 hover:scale-110 opacity-0 animate-fade-in-opacity"
            priority
          />
        </div>

        {/* Gradient overlay with animated flicker */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/40 to-background z-10 animate-subtle-flicker"></div>

        {/* Animated smoke/fog overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/20 to-background"></div>
        <div className="absolute inset-0 bg-[url('/smoke-overlay.png')] bg-cover animate-slow-drift"></div>

        {/* Content */}
        <div className="container relative z-30 h-full flex flex-col items-center justify-center text-center px-4">
          <div className="animate-fade-in-up">
            <div className="flex flex-col items-center mb-4">
              <Image
                src="/valkyria_header.png"
                width={475}
                height={100}
                className="w-full h-auto"
                alt="Valkyria"
              />
              <span className="sr-only">Valkyria</span>
            </div>

            <h1 className="text-2xl text-primary dark:text-foreground font-bold [text-shadow:_1px_-1px_10px_rgb(0_0_0_/_100%)] mb-10 tracking-wide animate-fade-in">
              {t('title')}
            </h1>

            <Button
              asChild
              size="lg"
              className="gap-2 rounded-none relative overflow-hidden group animate-bounce-subtle"
            >
              <a
                className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold min-w-80 p-6 text-center flex flex-row gap-2 justify-center items-center"
                href="https://discord.gg/vlkhll"
                data-umami-event="Homepage Discord Invite"
              >
                <span className="relative z-10 flex items-center gap-3 text-lg">
                  Připoj se
                  <BsDiscord className="text-xl" />
                </span>
                <span className="absolute bottom-0 left-0 w-full h-1 bg-white/20 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300"></span>
                <span className="absolute inset-0 bg-gradient-to-r from-primary/0 via-white/10 to-primary/0 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></span>
              </a>
            </Button>

            {/* Animated stats counter */}
            <div className="flex justify-center gap-8 mt-12 text-white animate-fade-in-delayed">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">3500+</div>
                <div className="text-xs uppercase tracking-wider">
                  Členů komunity
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">100+</div>
                <div className="text-xs uppercase tracking-wider">
                  Členů kompetiviního týmu
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">2022</div>
                <div className="text-xs uppercase tracking-wider">
                  Na bojišti od
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Animated arrow down */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-30 animate-bounce lg:hidden">
          <Link href="#content">
            <svg
              className="w-6 h-6 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </Link>
        </div>
      </section>
    </main>)
}