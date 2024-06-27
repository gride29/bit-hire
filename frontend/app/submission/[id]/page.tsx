"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import {
	Card,
	CardHeader,
	CardBody,
	Button,
	Spacer,
	Divider,
} from "@nextui-org/react";
import { getCookie } from "cookies-next";
import { title } from "@/components/primitives";

export default function SubmissionPage({ params }: any) {
	const { id } = params;
	const [submission, setSubmission] = useState(null as any);
	const token = getCookie("authToken");

	useEffect(() => {
		if (id) {
			fetchSubmission(id);
		}
	}, [id]);

	const fetchSubmission = async (id: any) => {
		try {
			const response = await axios.get(
				`/v1/job-service/submission/getSubmissionById/${id}`,
				{
					headers: {
						Authorization: `Bearer ${token}`,
					},
				}
			);
			setSubmission(response.data);
		} catch (error) {
			console.error("Error fetching submission data:", error);
		}
	};

	const handleDownloadCV = async (cvFileId: any) => {
		try {
			const response = await axios.get(
				`/v1/file-storage/download/34fd8e0d-720c-43df-953a-a7dc2bd7da92`, // Use ${cvFileId} here
				{
					responseType: "blob",
				}
			);
			const url = window.URL.createObjectURL(
				new Blob([response.data], { type: "application/pdf" })
			);
			window.open(url, "_blank");
		} catch (error) {
			console.error("Error downloading CV:", error);
		}
	};

	if (!submission) {
		return (
			<div className="flex justify-center items-center h-screen">
				Ładowanie...
			</div>
		);
	}

	const statusTranslations: { [key: string]: string } = {
		UNDER_REVIEW: "W Trakcie Rozpatrywania",
		REJECTED: "Odrzucona Aplikacja",
		ASSIGN_TASK: "Przydzielone Zadanie",
		TASK_COMPLETED: "Zadanie Ukończone",
		OFFERED: "Złożona Oferta",
		HIRED: "Zatrudniony Kandydat",
		CLOSED: "Zamknięta Rekrutacja",
	};

	return (
		<Card className="p-6 mt-4 mb-20 shadow-lg rounded-lg">
			<CardHeader className="flex flex-col items-start ml-2 mt-2 mb-4">
				<h1 className={`${title()} text-3xl`}>Szczegóły Aplikacji</h1>
			</CardHeader>

			<CardBody>
				<Divider className="mb-6" />
				<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
					<div className="p-4 rounded-lg shadow-sm">
						<p className="font-bold text-lg">Imię:</p>
						<p className="text-base">{submission?.name}</p>
					</div>
					<div className="p-4 rounded-lg shadow-sm">
						<p className="font-bold text-lg">Nazwisko:</p>
						<p className="text-base ">{submission?.surname}</p>
					</div>
					<div className=" p-4 rounded-lg shadow-sm">
						<p className="font-bold text-lg ">Email:</p>
						<p className="text-base ">{submission?.email}</p>
					</div>
					<div className=" p-4 rounded-lg shadow-sm">
						<p className="font-bold text-lg ">Numer telefonu:</p>
						<p className="text-base">{submission?.phoneNumber}</p>
					</div>
					<div className=" p-4 rounded-lg shadow-sm">
						<p className="font-bold text-lg ">Kraj:</p>
						<p className="text-base">{submission?.country}</p>
					</div>
					<div className=" p-4 rounded-lg shadow-sm">
						<p className="font-bold text-lg ">Region:</p>
						<p className="text-base">{submission?.region}</p>
					</div>
					<div className=" p-4 rounded-lg shadow-sm">
						<p className="font-bold text-lg ">Miasto:</p>
						<p className="text-base">{submission?.city}</p>
					</div>
					<div className=" p-4 rounded-lg shadow-sm">
						<p className="font-bold text-lg ">Źródło rekrutacji:</p>
						<p className="text-base">{submission?.recruitmentSource}</p>
					</div>
					<div className=" p-4 rounded-lg shadow-sm">
						<p className="font-bold text-lg ">Data aplikacji:</p>
						<p className="text-base">
							{new Date(submission?.creationTimestamp).toLocaleString()}
						</p>
					</div>
					<div className=" p-4 rounded-lg shadow-sm">
						<p className="font-bold text-lg ">Status aplikacji:</p>
						<p className="text-base">{statusTranslations[submission.status]}</p>
					</div>
				</div>
				<Spacer y={1} />
				<Button
					onClick={() => handleDownloadCV(submission?.cvFileId)}
					variant="flat"
					color="primary"
					className="mt-4"
				>
					Wyświetl CV
				</Button>
			</CardBody>
		</Card>
	);
}
