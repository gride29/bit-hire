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
import { Job, ActiveFilters } from "@/types";
import { handleError } from "@/utils/errorHandler";

interface JobTableProps {
	searchText: string;
	filters?: ActiveFilters;
	enableSorting?: boolean;
}

interface JobsResponse {
	content: Job[];
	totalPages: number;
}

const defaultFilters: ActiveFilters = {
	specializations: [],
	technologies: [],
	workModes: [],
	jobTypes: [],
	salaryRange: [0, 50000],
	categories: [],
	locations: [],
};

const JobTable = ({
	searchText,
	filters = defaultFilters,
	enableSorting = true,
}: JobTableProps) => {
	const [jobs, setJobs] = useState<JobsResponse | null>(null);
	const [favorites, setFavorites] = useState<string[]>([]);
	const [page, setPage] = useState(1);
	const [loading, setLoading] = useState(false);
	const [sortKey, setSortKey] = useState<string>("creationTimestamp");
	const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
	const [showModal, setShowModal] = useState(false);
	const [needsRefresh, setNeedsRefresh] = useState(true);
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

	const fetchJobs = async () => {
		if (loading) return;

		setLoading(true);
		try {
			const payload = {
				page: page - 1,
				size: rowsPerPage,
				sortBy: sortKey,
				sortDir: sortOrder,
				categories:
					filters?.categories && filters.categories.length > 0
						? filters.categories
						: null,
				locations:
					filters?.locations && filters.locations.length > 0
						? filters.locations
						: null,
				technologies:
					filters?.technologies?.length > 0 ? filters.technologies : null,
				workModes: filters?.workModes?.length > 0 ? filters.workModes : null,
				jobTypes: filters?.jobTypes?.length > 0 ? filters.jobTypes : null,
				specializations:
					filters?.specializations?.length > 0 ? filters.specializations : null,
				salaryMin:
					filters?.salaryRange?.[0] !== undefined
						? filters.salaryRange[0]
						: null,
				salaryMax:
					filters?.salaryRange?.[1] !== undefined
						? filters.salaryRange[1]
						: null,
				searchTerm: searchText || null,
			};

			const response = await axios.post(`/v1/job-service/job/filter`, payload);

			if (response.data) {
				setJobs(response.data);
			}
		} catch (error) {
			handleError(error, "fetchJobs");
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		setNeedsRefresh(true);
	}, [page, sortKey, sortOrder, searchText, filters]);

	useEffect(() => {
		if (needsRefresh) {
			fetchJobs();
			setNeedsRefresh(false);
		}
	}, [needsRefresh]);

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
				handleError(error, "fetchFavoriteJobs");
			}
		};

		if (userId && token) {
			fetchFavorites();
		}
	}, [userId, token]);

	const handleSortChange = (column: string) => {
		if (sortKey === column) {
			setSortOrder(sortOrder === "asc" ? "desc" : "asc");
		} else {
			setSortKey(column);
			setSortOrder("asc");
		}
		setNeedsRefresh(true);
	};

	const handlePageChange = (newPage: number) => {
		setPage(newPage);
	};

	const filteredJobs = useMemo(() => {
		return jobs?.content || [];
	}, [jobs?.content]);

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
			handleError(error, "default");
		}
	};

	const renderCell = (job: Job, columnKey: string) => {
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
				return job.technologies?.join(", ") || "";
			case "salary":
				if (job.salaryMin && job.salaryMax) {
					return `${job.salaryMin.toLocaleString()} - ${job.salaryMax.toLocaleString()} PLN`;
				} else if (job.salaryMin) {
					return `od ${job.salaryMin.toLocaleString()} PLN`;
				} else if (job.salaryMax) {
					return `do ${job.salaryMax.toLocaleString()} PLN`;
				}
				return "Nie podano";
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
				total={jobs?.totalPages || 1}
				onChange={handlePageChange}
			/>
		</div>
	);

	const router = useRouter();

	const handleRowClick = (id: string) => {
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
					emptyContent={
						loading || !jobs ? (
							<Spinner size="lg" />
						) : jobs.content.length === 0 ? (
							"Brak ofert pracy"
						) : null
					}
					items={items}
				>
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
