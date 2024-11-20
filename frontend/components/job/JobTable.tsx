"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
	Table,
	TableHeader,
	TableColumn,
	TableBody,
	TableRow,
	TableCell,
	Button,
	Pagination,
	Modal,
	ModalHeader,
	ModalBody,
	ModalFooter,
	ModalContent,
	Spinner,
} from "@nextui-org/react";
import { FaHeart } from "react-icons/fa";
import { useRouter } from "next/navigation";
import axios from "axios";
import { BiSortAlt2 } from "react-icons/bi";
import { TiSortAlphabetically } from "react-icons/ti";
import { getCookie } from "cookies-next";

const JobTable = ({ searchText, salaryRange, enableSorting }: any) => {
	const [jobs, setJobs] = useState([] as any);
	const [favorites, setFavorites] = useState<string[]>([]);
	const [page, setPage] = useState(1);
	const [sortKey, setSortKey] = useState<string | null>(null);
	const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
	const [showModal, setShowModal] = useState(false);
	const rowsPerPage = 25;
	const token = getCookie("authToken");
	const userId = getCookie("userId");

	useEffect(() => {
		const fetchJobs = async () => {
			try {
				const response = await axios.get("/v1/job-service/job/getAll");
				setJobs(response.data);
			} catch (error) {
				console.error("Error fetching job data:", error);
			}
		};

		const fetchFavorites = async () => {
			try {
				const response = await axios.get(`/v1/user/${userId}/favorites`, {
					headers: {
						Authorization: `Bearer ${token}`,
					},
				});
				setFavorites(response.data);
			} catch (error) {
				console.error("Error fetching favorite jobs:", error);
			}
		};

		fetchJobs();
		if (userId && token) {
			fetchFavorites();
		}
	}, [userId, token]);

	const headerColumns = useMemo(() => {
		return [
			{ uid: "position", name: "Stanowisko" },
			{ uid: "companyName", name: "Firma" },
			{ uid: "workMode", name: "Tryb Pracy" },
			{ uid: "location", name: "Lokalizacja" },
			{ uid: "categoryName", name: "Kategoria" },
			{ uid: "technologies", name: "Technologie" },
			{ uid: "salary", name: "Wynagrodzenie" },
			{ uid: "actions", name: "" },
		];
	}, []);

	const handleSort = (key: string) => {
		if (sortKey === key) {
			setSortOrder((prevOrder) => (prevOrder === "asc" ? "desc" : "asc"));
		} else {
			setSortKey(key);
			setSortOrder("asc");
		}
	};

	const sortedJobs = useMemo(() => {
		let sorted = [...jobs];
		if (sortKey) {
			sorted.sort((a, b) => {
				const aValue = a[sortKey] || ""; // Fallback to empty string
				const bValue = b[sortKey] || ""; // Fallback to empty string

				if (sortKey === "technologies") {
					const aTech = Array.isArray(aValue) ? aValue.join(", ") : aValue;
					const bTech = Array.isArray(bValue) ? bValue.join(", ") : bValue;
					return sortOrder === "asc"
						? aTech.localeCompare(bTech)
						: bTech.localeCompare(aTech);
				} else if (typeof aValue === "string" && typeof bValue === "string") {
					return sortOrder === "asc"
						? aValue.localeCompare(bValue)
						: bValue.localeCompare(aValue);
				} else if (sortKey === "salary") {
					const aSalary = parseInt(a.salary.replace(/\D/g, ""), 10);
					const bSalary = parseInt(b.salary.replace(/\D/g, ""), 10);
					return sortOrder === "asc" ? aSalary - bSalary : bSalary - aSalary;
				} else if (sortKey === "creationDate") {
					const aDate = new Date(a.creationDate).getTime();
					const bDate = new Date(b.creationDate).getTime();
					return sortOrder === "asc" ? aDate - bDate : bDate - aDate;
				}
				return 0;
			});
		}
		return sorted;
	}, [sortKey, sortOrder, jobs]);

	const filteredJobs = useMemo(() => {
		let filtered = sortedJobs;

		if (searchText) {
			const hasSalaryRange = searchText.includes("PLN");
			let localSalaryRange = null;

			if (hasSalaryRange) {
				localSalaryRange = searchText.match(/\d{1,3}(,\d{3})*(\.\d+)?/g);
			}

			if (hasSalaryRange && localSalaryRange && localSalaryRange.length === 2) {
				const [minSalary, maxSalary] = localSalaryRange.map((s: any) =>
					parseInt(s.replace(/\D/g, "").trim(), 10)
				);
				filtered = filtered.filter((job) => {
					const [jobMinSalary, jobMaxSalary] = job.salary
						.replace(/[^0-9-]/g, "")
						.split("-")
						.map((s: any) => parseInt(s.trim(), 10));

					return (
						(jobMinSalary <= maxSalary && jobMinSalary >= minSalary) ||
						(jobMaxSalary <= maxSalary && jobMaxSalary >= minSalary) ||
						(minSalary <= jobMinSalary && maxSalary >= jobMaxSalary)
					);
				});
			} else {
				filtered = filtered.filter((job) =>
					[
						"position",
						"companyName",
						"location",
						"categoryName",
						"technologies",
						"salary",
						"workMode",
					].some(
						(key) =>
							job[key] &&
							(typeof job[key] === "string"
								? job[key].toLowerCase().includes(searchText.toLowerCase())
								: Array.isArray(job[key]) &&
								  job[key].some((item: any) =>
										item.toLowerCase().includes(searchText.toLowerCase())
								  ))
					)
				);
			}
		}

		return filtered;
	}, [searchText, sortedJobs]);

	const pages = filteredJobs.length
		? Math.ceil(filteredJobs.length / rowsPerPage)
		: 1;

	const items = useMemo(() => {
		const start = (page - 1) * rowsPerPage;
		const end = start + rowsPerPage;
		return filteredJobs.slice(start, end);
	}, [page, rowsPerPage, filteredJobs]);

	const toggleFavorite = async (jobId: string) => {
		if (!userId || !token) {
			setShowModal(true);
			return;
		}

		try {
			if (favorites.includes(jobId)) {
				await axios.delete(`/v1/user/${userId}/favorites/${jobId}`, {
					headers: {
						Authorization: `Bearer ${token}`,
					},
				});
				setFavorites((prevFavorites) =>
					prevFavorites.filter((id) => id !== jobId)
				);
			} else {
				await axios.get(`/v1/user/${userId}/favorites/${jobId}`, {
					headers: {
						Authorization: `Bearer ${token}`,
					},
				});
				setFavorites((prevFavorites) => [...prevFavorites, jobId]);
			}
		} catch (error) {
			console.error("Error updating favorites:", error);
		}
	};

	const renderCell = (job: any, columnKey: any) => {
		const cellValue = job[columnKey];

		switch (columnKey) {
			case "position":
				return job.position;
			case "companyName":
				return (
					<div className="flex items-center space-x-2">
						<img
							src={job.companyLogo}
							alt={`${job.companyName} logo`}
							width={30}
							height={30}
							className="mr-2"
						/>
						<p className="hidden sm:block">{job.companyName}</p>
					</div>
				);
			case "location":
				return job.location;
			case "categoryName":
				return job.categoryName;
			case "technologies":
				return job.technologies.join(", ");
			case "salary":
				return job.salary;
			case "workMode":
				return job.workMode;
			case "actions":
				const isFavorite = favorites.includes(job.id);
				return (
					<Button
						className="w-1/2"
						startContent={<FaHeart color={isFavorite ? "red" : "grey"} />}
						onPress={(e) => {
							toggleFavorite(job.id);
						}}
					/>
				);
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
				initialPage={1}
				page={page}
				total={pages}
				onChange={(newPage) => setPage(newPage)}
			/>
		</div>
	);

	const router = useRouter();

	const handleRowClick = (id: number) => {
		router.push(`/job/${id}`);
	};

	return (
		<div className="w-full">
			<Table
				aria-label="Tabela ofert pracy"
				isHeaderSticky
				bottomContent={bottomContent}
				bottomContentPlacement="outside"
				selectionMode="none"
				className="py-10"
			>
				<TableHeader columns={headerColumns}>
					{headerColumns.map((column) => (
						<TableColumn
							key={column.uid}
							align={column.uid === "actions" ? "center" : "start"}
							className={column.uid === "actions" ? "w-20" : ""}
							onClick={() => {
								if (
									[
										"position",
										"companyName",
										"location",
										"categoryName",
										"workMode",
										"technologies",
										"creationDate",
										"salary",
									].includes(column.uid)
								) {
									handleSort(column.uid);
								}
							}}
						>
							<div className="flex items-center cursor-pointer">
								<p className="xs:text-xs md:text-sm">{column.name}</p>
								{[
									"position",
									"companyName",
									"location",
									"categoryName",
									"workMode",
									"technologies",
								].includes(column.uid) ? (
									<TiSortAlphabetically
										className={`ml-1 ${
											sortKey === column.uid
												? sortOrder === "asc"
													? ""
													: "rotate-180"
												: "opacity-50"
										}`}
									/>
								) : ["creationDate", "salary"].includes(column.uid) ? (
									<BiSortAlt2
										className={`ml-1 ${
											sortKey === column.uid
												? sortOrder === "asc"
													? ""
													: "rotate-180"
												: "opacity-50"
										}`}
									/>
								) : null}
							</div>
						</TableColumn>
					))}
				</TableHeader>
				<TableBody emptyContent={<Spinner size="lg" />} items={items}>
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
			<Modal
				isOpen={showModal}
				onClose={() => setShowModal(false)}
				hideCloseButton
			>
				<ModalContent>
					<ModalHeader>
						<p>Nie jesteś zalogowany</p>
					</ModalHeader>
					<ModalBody>
						<p>Aby dodawać oferty do ulubionych, musisz się zalogować.</p>
					</ModalBody>
					<ModalFooter>
						<Button onClick={() => setShowModal(false)} color="danger">
							Zamknij
						</Button>
					</ModalFooter>
				</ModalContent>
			</Modal>
		</div>
	);
};

export default JobTable;
