import { Building2, Home, Swords, GraduationCap, Newspaper, CircleHelp, Server, TrophyIcon, Users } from "lucide-react"

export const brand = {
    name: "Valkyria",
    logo: "/vlk.png",
    description: "Česko-Slovenský Hell Let Loose klan & komunita s hlavním zaměřením na kompetiviní hraní.",
    social: {
        discord: "https://discord.gg/vlkhll",
        instagram: "https://www.instagram.com/valkyriahll/",
        facebook: "https://www.facebook.com/groups/1611704832777331",
        youtube: "https://www.youtube.com/@VALKYRIA_HLL",
        steam: "https://steamcommunity.com/groups/vlkhll",
    },
    seo: {
        description: "Česko-Slovenský Hell Let Loose klan & komunita s hlavním zaměřením na kompetiviní hraní.",
        keywords: ["Hell Let Loose", "HLL","Valkyria", "CZ", "SK", "Gaming", "Klan", "Komunita", "Kompetitivní hraní", "hll cz server", "hll sk server"],
        title: "Valkyria Hell Let Loose CZ & SK",
        url: "https://valkyriahll.cz",
        image: "/vlk_logo_bg.png",
    },
}

export const navLinks = [
    {
        title: "Herní servery",
        url: "/servery",
        icon: Server,
    },
    {
        title: "Členové",
        url: "/clenove",
        icon: Users,
    },
    // {
    //     title: "Žebříčky",
    //     url: "/zebricky/zabiti",
    //     icon: TrophyIcon,
    //     alwaysVisibleIcon: true,
    // },
    // {
    //     title: "Příručka",
    //     url: "/guide",
    //     icon: GraduationCap,
    // },
    // {
    //     title: "Články",
    //     url: "/clanky",
    //     icon: Newspaper,
    // },
    // {
    //     title: "Zápasy",
    //     url: "/matches",
    //     icon: Swords,
    // },
    // {
    //     title: "FAQ",
    //     url: "/faq",
    //     icon: CircleHelp,
    // },
    {
        title: "O nás",
        url: "/about",
        icon: Building2,
    },
]

export const servers = [
    {
        id: 1,
        url: "https://stats1.valkyriahll.app",
        apiUrl: "https://admin1.valkyriahll.app",
        serverIP: "5.9.150.142:27510",
        statsUrl: "/stats/1",
    },
    {
        id: 6,
        url: "https://event.valkyriahll.app",
        apiUrl: "https://admin3.valkyriahll.app",
        serverIP: "141.95.3.121:26420",
        statsUrl: "/stats/6",
    },
]