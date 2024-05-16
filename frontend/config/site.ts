export type SiteConfig = typeof siteConfig;

export const siteConfig = {
	name: "BitHire",
	description: "",
	navItems: [
		{
			label: "Oferty Pracy",
			href: "/job-offers",
		},
		{
			label: "Profile firm",
			href: "/company-profiles",
		},
		{
			label: "Analiza wynagrodzeń",
			href: "/salary-analysis",
		},
	],
	navMenuItems: [
		{
			label: "Oferty Pracy",
			href: "/job-offers",
		},
		{
			label: "Profile firm",
			href: "/company-profiles",
		},
		{
			label: "Analiza wynagrodzeń",
			href: "/salary-analysis",
		},
		{
			label: "Opublikuj ofertę pracy",
			href: "/post-offer",
		},
	],
	links: {
		github: "https://github.com/nextui-org/nextui",
		twitter: "https://twitter.com/getnextui",
		docs: "https://nextui.org",
		discord: "https://discord.gg/9b6yyZKmH4",
		sponsor: "https://patreon.com/jrgarciadev",
	},
};
