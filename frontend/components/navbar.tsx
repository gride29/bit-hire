"use client";

import {
	Navbar as NextUINavbar,
	NavbarContent,
	NavbarMenu,
	NavbarMenuToggle,
	NavbarBrand,
	NavbarItem,
	NavbarMenuItem,
} from "@nextui-org/navbar";
import { Button } from "@nextui-org/button";
import { Kbd } from "@nextui-org/kbd";
import { Link } from "@nextui-org/link";
import { Input } from "@nextui-org/input";

import { link as linkStyles } from "@nextui-org/theme";

import { siteConfig } from "@/config/site";
import NextLink from "next/link";
import clsx from "clsx";

import { ThemeSwitch } from "@/components/theme-switch";
import {
	TwitterIcon,
	GithubIcon,
	DiscordIcon,
	HeartFilledIcon,
	SearchIcon,
} from "@/components/icons";

import { Logo } from "@/components/icons";
import {
	Dropdown,
	DropdownTrigger,
	DropdownMenu,
	DropdownItem,
	DropdownSection,
} from "@nextui-org/react";

import { FaArrowDown } from "react-icons/fa";
import { BiNetworkChart } from "react-icons/bi";

export const Navbar = () => {
	return (
		<NextUINavbar maxWidth="xl" shouldHideOnScroll>
			<NavbarContent className="basis-1/5 sm:basis-full" justify="start">
				<NavbarBrand as="li" className="gap-3 max-w-fit">
					<NextLink className="flex justify-start items-center gap-1" href="/">
						<BiNetworkChart />
						<p className="font-bold text-inherit">BitHire</p>
					</NextLink>
				</NavbarBrand>
				<ul className="hidden lg:flex gap-4 justify-start ml-2">
					{siteConfig.navItems.map((item) => (
						<NavbarItem key={item.href}>
							<NextLink
								className={clsx(
									linkStyles({ color: "foreground" }),
									"data-[active=true]:text-primary data-[active=true]:font-medium"
								)}
								color="foreground"
								href={item.href}
							>
								{item.label}
							</NextLink>
						</NavbarItem>
					))}
				</ul>
			</NavbarContent>

			<NavbarContent
				className="hidden sm:flex basis-1/5 sm:basis-full"
				justify="end"
			>
				<ThemeSwitch />
				<NextLink color="foreground" href="/post-offer">
					Opublikuj ofertę pracy
				</NextLink>
				<NavbarItem className="hidden md:flex">
					<Dropdown backdrop="blur">
						<DropdownTrigger>
							<Button variant="bordered" endContent={<FaArrowDown />}>
								Zaloguj się
							</Button>
						</DropdownTrigger>
						<DropdownMenu
							variant="faded"
							aria-label="Dropdown menu with description"
						>
							<DropdownSection title="Kandydat" showDivider>
								<DropdownItem description="Panel Kandydata">
									Zaloguj się
								</DropdownItem>
								<DropdownItem description="Panel Kandydata">
									Zarejestruj się
								</DropdownItem>
							</DropdownSection>
							<DropdownSection title="Pracodawca">
								<DropdownItem description="Panel Pracodawcy">
									Zaloguj się
								</DropdownItem>
							</DropdownSection>
						</DropdownMenu>
					</Dropdown>
				</NavbarItem>
			</NavbarContent>

			<NavbarContent className="sm:hidden basis-1 pl-4" justify="end">
				<ThemeSwitch />
				<NavbarMenuToggle />
			</NavbarContent>

			<NavbarMenu>
				<div className="mx-4 mt-2 flex flex-col gap-2">
					{siteConfig.navMenuItems.map((item, index) => (
						<NavbarMenuItem key={`${item}-${index}`}>
							<NextLink color="foreground" href={item.href}>
								{item.label}
							</NextLink>
						</NavbarMenuItem>
					))}
				</div>
				<Dropdown backdrop="blur">
					<DropdownTrigger>
						<Button variant="bordered" endContent={<FaArrowDown />}>
							Zaloguj się
						</Button>
					</DropdownTrigger>
					<DropdownMenu
						variant="faded"
						aria-label="Dropdown menu with description"
					>
						<DropdownSection title="Kandydat" showDivider>
							<DropdownItem description="Panel Kandydata">
								Zaloguj się
							</DropdownItem>
							<DropdownItem description="Panel Kandydata">
								Zarejestruj się
							</DropdownItem>
						</DropdownSection>
						<DropdownSection title="Pracodawca">
							<DropdownItem description="Panel Pracodawcy">
								Zaloguj się
							</DropdownItem>
						</DropdownSection>
					</DropdownMenu>
				</Dropdown>
			</NavbarMenu>
		</NextUINavbar>
	);
};
