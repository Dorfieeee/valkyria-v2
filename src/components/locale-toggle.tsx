import { useCallback, useMemo } from 'react'
import { useParams, useSearchParams } from 'next/navigation'
import { Languages } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { cn } from '@/lib/utils'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import { routing } from '@/i18n/routing'
import { useLocale, useTranslations } from 'next-intl'
import { usePathname, useRouter } from '@/i18n/navigation'

const getLocaleDisplayName = (locale: string, displayLocale?: string) => {
    const displayName = new Intl.DisplayNames([displayLocale || locale], {
        type: 'language',
    }).of(locale)!
    return displayName.charAt(0).toLocaleUpperCase() + displayName.slice(1)
}

const DropdownLanguageSelector = () => {
    const t = useTranslations('General')
    const locale = useLocale()
    const router = useRouter()
    const pathname = usePathname()
    const searchParams = useSearchParams()

    const localesAndNames = useMemo(() => {
        return routing.locales.map((locale) => ({
            locale,
            name: getLocaleDisplayName(locale),
        }))
    }, [])

    const languageChanged = useCallback(
        (nextLocale: string) => {
            if (nextLocale === locale) return

            router.replace(
                {
                    pathname,
                    query: Object.fromEntries(searchParams.entries())
                },
                { locale: nextLocale as (typeof routing.locales)[number] }
            )
        },
        [locale, pathname, router, searchParams]
    )

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon">
                    <Languages className="h-[1.2rem] w-[1.2rem]" />
                    <span className="sr-only">{t('selectLanguage')}</span>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                {localesAndNames.map(({ locale: loc, name }) => {
                    const isSelected = locale === loc
                    return (
                        <DropdownMenuItem
                            key={loc}
                            onClick={() => languageChanged(loc)}
                            className={cn(isSelected && 'font-bold text-primary')}
                        >
                            {name}
                        </DropdownMenuItem>
                    )
                })}
            </DropdownMenuContent>
        </DropdownMenu>
    )
}

const SelectLanguageSelector = () => {
    const t = useTranslations('General')
    const locale = useLocale()
    const router = useRouter()
    const pathname = usePathname()
    const searchParams = useSearchParams()

    const languageChanged = useCallback(
        (nextLocale: string) => {
            if (nextLocale === locale) return

            router.replace(
                {
                    pathname,
                    query: Object.fromEntries(searchParams.entries())
                },
                { locale: nextLocale as (typeof routing.locales)[number] }
            )
        },
        [locale, pathname, router, searchParams]
    )

    return (
        <div>
            <Label className="flex flex-row gap-2 py-1" htmlFor="language-selector">
                <Languages className="size-4" />
                {t('selectLanguage')}
            </Label>
            <Select value={locale} onValueChange={languageChanged}>
                <SelectTrigger id="language-selector" className="w-full">
                    <SelectValue placeholder={t('selectLanguage')} />
                </SelectTrigger>
                <SelectContent className="max-h-[200px]">
                    {routing.locales.map((locale) => (
                        <SelectItem key={locale} value={locale}>
                            {getLocaleDisplayName(locale)}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
    )
}

export { DropdownLanguageSelector, SelectLanguageSelector }
