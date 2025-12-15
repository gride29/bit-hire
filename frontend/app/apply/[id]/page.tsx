"use client";

import React, { useState, useEffect } from "react";
import {
	Input,
	Button,
	Card,
	CardBody,
	CardHeader,
	CardFooter,
	Select,
	SelectItem,
	Modal,
	ModalBody,
	ModalFooter,
	ModalHeader,
	ModalContent,
} from "@nextui-org/react";
import axios from "axios";
import { useRouter } from "next/navigation";
import { title } from "@/components/primitives";
import { getCookie } from "cookies-next";
import { useAuth } from "@/components/auth/AuthContext";
import { handleError } from "@/utils/errorHandler";

interface ApplyPageProps {
	params: {
		id: string;
	};
}

const ApplyPage = ({ params }: ApplyPageProps) => {
	const [mounted, setMounted] = useState(false);
	const { id } = params;
	const router = useRouter();
	const token = getCookie("authToken");
	const username = getCookie("username");
	const auth = useAuth();
	const isCompanyUser = auth?.isCompanyUser;

	const [formData, setFormData] = useState({
		name: "",
		surname: "",
		email: "",
		phoneNumber: "",
		country: "",
		region: "",
		city: "",
		recruitmentSource: "",
	});
	const [cvFile, setCvFile] = useState<File | null>(null);
	const [cvFileName, setCvFileName] = useState<string | null>(null);
	const [error, setError] = useState<string | null>(null);
	const [showModal, setShowModal] = useState(false);
	const [showLoginModal, setShowLoginModal] = useState(false);
	const userId = getCookie("userId");

	useEffect(() => {
		setMounted(true);
		if (!token) {
			router.push("/login");
		}
	}, [token, router]);

	useEffect(() => {
		if (!mounted) return;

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

				const userDetails = userData.data.userDetails || {};

				setFormData({
					name: userDetails.firstName || "",
					surname: userDetails.lastName || "",
					email: userData.data.email || "",
					phoneNumber: userDetails.phoneNumber || "",
					country: userDetails.country || "",
					region: userDetails.region || "",
					city: userDetails.city || "",
					recruitmentSource: "",
				});
			} catch (error) {
				handleError(error, "fetchUserData");
			}
		};

		if (token && username) {
			fetchUserData();
		}
	}, [token, username, mounted]);

	if (!token) {
		return null;
	}

	if (!mounted) {
		return null;
	}

	const handleChange = (key: string, value: string) => {
		setFormData({ ...formData, [key]: value });
	};

	const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		if (e.target.files && e.target.files[0]) {
			setCvFile(e.target.files[0]);
			setCvFileName(e.target.files[0].name);
		}
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();

		if (isCompanyUser) {
			alert("Konto firmowe nie może aplikować na oferty pracy.");
			return;
		}

		if (!cvFile) {
			setError("Proszę dodać plik CV.");
			return;
		}

		const submissionData = {
			...formData,
			jobId: id,
			userId: userId,
		};

		const formDataToSend = new FormData();
		formDataToSend.append(
			"request",
			new Blob([JSON.stringify(submissionData)], { type: "application/json" })
		);
		formDataToSend.append("file", cvFile);

		try {
			await axios.post("/v1/job-service/submission/create", formDataToSend, {
				headers: {
					Authorization: `Bearer ${token}`,
				},
			});
			setShowModal(true);
		} catch (error) {
			handleError(error, "submitApplication");
			setError("Nie udało się wysłać aplikacji. Spróbuj ponownie później.");
		}
	};

	const handleCloseModal = () => {
		setShowModal(false);
		router.push("/profile");
	};

	const handleCloseLoginModal = () => {
		setShowLoginModal(false);
		router.push("/login");
	};

	return (
		<>
			<Modal isOpen={showModal} onClose={handleCloseModal} hideCloseButton>
				<ModalContent>
					<ModalHeader>
						<h2>Twoja aplikacja została przesłana</h2>
					</ModalHeader>
					<ModalBody>
						<p>Dziękujemy za przesłanie aplikacji.</p>
					</ModalBody>
					<ModalFooter>
						<Button onClick={handleCloseModal} variant="flat" color="primary">
							Zamknij
						</Button>
					</ModalFooter>
				</ModalContent>
			</Modal>
			<Modal
				isOpen={showLoginModal}
				onClose={handleCloseLoginModal}
				hideCloseButton
			>
				<ModalContent>
					<ModalHeader>
						<h2>Wymagane logowanie</h2>
					</ModalHeader>
					<ModalBody>
						<p>Aby przesłać aplikację, musisz być zalogowany.</p>
					</ModalBody>
					<ModalFooter>
						<Button onClick={handleCloseLoginModal} variant="bordered">
							Zaloguj się
						</Button>
					</ModalFooter>
				</ModalContent>
			</Modal>
			<div className="w-[60vw] px-6 pb-32 flex justify-center">
				<Card className="w-full max-w-6xl p-14 h-full overflow-y-auto">
					<CardHeader className="flex justify-center -mt-3 mb-6">
						<h1 className={title()}>Aplikuj na ofertę pracy</h1>
					</CardHeader>
					<CardBody>
						<form className="space-y-6" onSubmit={handleSubmit}>
							<Input
								label="Imię"
								value={formData.name}
								onChange={(e) => handleChange("name", e.target.value)}
								required
								fullWidth
								isDisabled={!!formData.name}
							/>
							<Input
								label="Nazwisko"
								value={formData.surname}
								onChange={(e) => handleChange("surname", e.target.value)}
								required
								fullWidth
								isDisabled={!!formData.surname}
							/>
							<Input
								label="E-mail"
								type="email"
								value={formData.email}
								onChange={(e) => handleChange("email", e.target.value)}
								required
								fullWidth
								isDisabled={!!formData.email}
							/>
							<Input
								label="Numer telefonu"
								type="tel"
								value={formData.phoneNumber}
								onChange={(e) => handleChange("phoneNumber", e.target.value)}
								required
								fullWidth
								isDisabled={!!formData.phoneNumber}
							/>
							<Input
								label="Kraj"
								value={formData.country}
								onChange={(e) => handleChange("country", e.target.value)}
								required
								fullWidth
								isDisabled={!!formData.country}
							/>
							<Input
								label="Region"
								value={formData.region}
								onChange={(e) => handleChange("region", e.target.value)}
								required
								fullWidth
								isDisabled={!!formData.region}
							/>
							<Input
								label="Miasto"
								value={formData.city}
								onChange={(e) => handleChange("city", e.target.value)}
								required
								fullWidth
								isDisabled={!!formData.city}
							/>
							<Select
								label="Jak dowiedziałeś się o procesie rekrutacji?"
								placeholder="Wybierz opcję"
								value={formData.recruitmentSource}
								onChange={(e) =>
									handleChange("recruitmentSource", e.target.value)
								}
								required
								fullWidth
							>
								{[
									"LinkedIn",
									"Indeed",
									"Polecenie",
									"Targi Pracy",
									"Social Media",
									"Inne",
								].map((source) => (
									<SelectItem key={source} value={source}>
										{source}
									</SelectItem>
								))}
							</Select>
							<div className="flex flex-col space-y-2 ml-1">
								<label className="block text-sm font-medium text-outline">
									Plik CV
								</label>
								<input
									type="file"
									accept=".pdf"
									onChange={handleFileChange}
									required
									className="block w-full text-sm"
								/>
							</div>
							{error && <p className="text-red-500">{error}</p>}
						</form>
					</CardBody>
					<CardFooter className="flex justify-center mt-2">
						<Button
							type="submit"
							color="primary"
							className="w-full"
							onClick={handleSubmit}
						>
							Aplikuj
						</Button>
					</CardFooter>
				</Card>
			</div>
		</>
	);
};

export default ApplyPage;
