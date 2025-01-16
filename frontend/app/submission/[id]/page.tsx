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
	Input,
	Textarea,
	Select,
	SelectItem,
	Modal,
	ModalHeader,
	ModalBody,
	ModalFooter,
	ModalContent,
	Spinner,
} from "@nextui-org/react";
import { getCookie } from "cookies-next";
import { title } from "@/components/primitives";
import CodeEditorWindow from "@/components/submission/CodeEditorWindow";
import OutputWindow from "../../../components/submission/OutputWindow";
import OutputDetails from "@/components/submission/OutputDetails";
import LanguagesDropdown from "@/components/submission/LanguagesDropdown";
import { languageOptions } from "@/components/submission/util/languageOptions";
import {
	categories,
	difficulties,
} from "@/components/submission/util/taskOptions";
import { statusTranslations } from "@/components/submission/util/statusTranslations";
import {
	handleCompile,
	handleEvaluate,
} from "@/components/submission/util/evaluationHandler";
import Timer from "@/components/submission/Timer";
import { useRouter } from "next/navigation";
import { FaTrash } from "react-icons/fa";

export default function SubmissionPage({ params }: any) {
	const { id } = params;
	const router = useRouter();
	const [submission, setSubmission] = useState(null as any);
	const [code, setCode] = useState(null as any);
	const [customInput, setCustomInput] = useState("");
	const [outputDetails, setOutputDetails] = useState(null as any);
	const [processing, setProcessing] = useState(null as any);
	const [evaluationProcessing, setEvaluationProcessing] = useState(null as any);
	const [language, setLanguage] = useState(languageOptions[0]);
	const [taskDescription, setTaskDescription] = useState("");
	const [isCompanyUser, setIsCompanyUser] = useState(false);
	const [tasks, setTasks] = useState([] as any);
	const [newTaskDescription, setNewTaskDescription] = useState("");
	const [newTaskCategory, setNewTaskCategory] = useState(categories[0]);
	const [newTaskDifficulty, setNewTaskDifficulty] = useState(difficulties[0]);
	const [newTaskCodeScaffold, setNewTaskCodeScaffold] = useState("");
	const [newTaskFunctionName, setNewTaskFunctionName] = useState("");
	const [testCases, setTestCases] = useState([] as any);
	const [newTestCases, setNewTestCases] = useState([] as any);
	const [newTestCaseInput, setNewTestCaseInput] = useState("");
	const [newTestCaseOutput, setNewTestCaseOutput] = useState("");
	const [functionName, setFunctionName] = useState("");
	const [taskId, setTaskId] = useState("");
	const [currentPage, setCurrentPage] = useState(1);
	const [tasksPerPage] = useState(5);
	const [resultsModalVisible, setResultsModalVisible] = useState(false);
	const [evaluationResults, setEvaluationResults] = useState([] as any);
	const [timeLeft, setTimeLeft] = useState(3600);
	const [newTaskLanguage, setNewTaskLanguage] = useState(languageOptions[0]);
	const token = getCookie("authToken");
	const username = getCookie("username");

	useEffect(() => {
		if (id) {
			fetchSubmission(id);
			checkIfCompanyUser(username as string);
		}
	}, [id]);

	useEffect(() => {
		if (
			submission &&
			(submission.status === "ASSIGN_TASK" ||
				submission.status === "TASK_OPENED" ||
				submission.status === "TASK_COMPLETED")
		) {
			fetchTaskBySubmissionId(submission.id);
		}
	}, [submission]);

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

	const checkIfCompanyUser = async (username: string) => {
		try {
			const response = await axios.get(`/v1/user/isCompanyUser/${username}`, {
				headers: {
					Authorization: `Bearer ${token}`,
				},
			});
			setIsCompanyUser(response.data);
			if (response.data) {
				fetchTasks();
			}
		} catch (error) {
			console.error("Error checking user type:", error);
		}
	};

	const fetchTasks = async () => {
		try {
			const response = await axios.get(`/v1/job-service/task/getAll`, {
				headers: {
					Authorization: `Bearer ${token}`,
				},
			});
			setTasks(response.data);
		} catch (error) {
			console.error("Error fetching tasks:", error);
		}
	};

	const fetchTaskBySubmissionId = async (submissionId: string) => {
		try {
			const response = await axios.get(
				`/v1/job-service/task/submission/${submissionId}`,
				{
					headers: {
						Authorization: `Bearer ${token}`,
					},
				}
			);
			setTaskId(response.data.id);
			setTaskDescription(response.data.description);
			setCode(response.data.codeScaffold);
			setTestCases(response.data.testCases);
			setFunctionName(response.data.functionName);
			const taskLanguage = languageOptions.find(
				(lang) => lang.id === parseInt(response.data.language)
			);
			setLanguage(taskLanguage || languageOptions[0]);
		} catch (error) {
			console.error("Error fetching task description:", error);
		}
	};

	const handleDownloadCV = async (cvFileId: any) => {
		try {
			const response = await axios.get(
				`/v1/file-storage/download/${cvFileId}`,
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

	const handleStartTimer = async () => {
		try {
			const response = await axios.get(`/v1/job-service/timer/start`, {
				params: {
					submissionId: id,
				},
				headers: {
					Authorization: `Bearer ${token}`,
				},
			});
		} catch (error) {
			console.error("Error fetching submission data:", error);
		}
	};

	const handleAssignTask = async (selectedTaskId: string) => {
		try {
			await axios.get(
				`/v1/job-service/task/${selectedTaskId}/addSubmission/${submission.id}`,
				{
					headers: {
						Authorization: `Bearer ${token}`,
					},
				}
			);

			const notificationData = {
				jobName: submission.jobPosition,
				submissionId: submission.id,
				candidateName: submission.name + " " + submission.surname,
				candidateEmail: submission.email,
			};

			await axios.post(
				`/v1/notification/sendTaskAssignmentEmail`,
				notificationData,
				{
					headers: {
						Authorization: `Bearer ${token}`,
					},
				}
			);

			handleStatusChange(submission.id, "ASSIGN_TASK");
		} catch (error: any) {
			if (error.response.status === 400) {
				const response = await axios.get(
					`/v1/job-service/task/submission/${submission.id}`,
					{
						headers: {
							Authorization: `Bearer ${token}`,
						},
					}
				);

				const taskIdToRemove = response.data.id;

				await axios.delete(
					`/v1/job-service/task/${taskIdToRemove}/removeSubmission/${submission.id}`,
					{
						headers: {
							Authorization: `Bearer ${token}`,
						},
					}
				);

				await axios.get(
					`/v1/job-service/task/${selectedTaskId}/addSubmission/${submission.id}`,
					{
						headers: {
							Authorization: `Bearer ${token}`,
						},
					}
				);
			}
			handleStatusChange(submission.id, "ASSIGN_TASK");
		}
	};

	const handleCreateTask = async () => {
		if (
			!newTaskDescription ||
			!newTaskCategory ||
			!newTaskDifficulty ||
			!newTestCases.length ||
			!newTaskCodeScaffold ||
			!newTaskFunctionName
		) {
			alert(
				"Wypełnij wszystkie pola i dodaj co najmniej jeden przypadek testowy przed utworzeniem zadania."
			);
			return;
		}

		const newTask = {
			description: newTaskDescription,
			category: newTaskCategory,
			difficulty: newTaskDifficulty,
			codeScaffold: newTaskCodeScaffold,
			functionName: newTaskFunctionName,
			testCases: newTestCases,
			author: username,
			language: newTaskLanguage.id,
		};

		console.log("Task to be created:", newTask);

		try {
			const response = await axios.post(
				`/v1/job-service/task/create`,
				newTask,
				{
					headers: {
						Authorization: `Bearer ${token}`,
					},
				}
			);

			const createdTask = response.data;

			// Update the state to include the newly created task
			setTasks((prevTasks: any) => [createdTask, ...prevTasks]);

			// Clear the form inputs
			setNewTaskDescription("");
			setNewTaskCategory(categories[0]);
			setNewTaskDifficulty(difficulties[0]);
			setNewTaskCodeScaffold("");
			setNewTaskFunctionName("");
			setNewTestCases([]);

			alert("Zadanie zostało pomyślnie utworzone.");
		} catch (error) {
			console.error("Error creating task:", error);
			alert("Wystąpił błąd podczas tworzenia zadania.");
		}
	};

	const handleDeleteTask = async (taskId: string) => {
		try {
			const task = tasks.find((t: any) => t.id === taskId);
			if (task.author !== username) {
				alert(
					"Nie możesz usunąć tego zadania, ponieważ nie jesteś jego autorem."
				);
				return;
			}

			await axios.delete(`/v1/job-service/task/deleteTaskById/${taskId}`, {
				headers: {
					Authorization: `Bearer ${token}`,
				},
			});

			alert("Zadanie zostało pomyślnie usunięte.");
			setTasks((prevTasks: any) =>
				prevTasks.filter((t: any) => t.id !== taskId)
			);
		} catch (error) {
			console.error("Error deleting task:", error);
			alert("Wystąpił błąd podczas usuwania zadania.");
		}
	};

	const handleRemoveTaskSubmission = async () => {
		try {
			await axios.delete(
				`/v1/job-service/task/${taskId}/removeSubmission/${submission.id}`,
				{
					headers: {
						Authorization: `Bearer ${token}`,
					},
				}
			);
			handleStatusChange(submission.id, "UNDER_REVIEW");
		} catch (error) {
			console.error("Error removing task from submission:", error);
		}
	};

	const handleEvaluation = async () => {
		const results = await handleEvaluate(
			code,
			language,
			testCases,
			functionName,
			setEvaluationProcessing,
			id,
			timeLeft
		);
		setEvaluationResults(results);
		setResultsModalVisible(true);
	};

	const handleCloseResultsModal = () => {
		setResultsModalVisible(false);
		handleStatusChange(submission.id, "TASK_COMPLETED");
		router.push("/profile");
	};

	const handleStartTask = () => {
		handleStatusChange(id, "TASK_OPENED");
		handleStartTimer();
	};

	const updateTimeLeft = (newTimeLeft: number) => {
		setTimeLeft(newTimeLeft);
	};

	if (!submission) {
		return (
			<div className="flex justify-center items-center h-screen">
				<Spinner size="lg" />
			</div>
		);
	}

	const indexOfLastTask = currentPage * tasksPerPage;
	const indexOfFirstTask = indexOfLastTask - tasksPerPage;
	const currentTasks = tasks.slice(indexOfFirstTask, indexOfLastTask);

	const paginate = (pageNumber: number) => setCurrentPage(pageNumber);

	const displayTask = (submission: any, isCompanyUser: any) => {
		if (!isCompanyUser && submission.status === "TASK_OPENED") {
			return true;
		} else if (
			isCompanyUser &&
			(submission.status === "ASSIGN_TASK" ||
				submission.status === "TASK_OPENED" ||
				submission.status === "TASK_COMPLETED")
		) {
			return true;
		} else {
			return false;
		}
	};

	const displayCreateTask = (submission: any, isCompanyUser: any) => {
		if (isCompanyUser && submission.status !== "ASSIGN_TASK") {
			return true;
		} else {
			return false;
		}
	};

	const correctCount = evaluationResults.filter(
		(result: any) => result.isCorrect
	).length;
	const totalCount = evaluationResults.length;

	const formatTime = (seconds: any) => {
		const minutes = Math.floor(seconds / 60);
		const remainingSeconds = seconds % 60;
		return `${minutes.toString().padStart(2, "0")}:${remainingSeconds
			.toString()
			.padStart(2, "0")}`;
	};

	const handleAddTestCase = () => {
		if (newTestCaseInput.trim() && newTestCaseOutput.trim()) {
			setNewTestCases([
				...newTestCases,
				{ input: newTestCaseInput, expectedOutput: newTestCaseOutput },
			]);
			setNewTestCaseInput("");
			setNewTestCaseOutput("");
		}
	};

	const handleRemoveTestCase = (index: any) => {
		setNewTestCases(newTestCases.filter((_: any, i: any) => i !== index));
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
				{!isCompanyUser && submission.status === "ASSIGN_TASK" && (
					<Button
						onClick={() => handleStartTask()}
						className="mt-4"
						variant="flat"
					>
						Otwórz zadanie rekrutacyjne
					</Button>
				)}
				{displayCreateTask(submission, isCompanyUser) &&
					!displayTask(submission, isCompanyUser) && (
						<div>
							<Divider className="mt-12 mb-10" />
							<h2 className="text-2xl font-bold mb-4">Przydziel zadanie</h2>
							<div className="mb-4 space-y-4">
								{currentTasks.map((task: any) => (
									<Card
										key={task.id}
										className="p-4 mb-2 text-left cursor-pointer relative w-full"
										isPressable
										onPress={() => handleAssignTask(task.id)}
									>
										<p className="text-base mb-4">{task.description}</p>
										<div className="text-sm text-gray-500">
											<p>Kategoria: {task.category}</p>
											<p>Poziom trudności: {task.difficulty}</p>
											{task.language && (
												<p>
													Język programowania:{" "}
													{languageOptions.find(
														(lang) => lang.id === parseInt(task.language)
													)?.label || task.language}
												</p>
											)}
										</div>
										{task.author === username && (
											<div className="absolute bottom-2 right-2 flex items-center">
												<Button
													variant="flat"
													color="danger"
													className="flex items-center"
													onClick={(e) => {
														e.stopPropagation();
														handleDeleteTask(task.id);
													}}
												>
													Usuń
												</Button>
											</div>
										)}
									</Card>
								))}
								<div className="flex justify-center space-x-4 mt-4">
									{Array.from(
										Array(Math.ceil(tasks.length / tasksPerPage)).keys()
									).map((number) => (
										<Button
											key={number + 1}
											onClick={() => paginate(number + 1)}
											variant={currentPage === number + 1 ? "flat" : "bordered"}
											className="px-4"
										>
											{number + 1}
										</Button>
									))}
								</div>
							</div>
							<Divider className="mt-12 mb-10" />
							<h2 className="text-2xl font-bold mb-4">Utwórz nowe zadanie</h2>
							<Textarea
								rows={5}
								label="Opis zadania"
								className="mb-4"
								value={newTaskDescription}
								onChange={(e) => setNewTaskDescription(e.target.value)}
							/>
							<Select
								label="Język programowania"
								className="mb-4"
								value={newTaskLanguage.id}
								onChange={(e) =>
									setNewTaskLanguage(
										languageOptions.find(
											(lang) => lang.id === parseInt(e.target.value)
										) || languageOptions[0]
									)
								}
							>
								{languageOptions.map((lang) => (
									<SelectItem key={lang.id} value={lang.id}>
										{lang.label}
									</SelectItem>
								))}
							</Select>
							<Select
								label="Kategoria zadania"
								className="mb-4"
								value={newTaskCategory}
								onChange={(e) => setNewTaskCategory(e.target.value)}
							>
								{categories.map((category) => (
									<SelectItem key={category} value={category}>
										{category}
									</SelectItem>
								))}
							</Select>
							<Select
								label="Poziom trudności"
								className="mb-4"
								value={newTaskDifficulty}
								onChange={(e) => setNewTaskDifficulty(e.target.value)}
							>
								{difficulties.map((difficulty) => (
									<SelectItem key={difficulty} value={difficulty}>
										{difficulty}
									</SelectItem>
								))}
							</Select>
							<Textarea
								rows={5}
								label="Początkowy kod funkcji (np. function maxArea(height) { // Implementacja })"
								className="mb-4"
								value={newTaskCodeScaffold}
								onChange={(e) => setNewTaskCodeScaffold(e.target.value)}
							/>
							<Input
								label="Nazwa wywoływanej funkcji (np. maxArea)"
								className="mb-4"
								value={newTaskFunctionName}
								onChange={(e) => setNewTaskFunctionName(e.target.value)}
							/>
							<div className="mb-4">
								<h3 className="text-lg font-bold mb-2">
									Dodaj przypadek testowy
								</h3>
								<Input
									label="Dane wejściowe (np. [['A','B'],['C','D']])"
									className="mb-4"
									value={newTestCaseInput}
									onChange={(e) => setNewTestCaseInput(e.target.value)}
								/>
								<Input
									label="Oczekiwany wynik (np. ABCCED)"
									className="mb-4"
									value={newTestCaseOutput}
									onChange={(e) => setNewTestCaseOutput(e.target.value)}
								/>
								<Button
									variant="flat"
									className="mb-4 w-full"
									onClick={handleAddTestCase}
								>
									Dodaj przypadek testowy
								</Button>
								<div>
									<h4 className="text-md font-bold mt-4">
										Lista przypadków testowych
									</h4>
									{Array.isArray(newTestCases) && newTestCases.length > 0 ? (
										newTestCases.map((testCase, index) => (
											<div
												key={index}
												className="flex items-center justify-between border p-2 my-2 rounded-lg"
											>
												<div>
													<p className="text-sm">
														<span className="font-bold">Dane wejściowe:</span>{" "}
														<code>{testCase.input}</code>
													</p>
													<p className="text-sm">
														<span className="font-bold">Oczekiwany wynik:</span>{" "}
														<code>{testCase.expectedOutput}</code>
													</p>
												</div>
												<Button
													variant="flat"
													color="danger"
													onClick={() => handleRemoveTestCase(index)}
												>
													Usuń
												</Button>
											</div>
										))
									) : (
										<p className="text-sm text-gray-500 mt-2">
											Brak przypadków testowych
										</p>
									)}
								</div>
							</div>
							<Button
								onClick={handleCreateTask}
								variant="flat"
								color="primary"
								className="w-full"
							>
								Utwórz zadanie
							</Button>
						</div>
					)}
				{displayTask(submission, isCompanyUser) && (
					<>
						<Divider className="mt-12 mb-10" />
						<h2 className="text-2xl font-bold ml-1.5">Zadanie rekrutacyjne</h2>
						<p className="px-1.5 py-4">{taskDescription}</p>
						{isCompanyUser && submission.status === "TASK_COMPLETED" && (
							<>
								<Divider className="mt-12 mb-10" />
								<h2 className="text-2xl font-bold ml-1.5">
									Rozwiązanie kandydata
								</h2>
								<div className="p-4 rounded-lg shadow-sm">
									<p className="font-bold text-lg mt-1 mb-2">Przesłany kod:</p>
									<Card>
										<CardBody>
											<pre className="p-1 text-sm">{submission.userCode}</pre>
										</CardBody>
									</Card>
									<p className="font-bold text-lg mt-6">Przypadki testowe:</p>
									<p className="text-base">
										{submission.testCasesPassed} / {submission.totalTestCases}
									</p>
									<p className="font-bold text-lg mt-6">Wykorzystany czas:</p>
									<p className="text-base">{formatTime(submission.timeUsed)}</p>
								</div>
							</>
						)}
						{isCompanyUser && (
							<Button
								onClick={handleRemoveTaskSubmission}
								variant="flat"
								color="danger"
								className="mt-4"
							>
								Usuń przydzielone zadanie
							</Button>
						)}
						{!isCompanyUser && (
							<Card className="my-2 p-3">
								<div>
									<div className="flex flex-row space-x-4 items-start px-4 py-4">
										<div className="flex flex-col w-full h-full justify-start items-end">
											{code !== null && (
												<CodeEditorWindow
													code={code}
													onChange={(_: any, data: any) => setCode(data)}
													language={language}
												/>
											)}
										</div>
										<div className="right-container flex flex-shrink-0 w-[30%] flex-col">
											<h1 className="font-bold text-xl bg-clip-text bg-gradient-to-r">
												Język programowania
											</h1>
											<p className="text-base mb-4">
												{language?.label || "Nie określono"}
											</p>
											<h1 className="font-bold text-xl bg-clip-text bg-gradient-to-r">
												Pozostały czas
											</h1>
											<Timer submissionId={id} onTimeUpdate={updateTimeLeft} />
											<h1 className="font-bold text-xl bg-clip-text bg-gradient-to-r mt-4 mb-2">
												Wynik
											</h1>
											<div className="flex flex-col items-end">
												<OutputWindow outputDetails={outputDetails} />
												<Button
													onClick={() =>
														handleCompile(
															code as any,
															language,
															testCases,
															functionName,
															setProcessing,
															setOutputDetails
														)
													}
													disabled={!code}
													variant="flat"
													color="success"
													className="mt-4 w-full cursor-pointer"
												>
													{processing ? "Procesowanie..." : "Wykonaj"}
												</Button>
												<Button
													onClick={handleEvaluation}
													disabled={!code}
													variant="flat"
													color="warning"
													className="mt-4 w-full cursor-pointer"
												>
													{evaluationProcessing
														? "Procesowanie..."
														: "Prześlij zadanie"}
												</Button>
											</div>
											<OutputDetails outputDetails={outputDetails} />
										</div>
									</div>
								</div>
							</Card>
						)}
					</>
				)}
			</CardBody>
			<Modal
				isOpen={resultsModalVisible}
				onClose={handleCloseResultsModal}
				hideCloseButton
			>
				<ModalContent>
					<ModalHeader>Wyniki testów</ModalHeader>
					<ModalBody>
						<p className="text-md font-bold">
							Pomyślnie wykonane testy: {correctCount} / {totalCount}
						</p>
						<Divider className="" />
						{evaluationResults.map((result: any, index: any) => (
							<div key={index} className="flex flex-row space-x-1">
								<p className="text-sm font-mono">Wynik testu {index + 1}:</p>
								{result.isCorrect ? (
									<p className="text-sm font-mono text-green-500">Sukces</p>
								) : (
									<p className="text-sm font-mono text-red-500">Błąd</p>
								)}
							</div>
						))}
					</ModalBody>
					<ModalFooter>
						<Button
							onClick={handleCloseResultsModal}
							variant="flat"
							color="primary"
						>
							Zamknij
						</Button>
					</ModalFooter>
				</ModalContent>
			</Modal>
		</Card>
	);
}
