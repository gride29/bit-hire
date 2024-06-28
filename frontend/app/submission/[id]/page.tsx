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
import { ToastContainer, toast } from "react-toastify";
import CodeEditorWindow from "@/components/submission/CodeEditorWindow";
import OutputWindow from "../../../components/submission/OutputWindow";
import CustomInput from "../../../components/submission/CustomInput";
import OutputDetails from "@/components/submission/OutputDetails";
import LanguagesDropdown from "@/components/submission/LanguagesDropdown";
import { languageOptions } from "@/components/submission/languageOptions";

const javascriptDefault = `const binarySearch = (arr, target) => {
	return binarySearchHelper(arr, target, 0, arr.length - 1);
};

const binarySearchHelper = (arr, target, start, end) => {
	if (start > end) {
		return false;
	}
	let mid = Math.floor((start + end) / 2);
	if (arr[mid] === target) {
		return mid;
	}
	if (arr[mid] < target) {
		return binarySearchHelper(arr, target, mid + 1, end);
	}
	if (arr[mid] > target) {
		return binarySearchHelper(arr, target, start, mid - 1);
	}
};

const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const target = 5;
console.log(binarySearch(arr, target));
`;

export default function SubmissionPage({ params }: any) {
	const { id } = params;
	const [submission, setSubmission] = useState(null as any);
	const [code, setCode] = useState(javascriptDefault);
	const [customInput, setCustomInput] = useState("");
	const [outputDetails, setOutputDetails] = useState(null as any);
	const [processing, setProcessing] = useState(null as any);
	const [language, setLanguage] = useState(languageOptions[0]);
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
				`/v1/file-storage/download/34fd8e0d-720c-43df-953a-a7dc2bd7da92`,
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

	const handleCompile = () => {
		setProcessing(true);
		const formData = {
			language_id: language.id,
			source_code: btoa(code),
			stdin: btoa(customInput),
		};
		const options = {
			method: "POST",
			url: process.env.NEXT_PUBLIC_RAPID_API_URL,
			params: { base64_encoded: "true", fields: "*" },
			headers: {
				"content-type": "application/json",
				"X-RapidAPI-Host": process.env.NEXT_PUBLIC_RAPID_API_HOST,
				"X-RapidAPI-Key": process.env.NEXT_PUBLIC_RAPID_API_KEY,
			},
			data: formData,
		};
		axios
			.request(options)
			.then(function (response) {
				const token = response.data.token;
				console.log(token);
				checkStatus(token);
			})
			.catch((err) => {
				let error = err.response ? err.response.data : err;
				console.log(error);
				setProcessing(false);
			});
	};
	const checkStatus = async (token: any) => {
		const options = {
			method: "GET",
			url: `${process.env.NEXT_PUBLIC_RAPID_API_URL}/${token}`,
			params: { base64_encoded: "true", fields: "*" },
			headers: {
				"X-RapidAPI-Host": process.env.NEXT_PUBLIC_RAPID_API_HOST,
				"X-RapidAPI-Key": process.env.NEXT_PUBLIC_RAPID_API_KEY,
			},
		};
		try {
			let response = await axios.request(options);
			console.log(response.data, "status");
			let statusId = response.data.status?.id;

			if (statusId === 1 || statusId === 2) {
				setTimeout(() => {
					checkStatus(token);
				}, 2000);
				return;
			} else {
				setProcessing(false);
				setOutputDetails(response.data);
				// showSuccessToast(`Compiled Successfully!`);
				return;
			}
		} catch (err) {
			setProcessing(false);
			// showErrorToast();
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
			fetchSubmission(submissionId);
		} catch (error) {
			console.error("Error updating submission status:", error);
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
		SUBMITTED: "Złożona Aplikacja",
		UNDER_REVIEW: "W Trakcie Rozpatrywania",
		REJECTED: "Odrzucona Aplikacja",
		ASSIGN_TASK: "Przydzielone Zadanie",
		TASK_OPENED: "Otwarte Zadanie",
		TASK_COMPLETED: "Zadanie Ukończone",
		OFFERED: "Złożona Oferta",
		HIRED: "Zatrudniony Kandydat",
		CLOSED: "Zamknięta Rekrutacja",
	};

	return (
		<Card className="p-6 mt-4 mb-20 shadow-lg rounded-lg">
			<CardHeader className="flex flex-col items-start ml-2 my-2">
				<h1 className={`${title()} text-3xl`}>Szczegóły aplikacji</h1>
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
						<p className="text-base">{submission?.surname}</p>
					</div>
					<div className="p-4 rounded-lg shadow-sm">
						<p className="font-bold text-lg">Email:</p>
						<p className="text-base">{submission?.email}</p>
					</div>
					<div className="p-4 rounded-lg shadow-sm">
						<p className="font-bold text-lg">Numer telefonu:</p>
						<p className="text-base">{submission?.phoneNumber}</p>
					</div>
					<div className="p-4 rounded-lg shadow-sm">
						<p className="font-bold text-lg">Kraj:</p>
						<p className="text-base">{submission?.country}</p>
					</div>
					<div className="p-4 rounded-lg shadow-sm">
						<p className="font-bold text-lg">Region:</p>
						<p className="text-base">{submission?.region}</p>
					</div>
					<div className="p-4 rounded-lg shadow-sm">
						<p className="font-bold text-lg">Miasto:</p>
						<p className="text-base">{submission?.city}</p>
					</div>
					<div className="p-4 rounded-lg shadow-sm">
						<p className="font-bold text-lg">Źródło rekrutacji:</p>
						<p className="text-base">{submission?.recruitmentSource}</p>
					</div>
					<div className="p-4 rounded-lg shadow-sm">
						<p className="font-bold text-lg">Data aplikacji:</p>
						<p className="text-base">
							{new Date(submission?.creationTimestamp).toLocaleString()}
						</p>
					</div>
					<div className="p-4 rounded-lg shadow-sm">
						<p className="font-bold text-lg">Status aplikacji:</p>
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
				{submission.status === "ASSIGN_TASK" && (
					<Button
						onClick={() => handleStatusChange(submission.id, "TASK_OPENED")}
						className="mt-4"
						variant="flat"
					>
						Otwórz Zadanie Rekrutacyjne
					</Button>
				)}
				{submission.status === "TASK_OPENED" && (
					<>
						<Divider className="mt-12 mb-10" />
						<h2 className="text-2xl font-bold ml-1.5">Zadanie rekrutacyjne</h2>
						<p className="px-1.5 py-4">
							Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
							eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
							enim ad minim veniam, quis nostrud exercitation ullamco laboris
							nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
							reprehenderit in voluptate velit esse cillum dolore eu fugiat
							nulla pariatur. Excepteur sint occaecat cupidatat non proident,
							sunt in culpa qui officia deserunt mollit anim id est laborum.
						</p>
						<Card className="my-2 p-3">
							<div>
								<div className="flex flex-row space-x-4 items-start px-4 py-4">
									<div className="flex flex-col w-full h-full justify-start items-end">
										<CodeEditorWindow
											code={code}
											onChange={(_: any, data: any) => setCode(data)}
											language={language}
										/>
									</div>
									<div className="right-container flex flex-shrink-0 w-[30%] flex-col">
										<div className="flex flex-row w-full pb-4">
											<LanguagesDropdown onSelectChange={setLanguage} />
										</div>
										<h1 className="font-bold text-xl bg-clip-text bg-gradient-to-r">
											Dane wejściowe
										</h1>
										<CustomInput
											customInput={customInput}
											setCustomInput={setCustomInput}
										/>
										<h1 className="font-bold text-xl bg-clip-text bg-gradient-to-r mt-4 mb-2">
											Wynik
										</h1>
										<div className="flex flex-col items-end">
											<OutputWindow outputDetails={outputDetails} />
											<Button
												onClick={() => handleCompile()}
												disabled={!code}
												variant="flat"
												color="success"
												className="mt-4 w-full cursor-pointer"
											>
												{processing ? "Procesowanie..." : "Wykonaj"}
											</Button>
											<Button
												onClick={() => handleCompile()}
												disabled={!code}
												variant="flat"
												color="warning"
												className="mt-4 w-full cursor-pointer"
											>
												{"Prześlij zadanie"}
											</Button>
										</div>
										<OutputDetails outputDetails={outputDetails} />
									</div>
								</div>
							</div>
						</Card>
					</>
				)}
			</CardBody>
		</Card>
	);
}
