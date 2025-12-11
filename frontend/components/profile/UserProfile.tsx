"use client";

import React, { useEffect, useState } from "react";
import {
	Card,
	Spacer,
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
	Divider,
	Spinner,
} from "@nextui-org/react";
import axios from "axios";
import { getCookie } from "cookies-next";
import { useRouter } from "next/navigation";
import { FaTrash, FaUser } from "react-icons/fa";
import { useAuth } from "@/components/auth/AuthContext";
import { User, Job, Submission } from "@/types";

const UserProfile = () => {
	const [isClient, setIsClient] = useState(false);
	const [isLoading, setIsLoading] = useState(true);
	const [userData, setUserData] = useState<User | null>(null);
	const [favoriteJobs, setFavoriteJobs] = useState<Job[]>([]);
	const [submissions, setSubmissions] = useState<Submission[]>([]);
	const [isEditing, setIsEditing] = useState(false);
	const [isLoadingFavoriteJobs, setIsLoadingFavoriteJobs] = useState(true);
	const [isLoadingSubmissions, setIsLoadingSubmissions] = useState(true);
	const auth = useAuth();
	const isCompanyUser = auth?.isCompanyUser;
	const token = getCookie("authToken");
	const username = getCookie("username");
	const router = useRouter();

	useEffect(() => {
		setIsClient(true);
	}, []);

	useEffect(() => {
		if (!isClient) return;

		const fetchUserData = async () => {
			try {
				setIsLoading(true);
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
				await fetchFavoriteJobs(userData.data.id);
				await fetchUserSubmissions(userData.data.id);
			} catch (error) {
				console.error("Error fetching user data:", error);
			} finally {
				setIsLoading(false);
			}
		};

		if (username) {
			fetchUserData();
		}
	}, [username, isClient]);

	const fetchFavoriteJobs = async (userId: string) => {
		try {
			setIsLoadingFavoriteJobs(true);
			const response = await axios.get(`/v1/user/${userId}/favorites`, {
				headers: {
					Authorization: `Bearer ${token}`,
				},
			});
			const favoriteJobIds = response.data;
			await fetchAllJobs(favoriteJobIds);
		} catch (error) {
			console.error("Error fetching favorite jobs:", error);
		} finally {
			setIsLoadingFavoriteJobs(false);
		}
	};

	const fetchAllJobs = async (favoriteJobIds: string[]) => {
		try {
			const response = await axios.get("/v1/job-service/job/all");
			const allJobs = response.data;
			const favoriteJobs = allJobs.filter((job: Job) =>
				favoriteJobIds.includes(job.id)
			);
			setFavoriteJobs(favoriteJobs);
		} catch (error) {
			console.error("Error fetching all jobs:", error);
		}
	};

	const fetchUserSubmissions = async (userId: string) => {
		try {
			setIsLoadingSubmissions(true);
			console.log(userId);
			const response = await axios.get(
				`/v1/user/getUserSubmissions/${userId}`,
				{
					headers: {
						Authorization: `Bearer ${token}`,
					},
				}
			);
			const submissionsWithDetails = await Promise.all(
				response.data.map(async (submission: Submission) => {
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
						formattedSalary: jobDetails.formattedSalary,
					};
				})
			);
			setSubmissions(submissionsWithDetails);
		} catch (error) {
			console.log(error);
			console.error("Error fetching user submissions:", error);
		} finally {
			setIsLoadingSubmissions(false);
		}
	};

	const handleDeleteSubmission = async (submissionId: string) => {
		if (!userData) return;
		try {
			await axios.delete(
				`/v1/user/${userData.id}/submissions/${submissionId}`,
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

	const handleDeleteFavorite = async (jobId: string) => {
		if (!userData) return;
		try {
			await axios.delete(`/v1/user/${userData.id}/favorites/${jobId}`, {
				headers: {
					Authorization: `Bearer ${token}`,
				},
			});
			setFavoriteJobs((prevJobs) => prevJobs.filter((job) => job.id !== jobId));
		} catch (error) {
			console.error("Error deleting favorite:", error);
		}
	};

	const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const { name, value } = e.target;
		setUserData((prevData) =>
			prevData
				? {
						...prevData,
						[name]: value,
				  }
				: null
		);
	};

	const handleDetailsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const { name, value } = e.target;
		setUserData((prevData) =>
			prevData
				? {
						...prevData,
						userDetails: {
							...prevData.userDetails,
							[name]: value,
						},
				  }
				: null
		);
	};

	const handleCompanyDetailsChange = (
		e: React.ChangeEvent<HTMLInputElement>
	) => {
		const { name, value } = e.target;
		setUserData((prevData) =>
			prevData
				? {
						...prevData,
						companyDetails: {
							...prevData.companyDetails,
							[name]: value,
						},
				  }
				: null
		);
	};

	const handleSave = async () => {
		if (!userData) return;
		try {
			await axios.put(
				`/v1/user/update`,
				{
					...userData,
					userDetails: userData.userDetails || {},
					companyDetails: userData.companyDetails || {},
				},
				{
					headers: {
						Authorization: `Bearer ${token}`,
					},
				}
			);
			setIsEditing(false);
		} catch (error) {
			console.error("Error updating user data:", error);
		}
	};

	const handleRowClick = (id: string) => {
		router.push(`/job/${id}`);
	};

	const handleSubmissionRowClick = (id: string) => {
		router.push(`/submission/${id}`);
	};

	if (!isClient) {
		return <div className="min-h-screen" />;
	}

	if (isLoading) {
		return (
			<div className="flex items-center justify-center min-h-screen">
				<Spinner size="lg" />
			</div>
		);
	}

	if (!userData) {
		return (
			<div className="flex items-center justify-center min-h-screen">
				<p>Nie znaleziono danych użytkownika.</p>
			</div>
		);
	}

	return (
		<Card className="p-6 mt-4 mb-20">
			<CardHeader className="flex items-center">
				{userData.userDetails?.profilePicture ? (
					<>
						<Avatar
							src={userData.userDetails.profilePicture}
							alt="Profile Picture"
							size="lg"
						/>
						<Spacer x={4} />
					</>
				) : (
					<>
						<Avatar icon={<FaUser />} size="lg" />
						<Spacer x={4} />
					</>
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
			</CardHeader>
			<CardBody>
				<>
					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
						<div className="flex items-center">
							<p className="font-bold">Imię:&nbsp;</p>
							{isEditing ? (
								<Input
									value={userData?.userDetails?.firstName || ""}
									onChange={handleDetailsChange}
									name="firstName"
								/>
							) : (
								<p>{userData?.userDetails?.firstName || ""}</p>
							)}
						</div>
						<div className="flex items-center">
							<p className="font-bold">Nazwisko:&nbsp;</p>
							{isEditing ? (
								<Input
									value={userData?.userDetails?.lastName || ""}
									onChange={handleDetailsChange}
									name="lastName"
								/>
							) : (
								<p>{userData?.userDetails?.lastName || ""}</p>
							)}
						</div>
						<div className="flex items-center">
							<p className="font-bold">Numer telefonu:&nbsp;</p>
							{isEditing ? (
								<Input
									value={userData?.userDetails?.phoneNumber || ""}
									onChange={handleDetailsChange}
									name="phoneNumber"
								/>
							) : (
								<p>{userData?.userDetails?.phoneNumber || ""}</p>
							)}
						</div>
						<div className="flex items-center">
							<p className="font-bold">Kraj:&nbsp;</p>
							{isEditing ? (
								<Input
									value={userData?.userDetails?.country || ""}
									onChange={handleDetailsChange}
									name="country"
								/>
							) : (
								<p>{userData?.userDetails?.country || ""}</p>
							)}
						</div>
						<div className="flex items-center">
							<p className="font-bold">Miasto:&nbsp;</p>
							{isEditing ? (
								<Input
									value={userData?.userDetails?.city || ""}
									onChange={handleDetailsChange}
									name="city"
								/>
							) : (
								<p>{userData?.userDetails?.city}</p>
							)}
						</div>
						<div className="flex items-center">
							<p className="font-bold">Region:&nbsp;</p>
							{isEditing ? (
								<Input
									value={userData?.userDetails?.region || ""}
									onChange={handleDetailsChange}
									name="region"
								/>
							) : (
								<p>{userData?.userDetails?.region || ""}</p>
							)}
						</div>
					</div>
					<Spacer y={5} />
				</>
				{isCompanyUser && userData.companyDetails && (
					<>
						<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
							<div className="flex items-center">
								<p className="font-bold">NIP:&nbsp;</p>
								{isEditing ? (
									<Input
										value={userData.companyDetails.nip || ""}
										onChange={handleCompanyDetailsChange}
										name="nip"
									/>
								) : (
									<p>{userData.companyDetails.nip}</p>
								)}
							</div>
							<div className="flex items-center">
								<p className="font-bold">Nazwa firmy:&nbsp;</p>
								{isEditing ? (
									<Input
										value={userData.companyDetails.companyName || ""}
										onChange={handleCompanyDetailsChange}
										name="companyName"
									/>
								) : (
									<p>{userData.companyDetails.companyName}</p>
								)}
							</div>
						</div>
						<Spacer y={5} />
					</>
				)}
				{isEditing ? (
					<Button variant="flat" color="primary" onClick={handleSave}>
						Zapisz
					</Button>
				) : (
					<Button
						variant="flat"
						color="primary"
						onClick={() => setIsEditing(true)}
					>
						Edytuj
					</Button>
				)}
				<Divider className="mt-12 mb-10" />
				<h2 className="text-2xl font-bold ml-1.5">Ulubione Oferty Pracy</h2>
				{isLoadingFavoriteJobs ? (
					<Spinner size="lg" />
				) : favoriteJobs.length === 0 ? (
					<p className="mt-2 ml-1.5">Brak ulubionych ofert pracy</p>
				) : (
					<Table className="mt-4" aria-label="Ulubione Oferty Pracy">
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
							{favoriteJobs.map((job) => (
								<TableRow
									key={job.id}
									className="cursor-pointer"
									onClick={() => handleRowClick(job.id)}
								>
									<TableCell>{job.position}</TableCell>
									<TableCell>{job.companyName}</TableCell>
									<TableCell>{job.workMode}</TableCell>
									<TableCell>{job.formattedSalary}</TableCell>
									<TableCell>{job.categoryName}</TableCell>
									<TableCell>{job.location}</TableCell>
									<TableCell>{job.technologies?.join(", ") || ""}</TableCell>
									<TableCell>
										<Button
											className="w-1/2"
											startContent={
												<FaTrash className="text-red-500 cursor-pointer" />
											}
											onClick={(e) => {
												e.stopPropagation();
												handleDeleteFavorite(job.id);
											}}
										/>
									</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				)}
				{!isCompanyUser && (
					<>
						<Divider className="mt-12 mb-10" />
						<h2 className="text-2xl font-bold ml-1.5">Twoje Aplikacje</h2>
						{isLoadingSubmissions ? (
							<Spinner size="lg" />
						) : submissions.length === 0 ? (
							<p className="mt-2 ml-1.5">Brak aplikacji</p>
						) : (
							<Table className="mt-4" aria-label="Aplikacje">
								<TableHeader>
									<TableColumn>Stanowisko</TableColumn>
									<TableColumn>Firma</TableColumn>
									<TableColumn>Wynagrodzenie</TableColumn>
									<TableColumn>Imię</TableColumn>
									<TableColumn>Nazwisko</TableColumn>
									<TableColumn>Email</TableColumn>
									<TableColumn>Numer Telefonu</TableColumn>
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
												<Button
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
					</>
				)}
			</CardBody>
		</Card>
	);
};

export default UserProfile;
