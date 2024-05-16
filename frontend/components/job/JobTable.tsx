import React, { useMemo } from "react";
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

const JobTable = ({ searchText }: any) => {
	const [page, setPage] = React.useState(1);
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

	const filteredJobs = useMemo(() => {
		if (!searchText) return jobs;
		return jobs.filter((job: any) =>
			["title", "company", "location", "technologies", "salary"].some((key) =>
				job[key].toLowerCase().includes(searchText.toLowerCase())
			)
		);
	}, [searchText]);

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
				return job.salary;
			case "actions":
				return <Button className="w-full" startContent={<FaHeart />} />;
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
	);
};

export default JobTable;
