"use client";

import React, { useEffect, useState } from "react";
import {
	Card,
	Avatar,
	CardHeader,
	CardBody,
	Input,
	Button,
	Table,
	TableHeader,
	TableColumn,
	TableBody,
	TableRow,
	TableCell,
	Modal,
	ModalContent,
	ModalHeader,
	ModalBody,
	ModalFooter,
	Divider,
	Dropdown,
	DropdownMenu,
	DropdownItem,
	DropdownTrigger,
	Spinner,
	Slider,
	Select,
	SelectItem,
} from "@nextui-org/react";
import axios from "axios";
import { getCookie } from "cookies-next";
import { useRouter } from "next/navigation";
import { FaTrash, FaEdit } from "react-icons/fa";
import { title } from "@/components/primitives";
import { statusTranslations } from "@/components/submission/util/statusTranslations";
import { useAuth } from "@/components/auth/AuthContext";

const CompanyPanel = () => {
	const [userData, setUserData] = useState(null as any);
	const [publishedJobs, setPublishedJobs] = useState([] as any[]);
	const [submissions, setSubmissions] = useState([] as any[]);
	const [selectedJob, setSelectedJob] = useState({
		id: "",
		position: "",
		workMode: "",
		location: "",
		jobType: "",
		workingHours: "",
		salaryMin: 0,
		salaryMax: 0,
		responsibilities: "",
		requirements: "",
		aboutProject: "",
		categoryId: "",
		categoryName: "",
		specializations: [] as string[],
		technologies: [] as string[],
		benefits: [] as string[],
	});
	const [isEditModalVisible, setIsEditModalVisible] = useState(false);
	const [selectedStatus, setSelectedStatus] = useState("");
	const [isLoadingPublishedJobs, setIsLoadingPublishedJobs] = useState(true);
	const [isLoadingSubmissions, setIsLoadingSubmissions] = useState(true);
	const [salaryRange, setSalaryRange] = useState<[number, number]>([
		12000, 18000,
	]);
	const [categories, setCategories] = useState<{ id: string; name: string }[]>(
		[]
	);
	const token = getCookie("authToken");
	const username = getCookie("username");
	const router = useRouter();
	const { isCompanyUser }: any = useAuth();

	const workModes = ["Stacjonarny", "Hybrydowy", "Zdalny"];
	const jobTypes = ["Umowa o pracę", "Umowa zlecenie", "Umowa o dzieło", "B2B"];
	const workingHours = ["Pełny etat", "Część etatu"];
	const specializations = [
		"Backend",
		"Frontend",
		"Fullstack",
		"DevOps",
		"Data Science",
		"Machine Learning",
		"PowerBI",
		"Cybersecurity",
		"Mobile Development",
		"UI/UX Design",
	];
	const technologies = [
		"Java",
		"Python",
		"JavaScript",
		"React",
		"Node.js",
		"C#",
		"SQL",
		"Kotlin",
		"TypeScript",
		"Angular",
		"Vue.js",
		"Ruby",
		"PHP",
		"Go",
		"Swift",
		"Rust",
	];
	const benefits = [
		"Ubezpieczenie zdrowotne",
		"Elastyczne godziny pracy",
		"Praca zdalna",
		"Karnet na siłownię",
		"Wyjazdy integracyjne",
	];

	useEffect(() => {
		const fetchUserData = async () => {
			try {
				const response = await axios.get(
					`/v1/user/getUserByUsername/${username}`,
					{
						headers: {
							Authorization: `Bearer ${token}`,
						},
					}
				);
				const userData = await axios.get(
					`/v1/user/getUserById/${response.data.id}`,
					{
						headers: {
							Authorization: `Bearer ${token}`,
						},
					}
				);
				setUserData(userData.data);
				await fetchPublishedJobs(userData.data.id);
				await fetchJobSubmissions(userData.data.id);
			} catch (error) {
				console.error("Error fetching user data:", error);
			}
		};

		if (username) {
			fetchUserData();
		}
	}, [username]);

	const fetchPublishedJobs = async (userId: string) => {
		try {
			setIsLoadingPublishedJobs(true);
			const response = await axios.get(
				`/v1/job-service/job/getJobsByUserId/${userId}`,
				{
					headers: {
						Authorization: `Bearer ${token}`,
					},
				}
			);
			setPublishedJobs(response.data);
		} catch (error) {
			console.error("Error fetching published jobs:", error);
		} finally {
			setIsLoadingPublishedJobs(false);
		}
	};

	const fetchJobSubmissions = async (userId: string) => {
		try {
			setIsLoadingSubmissions(true);
			const response = await axios.get(
				`/v1/job-service/submission/getSubmissionsByCompanyId/${userId}`,
				{
					headers: {
						Authorization: `Bearer ${token}`,
					},
				}
			);
			const submissionsWithDetails = await Promise.all(
				response.data.map(async (submission: any) => {
					const jobResponse = await axios.get(
						`/v1/job-service/job/getJobById/${submission.jobId}`,
						{
							headers: {
								Authorization: `Bearer ${token}`,
							},
						}
					);
					const jobDetails = jobResponse.data;
					return {
						...submission,
						jobTitle: jobDetails.position,
						companyName: jobDetails.companyName,
						salary: jobDetails.salary,
					};
				})
			);
			// Sort submissions by creationTimestamp
			submissionsWithDetails.sort(
				(a, b) =>
					new Date(a.creationTimestamp).getTime() -
					new Date(b.creationTimestamp).getTime()
			);
			setSubmissions(submissionsWithDetails);
		} catch (error) {
			console.log(error);
			console.error("Error fetching job submissions:", error);
		} finally {
			setIsLoadingSubmissions(false);
		}
	};

	const handleDeleteSubmission = async (submissionId: string) => {
		try {
			// Sprawdź czy submission ma przypisane zadanie używając właściwego endpointu
			const taskResponse = await axios.get(
				`/v1/job-service/task/submission/${submissionId}`,
				{
					headers: {
						Authorization: `Bearer ${token}`,
					},
				}
			);

			// Jeśli znaleziono zadanie dla tego submission
			if (taskResponse.data) {
				// Usuń powiązanie task-submission
				await axios.delete(
					`/v1/job-service/task/${taskResponse.data.id}/removeSubmission/${submissionId}`,
					{
						headers: {
							Authorization: `Bearer ${token}`,
						},
					}
				);
			}

			// Teraz możemy bezpiecznie usunąć submission
			await axios.delete(
				`/v1/job-service/submission/deleteSubmissionById/${submissionId}`,
				{
					headers: {
						Authorization: `Bearer ${token}`,
					},
				}
			);

			setSubmissions((prevSubmissions) =>
				prevSubmissions.filter((submission) => submission.id !== submissionId)
			);
		} catch (error) {
			console.error("Error deleting submission:", error);
		}
	};

	const handleDeleteJob = async (jobId: string) => {
		try {
			await axios.delete(`/v1/job-service/job/deleteJobById/${jobId}`, {
				headers: {
					Authorization: `Bearer ${token}`,
				},
			});
			setPublishedJobs((prevJobs) =>
				prevJobs.filter((job) => job.id !== jobId)
			);
		} catch (error) {
			console.error("Error deleting job:", error);
		}
	};

	const handleEditJob = (job: any) => {
		setSelectedJob(job);
		setIsEditModalVisible(true);
	};

	const handleInputChange = (e: any) => {
		const { name, value } = e.target;

		setSelectedJob((prevJob: any) => ({
			...prevJob,
			[name]:
				name === "specializations" ||
				name === "technologies" ||
				name === "benefits"
					? value.split(",").map((item: string) => item.trim())
					: value,
		}));
	};

	const handleSalaryChange = (value: [number, number]) => {
		setSalaryRange(value);
		setSelectedJob((prevJob: any) => ({
			...prevJob,
			salaryMin: value[0],
			salaryMax: value[1],
		}));
	};

	const handleSaveJob = async () => {
		try {
			await axios.put(`/v1/job-service/job/update`, selectedJob, {
				headers: {
					Authorization: `Bearer ${token}`,
				},
			});
			setIsEditModalVisible(false);
			fetchPublishedJobs(userData.id);
		} catch (error) {
			console.error("Error updating job:", error);
		}
	};

	const handleStatusChange = async (submissionId: string, status: string) => {
		try {
			await axios.put(
				`/v1/job-service/submission/updateStatus/${submissionId}?status=${status}`,
				{},
				{
					headers: {
						Authorization: `Bearer ${token}`,
					},
				}
			);
			fetchJobSubmissions(userData.id);
		} catch (error) {
			console.error("Error updating submission status:", error);
		}
	};

	const handleJobRowClick = (id: string) => {
		router.push(`/job/${id}`);
	};

	const handleSubmissionRowClick = (id: string) => {
		router.push(`/submission/${id}`);
	};

	const fetchCategories = async () => {
		try {
			const response = await axios.get("/v1/job-service/category/getAll", {
				headers: {
					Authorization: `Bearer ${token}`,
				},
			});
			setCategories(response.data);
		} catch (error) {
			console.error("Error fetching categories:", error);
		}
	};

	useEffect(() => {
		if (token) {
			fetchCategories();
		}
	}, [token]);

	if (!token || !isCompanyUser || !userData) {
		return (
			<div className="flex items-center justify-center min-h-screen">
				<Spinner size="lg" />
			</div>
		);
	}

	return (
		<>
			<Modal
				isOpen={isEditModalVisible}
				onClose={() => setIsEditModalVisible(false)}
				placement="top"
				size="3xl"
				hideCloseButton
			>
				<ModalContent className="max-h-[90vh] overflow-y-auto">
					<ModalHeader>
						<h2 className="text-xl font-bold">Edytuj Ofertę Pracy</h2>
					</ModalHeader>
					<ModalBody>
						<div className="grid grid-cols-2 gap-4">
							<Input
								label="Stanowisko"
								name="position"
								value={selectedJob.position}
								onChange={handleInputChange}
							/>
							<Select
								label="Kategoria"
								selectedKeys={[selectedJob.categoryName]}
								onChange={(e) => {
									const selectedCategory = categories.find(
										(cat) => cat.name === e.target.value
									);
									setSelectedJob((prev) => ({
										...prev,
										categoryName: e.target.value,
										categoryId: selectedCategory?.id || "",
									}));
								}}
							>
								{categories.map((category) => (
									<SelectItem key={category.name} value={category.name}>
										{category.name}
									</SelectItem>
								))}
							</Select>
							<Select
								label="Tryb Pracy"
								selectedKeys={[selectedJob.workMode]}
								onChange={(e) => {
									setSelectedJob((prev) => ({
										...prev,
										workMode: e.target.value,
									}));
								}}
							>
								{workModes.map((mode) => (
									<SelectItem key={mode} value={mode}>
										{mode}
									</SelectItem>
								))}
							</Select>
							<Input
								label="Lokalizacja"
								name="location"
								value={selectedJob.location}
								onChange={handleInputChange}
							/>
							<Select
								label="Rodzaj Umowy"
								selectedKeys={[selectedJob.jobType]}
								onChange={(e) => {
									setSelectedJob((prev) => ({
										...prev,
										jobType: e.target.value,
									}));
								}}
							>
								{jobTypes.map((type) => (
									<SelectItem key={type} value={type}>
										{type}
									</SelectItem>
								))}
							</Select>
							<Select
								label="Wymiar Pracy"
								selectedKeys={[selectedJob.workingHours]}
								onChange={(e) => {
									setSelectedJob((prev) => ({
										...prev,
										workingHours: e.target.value,
									}));
								}}
							>
								{workingHours.map((hours) => (
									<SelectItem key={hours} value={hours}>
										{hours}
									</SelectItem>
								))}
							</Select>
							<div className="col-span-2">
								<label className="block mb-2 text-sm font-medium text-gray-900">
									Wynagrodzenie
								</label>
								<Slider
									aria-label="Suwak wynagrodzenia"
									step={500}
									minValue={0}
									maxValue={50000}
									value={[
										selectedJob.salaryMin || 0,
										selectedJob.salaryMax || 0,
									]}
									onChange={(value: any) => handleSalaryChange(value)}
									className="w-full"
								/>
								<div className="flex justify-between mt-2">
									<span>{selectedJob.salaryMin?.toLocaleString()} PLN</span>
									<span>{selectedJob.salaryMax?.toLocaleString()} PLN</span>
								</div>
							</div>
							<div className="col-span-2">
								<Input
									label="Obowiązki"
									name="responsibilities"
									value={selectedJob.responsibilities}
									onChange={handleInputChange}
								/>
							</div>
							<div className="col-span-2">
								<Input
									label="Wymagania"
									name="requirements"
									value={selectedJob.requirements}
									onChange={handleInputChange}
								/>
							</div>
							<div className="col-span-2">
								<Input
									label="Opis Projektu"
									name="aboutProject"
									value={selectedJob.aboutProject}
									onChange={handleInputChange}
								/>
							</div>
							<Select
								label="Specjalizacje"
								selectionMode="multiple"
								selectedKeys={new Set(selectedJob.specializations)}
								onChange={(e) => {
									setSelectedJob((prev) => ({
										...prev,
										specializations: Array.from(
											new Set(e.target.value.split(","))
										),
									}));
								}}
							>
								{specializations.map((spec) => (
									<SelectItem key={spec} value={spec}>
										{spec}
									</SelectItem>
								))}
							</Select>
							<Select
								label="Technologie"
								selectionMode="multiple"
								selectedKeys={new Set(selectedJob.technologies)}
								onChange={(e) => {
									setSelectedJob((prev) => ({
										...prev,
										technologies: Array.from(
											new Set(e.target.value.split(","))
										),
									}));
								}}
							>
								{technologies.map((tech) => (
									<SelectItem key={tech} value={tech}>
										{tech}
									</SelectItem>
								))}
							</Select>
							<div className="col-span-2">
								<Select
									label="Benefity"
									selectionMode="multiple"
									selectedKeys={new Set(selectedJob.benefits)}
									onChange={(e) => {
										setSelectedJob((prev) => ({
											...prev,
											benefits: Array.from(new Set(e.target.value.split(","))),
										}));
									}}
								>
									{benefits.map((benefit) => (
										<SelectItem key={benefit} value={benefit}>
											{benefit}
										</SelectItem>
									))}
								</Select>
							</div>
						</div>
					</ModalBody>
					<ModalFooter>
						<Button
							variant="flat"
							color="danger"
							onClick={() => setIsEditModalVisible(false)}
						>
							Anuluj
						</Button>
						<Button variant="flat" color="primary" onClick={handleSaveJob}>
							Zapisz
						</Button>
					</ModalFooter>
				</ModalContent>
			</Modal>
			<Card className="p-6 mt-4 mb-20">
				<CardHeader className="flex flex-row justify-between mb-2">
					<div className="ml-1.5">
						<h1 className={title()}>Panel rekrutera</h1>
					</div>
					<div className="flex items-center space-x-4 mt-2">
						{userData.userDetails?.profilePicture && (
							<Avatar
								src={userData.userDetails.profilePicture}
								alt="Profile Picture"
								size="lg"
							/>
						)}
						<div>
							<div className="flex items-center">
								<p className="font-bold">Nazwa użytkownika:&nbsp;</p>
								<p>{userData.username}</p>
							</div>
							<div className="flex items-center">
								<p className="font-bold">Email:&nbsp;</p>
								<p>{userData.email}</p>
							</div>
						</div>
					</div>
				</CardHeader>
				<CardBody>
					<Divider className="mb-6" />
					<h2 className="text-2xl font-bold ml-1.5">
						Opublikowane Oferty Pracy
					</h2>
					{isLoadingPublishedJobs ? (
						<Spinner size="lg" />
					) : publishedJobs.length === 0 ? (
						<p className="mt-2">Brak opublikowanych ofert pracy</p>
					) : (
						<Table className="mt-4" aria-label="Opublikowane Oferty Pracy">
							<TableHeader>
								<TableColumn>Stanowisko</TableColumn>
								<TableColumn>Firma</TableColumn>
								<TableColumn>Tryb Pracy</TableColumn>
								<TableColumn>Wynagrodzenie</TableColumn>
								<TableColumn>Kategoria</TableColumn>
								<TableColumn>Lokalizacja</TableColumn>
								<TableColumn>Technologie</TableColumn>
								<TableColumn>&nbsp;</TableColumn>
							</TableHeader>
							<TableBody>
								{publishedJobs.map((job) => (
									<TableRow
										key={job.id}
										className="cursor-pointer"
										onClick={() => handleJobRowClick(job.id)}
									>
										<TableCell>{job.position}</TableCell>
										<TableCell>{job.companyName}</TableCell>
										<TableCell>{job.workMode}</TableCell>
										<TableCell>{job.formattedSalary}</TableCell>
										<TableCell>{job.categoryName}</TableCell>
										<TableCell>{job.location}</TableCell>
										<TableCell>{job.technologies.join(", ")}</TableCell>
										<TableCell>
											<div className="flex flex-row space-x-2">
												<Button
													variant="flat"
													className="w-1/2"
													startContent={
														<FaEdit className="text-blue-500 cursor-pointer" />
													}
													onClick={(e) => {
														e.stopPropagation();
														handleEditJob(job);
													}}
												/>
												<Button
													variant="flat"
													className="w-1/2"
													startContent={
														<FaTrash className="text-red-500 cursor-pointer" />
													}
													onClick={(e) => {
														e.stopPropagation();
														handleDeleteJob(job.id);
													}}
												/>
											</div>
										</TableCell>
									</TableRow>
								))}
							</TableBody>
						</Table>
					)}
					<Divider className="mt-12 mb-10" />
					<h2 className="text-2xl font-bold ml-1.5">Aplikacje Kandydatów</h2>
					{isLoadingSubmissions ? (
						<Spinner size="lg" />
					) : submissions.length === 0 ? (
						<p className="mt-2">Brak aplikacji</p>
					) : (
						<Table className="mt-4" aria-label="Aplikacje Kandydatów">
							<TableHeader>
								<TableColumn>Stanowisko</TableColumn>
								<TableColumn>Firma</TableColumn>
								<TableColumn>Wynagrodzenie</TableColumn>
								<TableColumn>Imię</TableColumn>
								<TableColumn>Nazwisko</TableColumn>
								<TableColumn>Email</TableColumn>
								<TableColumn>Numer Telefonu</TableColumn>
								<TableColumn>Status Aplikacji</TableColumn>
								<TableColumn>&nbsp;</TableColumn>
							</TableHeader>
							<TableBody>
								{submissions.map((submission) => (
									<TableRow
										key={submission.id}
										className="cursor-pointer"
										onClick={() => handleSubmissionRowClick(submission.id)}
									>
										<TableCell>{submission.jobTitle}</TableCell>
										<TableCell>{submission.companyName}</TableCell>
										<TableCell>{submission.formattedSalary}</TableCell>
										<TableCell>{submission.name}</TableCell>
										<TableCell>{submission.surname}</TableCell>
										<TableCell>{submission.email}</TableCell>
										<TableCell>{submission.phoneNumber}</TableCell>
										<TableCell>
											<Dropdown>
												<DropdownTrigger>
													<Button variant="bordered" aria-label="Zmień Status">
														{statusTranslations[submission.status] ||
															"Zmień Status"}
													</Button>
												</DropdownTrigger>
												<DropdownMenu
													aria-label="Statusy Aplikacji"
													onAction={(key) =>
														handleStatusChange(submission.id, key as string)
													}
												>
													<DropdownItem key="UNDER_REVIEW">
														W Trakcie Rozpatrywania
													</DropdownItem>
													<DropdownItem key="REJECTED">
														Odrzucona Aplikacja
													</DropdownItem>
													<DropdownItem key="OFFERED">
														Złożona Oferta
													</DropdownItem>
													<DropdownItem key="HIRED">
														Zatrudniony Kandydat
													</DropdownItem>
													<DropdownItem key="CLOSED">
														Zamknięta Rekrutacja
													</DropdownItem>
												</DropdownMenu>
											</Dropdown>
										</TableCell>
										<TableCell>
											<Button
												variant="flat"
												className="w-1/2"
												startContent={
													<FaTrash className="text-red-500 cursor-pointer" />
												}
												onClick={(e) => {
													e.stopPropagation();
													handleDeleteSubmission(submission.id);
												}}
											/>
										</TableCell>
									</TableRow>
								))}
							</TableBody>
						</Table>
					)}
				</CardBody>
			</Card>
		</>
	);
};

export default CompanyPanel;
