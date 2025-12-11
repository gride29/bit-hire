"use client";

import React from "react";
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
	Dropdown,
	DropdownTrigger,
	DropdownMenu,
	DropdownItem,
	DropdownSection,
} from "@nextui-org/dropdown";

import { FaArrowDown, FaUser } from "react-icons/fa";
import { BiNetworkChart } from "react-icons/bi";

import { useAuth } from "@/components/auth/AuthContext";

import { useRouter } from "next/navigation";
import { getCookie } from "cookies-next";

export default function Navbar() {
	const [isMenuOpen, setIsMenuOpen] = React.useState(false);
	const auth = useAuth();
	const authToken = auth?.authToken;
	const logout = auth?.logout;
	const isCompanyUser = auth?.isCompanyUser;
	const router = useRouter();

	const handleMenuClick = (path: string) => {
		router.push(path);
		setIsMenuOpen(false);
	};

	const handleLogout = () => {
		logout?.();
		setIsMenuOpen(false);
		router.push("/");
	};

	return (
		<NextUINavbar
			maxWidth="xl"
			isMenuOpen={isMenuOpen}
			onMenuOpenChange={setIsMenuOpen}
		>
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
				className="hidden lg:flex basis-1/5 sm:basis-full"
				justify="end"
			>
				<ThemeSwitch />
				{(!authToken || isCompanyUser) && (
					<NextLink
						color="foreground"
						href={authToken ? "/post-offer" : "/company-login"}
					>
						Opublikuj ofertę pracy
					</NextLink>
				)}
				<NavbarItem className="hidden md:flex">
					{authToken ? (
						<Dropdown backdrop="blur">
							<DropdownTrigger>
								<Button variant="flat" color="primary" endContent={<FaUser />}>
									Twój profil
								</Button>
							</DropdownTrigger>
							<DropdownMenu variant="faded" aria-label="User menu">
								{isCompanyUser ? (
									<DropdownSection>
										<DropdownItem
											key="profile"
											showDivider
											description="Zarządzanie profilem"
											onClick={() => router.push("/profile")}
										>
											Profil
										</DropdownItem>
										<DropdownItem
											key="recruiter-panel"
											showDivider
											description="Zarządzanie rekrutacjami"
											onClick={() => router.push("/recruiter-panel")}
										>
											Panel rekrutacyjny
										</DropdownItem>
										<DropdownItem
											key="logout"
											color="danger"
											className="text-danger"
											onClick={() => handleLogout()}
										>
											Wyloguj się
										</DropdownItem>
									</DropdownSection>
								) : (
									<DropdownSection>
										<DropdownItem
											key="profile"
											showDivider
											description="Zarządzanie profilem"
											onClick={() => router.push("/profile")}
										>
											Profil
										</DropdownItem>
										<DropdownItem
											key="logout"
											color="danger"
											className="text-danger"
											onClick={() => handleLogout()}
										>
											Wyloguj się
										</DropdownItem>
									</DropdownSection>
								)}
							</DropdownMenu>
						</Dropdown>
					) : (
						<Dropdown backdrop="blur">
							<DropdownTrigger>
								<Button variant="bordered" endContent={<FaArrowDown />}>
									Zaloguj się
								</Button>
							</DropdownTrigger>
							<DropdownMenu
								variant="faded"
								aria-label="Dropdown menu with description"
								className="w-60"
							>
								<DropdownItem
									description="Panel Kandydata"
									showDivider
									onClick={() => router.push("/login")}
								>
									Zaloguj się
								</DropdownItem>
								<DropdownItem
									description="Panel Pracodawcy"
									onClick={() => router.push("/company-login")}
								>
									Zaloguj się
								</DropdownItem>
							</DropdownMenu>
						</Dropdown>
					)}
				</NavbarItem>
			</NavbarContent>

			<NavbarContent className="lg:hidden basis-1 pl-4" justify="end">
				<ThemeSwitch />
				<NavbarMenuToggle />
			</NavbarContent>

			<NavbarMenu>
				<div className="mx-4 mt-2 mb-4 flex flex-col gap-3">
					{siteConfig.navMenuItems.map((item, index) => (
						<NavbarMenuItem key={`${item}-${index}`}>
							<NextLink
								color="foreground"
								href={item.href}
								onClick={() => setIsMenuOpen(false)}
							>
								{item.label}
							</NextLink>
						</NavbarMenuItem>
					))}
				</div>

				<div className="w-full">
					{authToken ? (
						<Dropdown backdrop="blur">
							<DropdownTrigger className="w-full">
								<Button variant="flat" color="primary" endContent={<FaUser />}>
									Twój profil
								</Button>
							</DropdownTrigger>
							<DropdownMenu variant="faded" aria-label="User menu">
								{isCompanyUser ? (
									<DropdownSection>
										<DropdownItem
											key="profile"
											showDivider
											description="Zarządzanie profilem"
											onClick={() => router.push("/profile")}
										>
											Profil
										</DropdownItem>
										<DropdownItem
											key="recruiter-panel"
											showDivider
											description="Zarządzanie rekrutacjami"
											onClick={() => router.push("/recruiter-panel")}
										>
											Panel rekrutacyjny
										</DropdownItem>
										<DropdownItem
											key="logout"
											color="danger"
											className="text-danger"
											onClick={() => handleLogout()}
										>
											Wyloguj się
										</DropdownItem>
									</DropdownSection>
								) : (
									<DropdownSection>
										<DropdownItem
											key="profile"
											showDivider
											description="Zarządzanie profilem"
											onClick={() => router.push("/profile")}
										>
											Profil
										</DropdownItem>
										<DropdownItem
											key="logout"
											color="danger"
											className="text-danger"
											onClick={() => handleLogout()}
										>
											Wyloguj się
										</DropdownItem>
									</DropdownSection>
								)}
							</DropdownMenu>
						</Dropdown>
					) : (
						<Dropdown backdrop="blur">
							<DropdownTrigger className="w-full">
								<Button
									variant="bordered"
									className="w-full"
									endContent={<FaArrowDown />}
								>
									Zaloguj się
								</Button>
							</DropdownTrigger>
							<DropdownMenu
								variant="faded"
								aria-label="Dropdown menu with description"
								className="w-64"
							>
								<DropdownItem
									description="Panel Kandydata"
									showDivider
									onClick={() => handleMenuClick("/login")}
								>
									Zaloguj się
								</DropdownItem>
								<DropdownItem
									description="Panel Pracodawcy"
									onClick={() => handleMenuClick("/company-login")}
								>
									Zaloguj się
								</DropdownItem>
							</DropdownMenu>
						</Dropdown>
					)}
				</div>
			</NavbarMenu>
		</NextUINavbar>
	);
}
