"use client";

import { Link } from "@nextui-org/link";
import { Snippet } from "@nextui-org/snippet";
import { Code } from "@nextui-org/code";
import { button as buttonStyles } from "@nextui-org/theme";
import { siteConfig } from "@/config/site";
import { title, subtitle } from "@/components/primitives";
import { GithubIcon } from "@/components/icons";
import JobTable from "@/components/JobTable";
import {
	Table,
	TableHeader,
	TableColumn,
	TableBody,
	TableRow,
	TableCell,
} from "@nextui-org/react";

export default function Home() {
	return (
		<div>
			<section className="flex flex-col items-center justify-center gap-4 py-8 md:py-10">
				<div className="inline-block max-w-lg text-center justify-center">
					<h1 className={title()}>Witaj na &nbsp;</h1>
					<h1 className={title({ color: "violet" })}>najlepszej&nbsp;</h1>
					<br />
					<h1 className={title()}>stronie z ofertami pracy.</h1>
				</div>
			</section>
			<section className="flex flex-col items-center justify-center gap-4 py-8 md:py-10">
				<JobTable />
			</section>
		</div>
	);
}
