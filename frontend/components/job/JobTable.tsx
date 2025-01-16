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
import { useRouter, useSearchParams } from "next/navigation";
import axios from "axios";
import { BiSortAlt2 } from "react-icons/bi";
import { TiSortAlphabetically } from "react-icons/ti";
import { getCookie } from "cookies-next";

const JobTable = ({ searchText, salaryRange, enableSorting }: any) => {
	const [jobs, setJobs] = useState<any>({ content: [], totalPages: 0 });
	const [favorites, setFavorites] = useState<string[]>([]);
	const [page, setPage] = useState(1);
	const [loading, setLoading] = useState(true);
	const [sortKey, setSortKey] = useState<string>("creationTimestamp");
	const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
	const [showModal, setShowModal] = useState(false);
	const rowsPerPage = 10;
	const token = getCookie("authToken");
	const userId = getCookie("userId");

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

	const fetchJobs = async (pageNumber: number) => {
		setLoading(true);
		try {
			let response;

			// If there's a search text or salary range, use filter endpoint
			if (searchText || salaryRange) {
				response = await axios.get("/v1/job-service/job/filter", {
					params: {
						page: pageNumber - 1,
						size: rowsPerPage,
						sortBy: sortKey,
						sortDir: sortOrder,
						searchTerm: searchText,
						salaryMin: salaryRange?.min,
						salaryMax: salaryRange?.max,
					},
				});
			} else {
				// Otherwise use getAll endpoint with sorting
				response = await axios.get("/v1/job-service/job/getAll", {
					params: {
						page: pageNumber - 1,
						size: rowsPerPage,
						sortBy: sortKey,
						sortDir: sortOrder,
					},
				});
			}

			if (response.data) {
				setJobs(response.data);
			}
		} catch (error) {
			console.error("Error fetching jobs:", error);
		} finally {
			setLoading(false);
		}
	};

	const handleSortChange = (key: string) => {
		if (sortKey === key) {
			setSortOrder(sortOrder === "asc" ? "desc" : "asc");
		} else {
			setSortKey(key);
			setSortOrder("desc");
		}
	};

	useEffect(() => {
		fetchJobs(page);
	}, [page, searchText, salaryRange, sortKey, sortOrder]);

	useEffect(() => {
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

		if (userId && token) {
			fetchFavorites();
		}
	}, [userId, token]);

	const sortedJobs = useMemo(() => {
		let sorted = [...(jobs.content || [])];
		if (sortKey) {
			sorted.sort((a, b) => {
				const aValue = a[sortKey] || "";
				const bValue = b[sortKey] || "";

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
		return jobs.content || [];
	}, [jobs.content]);

	const items = useMemo(() => {
		return filteredJobs;
	}, [filteredJobs]);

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
				page={page}
				total={jobs.totalPages || 1}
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
									handleSortChange(column.uid);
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
				<TableBody
					emptyContent={loading ? <Spinner size="lg" /> : "Brak ofert pracy"}
					items={items}
				>
					{items.map((item: any) => (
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
