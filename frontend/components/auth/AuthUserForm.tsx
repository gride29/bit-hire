"use client";

import React, { useState } from "react";
import {
	Input,
	Button,
	Card,
	CardHeader,
	CardBody,
	Modal,
	ModalContent,
	ModalHeader,
	ModalBody,
	ModalFooter,
} from "@nextui-org/react";
import { useAuth } from "./AuthContext";
import { useRouter } from "next/navigation";
import axios from "axios";
import { AuthUserFormProps } from "@/types";

const AuthUserForm = ({ isCompany }: AuthUserFormProps) => {
	const [isLogin, setIsLogin] = useState(true);
	const [username, setUsername] = useState("");
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [confirmPassword, setConfirmPassword] = useState("");
	const [nip, setNip] = useState("");
	const [companyName, setCompanyName] = useState("");
	const auth = useAuth();
	const login = auth?.login;
	const router = useRouter();
	const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
	const [responseMsg, setResponseMsg] = useState("");

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();

		const endpoint = isLogin ? "login" : "register";
		const payload = isLogin
			? { username, password }
			: { username, email, password, ...(isCompany && { nip, companyName }) };

		if (!isLogin && password !== confirmPassword) {
			setResponseMsg("Hasła się nie zgadzają.");
			setStatus("error");
			return;
		}

		try {
			const response = await axios.post(`/v1/auth/${endpoint}`, payload);
			if (response.status === 200) {
				if (!isLogin) {
					const loginResponse = await axios.post(`/v1/auth/login`, {
						username,
						password,
					});
					if (loginResponse.data.token && login) {
						await login(loginResponse.data.token, username);
						router.push("/");
					}
				} else if (response.data.token) {
					if (isCompany) {
						const companyCheck = await axios.get(
							`/v1/user/isCompanyUser/${username}`,
							{
								headers: {
									Authorization: `Bearer ${response.data.token}`,
								},
							}
						);
						if (companyCheck.data && login) {
							await login(response.data.token, username);
							router.push("/");
						} else {
							setResponseMsg("To nie jest konto firmowe.");
							setStatus("error");
						}
					} else {
						const companyCheck = await axios.get(
							`/v1/user/isCompanyUser/${username}`,
							{
								headers: {
									Authorization: `Bearer ${response.data.token}`,
								},
							}
						);
						if (companyCheck.data) {
							setResponseMsg("To jest konto firmowe.");
							setStatus("error");
						} else if (login) {
							await login(response.data.token, username);
							router.push("/");
						}
					}
				}
			}
		} catch (error: any) {
			if (error.response && error.response.status === 400) {
				if (!isLogin) {
					if (error.response.data?.password) {
						setResponseMsg(
							"Hasło musi mieć co najmniej 8 znaków i zawierać przynajmniej jedną literę i jedną cyfrę."
						);
					} else {
						setResponseMsg("Konto już istnieje.");
					}
				} else {
					setResponseMsg("Podano błędną nazwę użytkownika lub hasło.");
				}
			} else {
				setResponseMsg("Wystąpił błąd. Spróbuj ponownie.");
			}
			setStatus("error");
		}
	};

	const onOpenChange = (isOpen: boolean) => {
		if (!isOpen) {
			setStatus("idle");
		}
	};

	return (
		<div
			className={
				!isLogin && isCompany
					? "max-w-lg mx-auto mt-10 mb-24"
					: "max-w-lg mx-auto mt-10"
			}
		>
			<Card className="p-10 backdrop-filter backdrop-blur-lg rounded-lg">
				<CardHeader className="justify-center mt-4 mb-8">
					<h1 className="text-4xl font-bold text-center">
						{isLogin ? "Logowanie" : "Rejestracja"}
					</h1>
				</CardHeader>
				<CardBody className="space-y-6">
					<form onSubmit={handleSubmit} className="space-y-6">
						<Input
							label="Nazwa użytkownika"
							value={username}
							onChange={(e) => setUsername(e.target.value)}
							required
						/>
						{!isLogin && (
							<Input
								label="Email"
								type="email"
								value={email}
								onChange={(e) => setEmail(e.target.value)}
								required
							/>
						)}
						<Input
							label="Hasło"
							type="password"
							value={password}
							onChange={(e) => setPassword(e.target.value)}
							required
						/>
						{!isLogin && (
							<Input
								label="Potwierdź hasło"
								type="password"
								value={confirmPassword}
								onChange={(e) => setConfirmPassword(e.target.value)}
								required
							/>
						)}
						{!isLogin && isCompany && (
							<>
								<Input
									label="NIP"
									value={nip}
									onChange={(e) => setNip(e.target.value)}
									required
								/>
								<Input
									label="Nazwa Firmy"
									value={companyName}
									onChange={(e) => setCompanyName(e.target.value)}
									required
								/>
							</>
						)}
						<Button type="submit" color="primary" className="w-full">
							{isLogin ? "Zaloguj się" : "Zarejestruj się"}
						</Button>
					</form>
					<Button
						variant="bordered"
						onClick={() => setIsLogin(!isLogin)}
						className="w-full mt-4"
					>
						{isLogin ? "Przełącz na rejestrację" : "Przełącz na logowanie"}
					</Button>
				</CardBody>
			</Card>

			<Modal
				isOpen={status === "success" || status === "error"}
				placement="center"
				onOpenChange={onOpenChange}
				hideCloseButton={true}
			>
				<ModalContent>
					{status === "error" && (
						<>
							<ModalHeader className="flex flex-col gap-1">
								Wystąpił błąd
							</ModalHeader>
							<ModalBody>
								<p>{responseMsg}</p>
							</ModalBody>
							<ModalFooter>
								<Button color="danger" onPress={() => setStatus("idle")}>
									Zamknij
								</Button>
							</ModalFooter>
						</>
					)}
				</ModalContent>
			</Modal>
		</div>
	);
};

export default AuthUserForm;
