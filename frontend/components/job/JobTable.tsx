import React from "react";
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

const logoUrls = [
	"https://cdn.pixabay.com/photo/2021/12/14/22/29/meta-6871457_1280.png",
	"https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/1200px-Google_%22G%22_logo.svg.png",
	"https://images.ctfassets.net/4cd45et68cgf/Rx83JoRDMkYNlMC9MKzcB/2b14d5a59fc3937afd3f03191e19502d/Netflix-Symbol.png?w=700&h=456",
	"https://miro.medium.com/v2/resize:fit:1400/1*MxZpRFN3hnZrCC05s1q73A.png",
	"https://www.shutterstock.com/image-vector/amazon-initial-logo-isolated-white-600nw-2272856739.jpg",
];

const jobs = Array.from({ length: 100 }, (_, index) => ({
	id: index + 1,
	title: `Stanowisko ${index + 1}`,
	company: `Firma ${index + 1}`,
	location: index % 2 === 0 ? "Warszawa, PL" : "Zdalnie",
	technologies: "Java, Spring Boot, AWS",
	salary: "100,000 PLN - 120,000 PLN",
	logo: logoUrls[Math.floor(Math.random() * logoUrls.length)],
	remote: index % 2 !== 0,
}));

const JobTable = () => {
	const [page, setPage] = React.useState(1);
	const rowsPerPage = 25;

	const headerColumns = React.useMemo(() => {
		return [
			{ uid: "title", name: "Stanowisko" },
			{ uid: "company", name: "Firma" },
			{ uid: "location", name: "Lokalizacja" },
			{ uid: "technologies", name: "Technologie" },
			{ uid: "salary", name: "Wynagrodzenie" },
			{ uid: "actions", name: "Ulubione" },
		];
	}, []);

	const pages = Math.ceil(jobs.length / rowsPerPage);

	const items = React.useMemo(() => {
		const start = (page - 1) * rowsPerPage;
		const end = start + rowsPerPage;
		return jobs.slice(start, end);
	}, [page, rowsPerPage]);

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
			className="py-8 overflow-x-auto"
			shadow="none"
		>
			<TableHeader columns={headerColumns}>
				{(column) => (
					<TableColumn
						key={column.uid}
						align={column.uid === "actions" ? "center" : "start"}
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
