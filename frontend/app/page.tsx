"use client";

import { Link } from "@nextui-org/link";
import { Snippet } from "@nextui-org/snippet";
import { Code } from "@nextui-org/code";
import { button as buttonStyles } from "@nextui-org/theme";
import { siteConfig } from "@/config/site";
import { title, subtitle } from "@/components/primitives";
import { GithubIcon } from "@/components/icons";
import JobTable from "../components/job/JobTable";
import {
	Table,
	TableHeader,
	TableColumn,
	TableBody,
	TableRow,
	TableCell,
} from "@nextui-org/react";
import JobSearch from "@/components/job/JobSearch";
import { useState } from "react";

interface ActiveFilters {
	locations: string[];
	categories: string[];
	technologies: string[];
	workModes: string[];
	jobTypes: string[];
	specializations: string[];
	salaryRange: [number, number];
}

export default function Home() {
	const [searchText, setSearchText] = useState("");
	const [filters, setFilters] = useState<ActiveFilters>({
		locations: [],
		categories: [],
		technologies: [],
		workModes: [],
		jobTypes: [],
		specializations: [],
		salaryRange: [0, 50000],
	});

	const handleSearch = (text: string, newFilters: ActiveFilters) => {
		console.log("Search triggered with:", { text, newFilters });
		setSearchText(text);
		setFilters(newFilters);
	};

	return (
		<div>
			<section className="flex flex-col items-center justify-center gap-4 pt-4 pb-8">
				<div className="inline-block max-w-lg text-center justify-center">
					<h1 className={title()}>Rozwiń swoją&nbsp;</h1>
					<h1 className={title({ color: "blue" })}>karierę&nbsp;</h1>
					<br />
					<h1 className={title()}>z najlepszymi ofertami.</h1>
				</div>
			</section>
			<section className="flex flex-col items-center w-full">
				<JobSearch onSearch={handleSearch} />
				<JobTable
					searchText={searchText}
					filters={filters}
					enableSorting={true}
				/>
			</section>
		</div>
	);
}
