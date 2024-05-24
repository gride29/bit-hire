import { Divider } from "@nextui-org/divider";
import { Button } from "@nextui-org/button";
import { Link } from "@nextui-org/react";
import { FaGithub } from "react-icons/fa";
import NextLink from "next/link";

export default function Footer() {
	return (
		<footer className="">
			<div className="max-w-screen-xl mx-auto px-4 md:px-8">
				<Divider />
				<div className="flex justify-between items-center py-10">
					<div className="flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-4">
						<Link href="/terms">Polityka prywatności</Link>
						<Link href="/careers">Regulamin</Link>
						<Link href="/contact">Kontakt</Link>
					</div>
					<NextLink href="https://github.com/gride29">
						<div className="flex items-center space-x-2 cursor-pointer">
							<FaGithub size={20} />
							<p className="font-medium">BitHire 2024</p>
						</div>
					</NextLink>
				</div>
			</div>
		</footer>
	);
}
