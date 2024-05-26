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
} from "@nextui-org/react";
import axios from "axios";
import { getCookie } from "cookies-next";

const UserProfile = () => {
	const [userData, setUserData] = useState(null as any);
	const [isEditing, setIsEditing] = useState(false);
	const token = getCookie("authToken");
	const username = getCookie("username");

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
			} catch (error) {
				console.error("Error fetching user data:", error);
			}
		};

		if (username) {
			fetchUserData();
		}
	}, [username]);

	const handleInputChange = (e: any) => {
		const { name, value } = e.target;
		setUserData((prevData: any) => ({
			...prevData,
			[name]: value,
		}));
	};

	const handleDetailsChange = (e: any) => {
		const { name, value } = e.target;
		setUserData((prevData: any) => ({
			...prevData,
			userDetails: {
				...prevData.userDetails,
				[name]: value,
			},
		}));
	};

	const handleCompanyDetailsChange = (e: any) => {
		const { name, value } = e.target;
		setUserData((prevData: any) => ({
			...prevData,
			companyDetails: {
				...prevData.companyDetails,
				[name]: value,
			},
		}));
	};

	const handleSave = async () => {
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

	if (!userData) {
		return <h1>Ładowanie...</h1>;
	}

	return (
		<Card className="p-6 mt-4">
			<CardHeader className="flex items-center">
				{userData.userDetails?.profilePicture && (
					<>
						<Avatar
							src={userData.userDetails.profilePicture}
							alt="Profile Picture"
							size="lg"
						/>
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
							<p className="font-bold">Adres:&nbsp;</p>
							{isEditing ? (
								<Input
									value={userData?.userDetails?.address || ""}
									onChange={handleDetailsChange}
									name="address"
								/>
							) : (
								<p>{userData?.userDetails?.address || ""}</p>
							)}
						</div>
						<div className="flex items-center">
							<p className="font-bold">Kod pocztowy:&nbsp;</p>
							{isEditing ? (
								<Input
									value={userData?.userDetails?.postalCode || ""}
									onChange={handleDetailsChange}
									name="postalCode"
								/>
							) : (
								<p>{userData?.userDetails?.postalCode || ""}</p>
							)}
						</div>
						<div className="flex items-center">
							<p className="font-bold">O mnie:&nbsp;</p>
							{isEditing ? (
								<Input
									value={userData?.userDetails?.aboutMe || ""}
									onChange={handleDetailsChange}
									name="aboutMe"
								/>
							) : (
								<p>{userData?.userDetails?.aboutMe || ""}</p>
							)}
						</div>
					</div>
					<Spacer y={5} />
				</>
				{userData.companyDetails && (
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
			</CardBody>
		</Card>
	);
};

export default UserProfile;
