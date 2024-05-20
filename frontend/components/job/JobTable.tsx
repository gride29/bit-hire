import React, { useMemo, useState } from "react";
import {
	Table,
	TableHeader,
	TableColumn,
	TableBody,
	TableRow,
	TableCell,
	Button,
	Pagination,
} from "@nextui-org/react";
import { FaHeart } from "react-icons/fa";
import { useRouter } from "next/navigation";
import { jobs } from "./data";
import { BiSortAlt2 } from "react-icons/bi";
import { TiSortAlphabetically } from "react-icons/ti";

const JobTable = ({ searchText, enableSorting }: any) => {
	const [page, setPage] = useState(1);
	const [sortKey, setSortKey] = useState<string | null>(null);
	const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
	const rowsPerPage = 25;

	const headerColumns = useMemo(() => {
		return [
			{ uid: "title", name: "Stanowisko" },
			{ uid: "company", name: "Firma" },
			{ uid: "location", name: "Lokalizacja" },
			{ uid: "technologies", name: "Technologie" },
			{ uid: "salary", name: "Wynagrodzenie" },
			{ uid: "actions", name: "" },
		];
	}, []);

	const handleSort = (key: string) => {
		setSortKey(key);
		setSortOrder((prevOrder) => (prevOrder === "asc" ? "desc" : "asc"));
	};

	const sortedJobs = useMemo(() => {
		let sorted = [...jobs];
		if (sortKey) {
			sorted.sort((a, b) => {
				if (sortKey === "salary") {
					const aSalary = a.salaryMin;
					const bSalary = b.salaryMin;
					return sortOrder === "asc" ? aSalary - bSalary : bSalary - aSalary;
				} else if (sortKey === "creationDate") {
					const aDate = new Date(a.creationDate).getTime();
					const bDate = new Date(b.creationDate).getTime();
					return sortOrder === "asc" ? aDate - bDate : bDate - aDate;
				} else if (sortKey === "title" || sortKey === "company") {
					return sortOrder === "asc"
						? a[sortKey].localeCompare(b[sortKey])
						: b[sortKey].localeCompare(a[sortKey]);
				}
				return 0;
			});
		}
		return sorted;
	}, [sortKey, sortOrder]);

	const filteredJobs = useMemo(() => {
		let filtered = sortedJobs;
		if (searchText) {
			const salaryMatch = searchText.match(
				/(\d{1,3}( \d{3})*) PLN - (\d{1,3}( \d{3})*) PLN/
			);
			if (salaryMatch) {
				const minSalary = parseInt(salaryMatch[1].replace(/\s/g, ""), 10);
				const maxSalary = parseInt(salaryMatch[3].replace(/\s/g, ""), 10);
				filtered = filtered.filter(
					(job) => job.salaryMin >= minSalary && job.salaryMax <= maxSalary
				);
			} else {
				filtered = filtered.filter((job: any) =>
					["title", "company", "location", "technologies", "salary"].some(
						(key) => job[key].toLowerCase().includes(searchText.toLowerCase())
					)
				);
			}
		}
		return filtered;
	}, [searchText, sortedJobs]);

	const pages = Math.ceil(filteredJobs.length / rowsPerPage);

	const items = useMemo(() => {
		const start = (page - 1) * rowsPerPage;
		const end = start + rowsPerPage;
		return filteredJobs.slice(start, end);
	}, [page, rowsPerPage, filteredJobs]);

	const renderCell = (job: any, columnKey: any) => {
		const cellValue = job[columnKey];

		switch (columnKey) {
			case "title":
				return job.title;
			case "company":
				return (
					<div className="flex items-center space-x-2">
						<img
							src={job.logo}
							alt={`${job.company} logo`}
							width={30}
							height={30}
							className="mr-2"
						/>
						<p className="hidden sm:block">{job.company}</p>
					</div>
				);
			case "location":
				return job.remote ? "Zdalnie" : job.location;
			case "technologies":
				return job.technologies;
			case "salary":
				return `${job.salaryMin.toLocaleString(
					"pl-PL"
				)} PLN - ${job.salaryMax.toLocaleString("pl-PL")} PLN`;
			case "actions":
				return <Button className="w-1/2" startContent={<FaHeart />} />;
			default:
				return cellValue;
		}
	};

	const bottomContent = (
		<div className="py-2 px-2 flex justify-center items-center">
			<Pagination
				isCompact
				showControls
				showShadow
				color="primary"
				page={page}
				total={pages}
				onChange={setPage}
			/>
		</div>
	);

	const router = useRouter();

	const handleRowClick = (id: number) => {
		router.push(`/job/${id}`);
	};

	return (
		<div className="w-full">
			{enableSorting && (
				<div className="flex justify-center mt-8 flex-col space-y-2 sm:flex-row sm:space-x-4 sm:space-y-0 sm:items-center">
					<Button variant="flat" onClick={() => handleSort("title")}>
						Nazwa Oferty
						<TiSortAlphabetically className="ml-1" />
					</Button>
					<Button variant="flat" onClick={() => handleSort("company")}>
						Nazwa Firmy
						<TiSortAlphabetically className="ml-1" />
					</Button>
					<Button variant="flat" onClick={() => handleSort("creationDate")}>
						Data Publikacji
						<BiSortAlt2 className="ml-1" />
					</Button>
					<Button variant="flat" onClick={() => handleSort("salary")}>
						Wynagrodzenie
						<BiSortAlt2 className="ml-1" />
					</Button>
				</div>
			)}
			<Table
				aria-label="Tabela ofert pracy"
				isHeaderSticky
				bottomContent={bottomContent}
				bottomContentPlacement="outside"
				selectionMode="none"
				className="py-8"
			>
				<TableHeader columns={headerColumns}>
					{(column) => (
						<TableColumn
							key={column.uid}
							align={column.uid === "actions" ? "center" : "start"}
							className={column.uid === "actions" ? "w-20" : ""}
						>
							<p className="xs:text-xs md:text-sm">{column.name}</p>
						</TableColumn>
					)}
				</TableHeader>
				<TableBody emptyContent={"Brak ofert"} items={items}>
					{items.map((item) => (
						<TableRow
							key={item.id}
							onClick={() => handleRowClick(item.id)}
							className="cursor-pointer"
						>
							{headerColumns.map((column) => (
								<TableCell key={column.uid} className="xs:text-xs md:text-sm">
									{renderCell(item, column.uid)}
								</TableCell>
							))}
						</TableRow>
					))}
				</TableBody>
			</Table>
		</div>
	);
};

export default JobTable;
