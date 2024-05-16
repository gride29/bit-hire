"use client";

import JobSearch from "@/components/job/JobSearch";
import JobTable from "@/components/job/JobTable";
import { title } from "@/components/primitives";
import { useState } from "react";

export default function JobOffersPage() {
	const [searchText, setSearchText] = useState("");

	const handleSearch = (text: any) => {
		setSearchText(text);
	};

	return (
		<div>
			<section className="flex flex-col items-center w-full">
				<JobSearch onSearch={handleSearch} />
				<JobTable searchText={searchText} enableSorting={true} />
			</section>
		</div>
	);
}
