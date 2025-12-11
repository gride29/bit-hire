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
	dataTypes,
} from "@/components/submission/util/taskOptions";
import { statusTranslations } from "@/components/submission/util/statusTranslations";
import {
	handleCompile,
	handleEvaluate,
} from "@/components/submission/util/evaluationHandler";
import Timer from "@/components/submission/Timer";
import { useRouter } from "next/navigation";
import { FaTrash } from "react-icons/fa";
import { Editor } from "@monaco-editor/react";
import { parseFunction } from "@/utils/codeParser";
import { Language } from "@/components/submission/LanguagesDropdown";
import TestCaseExample from "@/components/task/TestCaseExample";
import { validateTestCases } from "@/utils/testCaseValidator";
import { Submission, Task, TestCase, EvaluationResult } from "@/types";

interface SubmissionPageProps {
	params: {
		id: string;
	};
}

interface OutputDetails {
	status?: { id: number; description: string };
	memory?: number;
	time?: string;
	stdout?: string;
	stderr?: string;
	compile_output?: string;
}

export default function SubmissionPage({ params }: SubmissionPageProps) {
	const { id } = params;
	const router = useRouter();
	const [submission, setSubmission] = useState<Submission | null>(null);
	const [code, setCode] = useState<string | null>(null);
	const [customInput, setCustomInput] = useState("");
	const [outputDetails, setOutputDetails] = useState<OutputDetails | null>(
		null
	);
	const [processing, setProcessing] = useState<boolean>(false);
	const [evaluationProcessing, setEvaluationProcessing] =
		useState<boolean>(false);
	const [language, setLanguage] = useState(languageOptions[0]);
	const [taskDescription, setTaskDescription] = useState("");
	const [taskCategory, setTaskCategory] = useState("");
	const [taskDifficulty, setTaskDifficulty] = useState("");
	const [isCompanyUser, setIsCompanyUser] = useState(false);
	const [tasks, setTasks] = useState<Task[]>([]);
	const [newTaskDescription, setNewTaskDescription] = useState("");
	const [newTaskCategory, setNewTaskCategory] = useState(categories[0]);
	const [newTaskDifficulty, setNewTaskDifficulty] = useState(difficulties[0]);
	const [newTaskCodeScaffold, setNewTaskCodeScaffold] = useState("");
	const [newTaskFunctionName, setNewTaskFunctionName] = useState("");
	const [testCases, setTestCases] = useState<TestCase[]>([]);
	const [newTestCases, setNewTestCases] = useState<TestCase[]>([]);
	const [testCasesJson, setTestCasesJson] = useState("");
	const [testCasesError, setTestCasesError] = useState("");
	const [functionName, setFunctionName] = useState("");
	const [taskId, setTaskId] = useState("");
	const [currentPage, setCurrentPage] = useState(1);
	const [tasksPerPage] = useState(5);
	const [resultsModalVisible, setResultsModalVisible] = useState(false);
	const [evaluationResults, setEvaluationResults] = useState<
		EvaluationResult[]
	>([]);
	const [timeLeft, setTimeLeft] = useState(3600);
	const [newTaskLanguage, setNewTaskLanguage] = useState<Language>(
		languageOptions[0]
	);
	const [syntaxErrors, setSyntaxErrors] = useState<string[]>([]);
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [isEditModalOpen, setIsEditModalOpen] = useState(false);
	const [editingTask, setEditingTask] = useState<Task | null>(null);
	const [editingTestCasesJson, setEditingTestCasesJson] = useState("");
	const [editingTestCasesError, setEditingTestCasesError] = useState("");
	const [editingFunctionName, setEditingFunctionName] = useState("");
	const [newTaskInputType, setNewTaskInputType] = useState("array");
	const [newTaskOutputType, setNewTaskOutputType] = useState("number");
	const [taskInputType, setTaskInputType] = useState("");
	const [taskOutputType, setTaskOutputType] = useState("");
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

	const fetchSubmission = async (id: string) => {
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
			setTaskCategory(response.data.category);
			setTaskDifficulty(response.data.difficulty);
			setCode(response.data.codeScaffold);
			setTestCases(response.data.testCases);
			setFunctionName(response.data.functionName);
			setTaskInputType(response.data.inputType);
			setTaskOutputType(response.data.outputType);
			const taskLanguage = languageOptions.find(
				(lang) => lang.id === parseInt(response.data.language)
			);
			setLanguage(taskLanguage || languageOptions[0]);
		} catch (error) {
			console.error("Error fetching task description:", error);
		}
	};

	const handleDownloadCV = async (cvFileId: string | undefined) => {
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
				`/v1/job-service/task/${selectedTaskId}/addSubmission/${submission?.id}`,
				{
					headers: {
						Authorization: `Bearer ${token}`,
					},
				}
			);

			const notificationData = {
				jobName: submission?.jobPosition,
				submissionId: submission?.id,
				candidateName:
					(submission?.name || "") + " " + (submission?.surname || ""),
				candidateEmail: submission?.email,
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

			if (submission?.id) {
				handleStatusChange(submission.id, "ASSIGN_TASK");
			}
		} catch (error: unknown) {
			const axiosError = error as { response?: { status: number } };
			if (axiosError.response?.status === 400 && submission?.id) {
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
					`/v1/job-service/task/${taskIdToRemove}/removeSubmission/${submission?.id}`,
					{
						headers: {
							Authorization: `Bearer ${token}`,
						},
					}
				);

				await axios.get(
					`/v1/job-service/task/${selectedTaskId}/addSubmission/${submission?.id}`,
					{
						headers: {
							Authorization: `Bearer ${token}`,
						},
					}
				);
			}
			if (submission?.id) {
				handleStatusChange(submission.id, "ASSIGN_TASK");
			}
		}
	};

	const handleDeleteTask = async (taskId: string) => {
		try {
			const task = tasks.find((t) => t.id === taskId);
			if (task?.author !== username) {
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
			setTasks((prevTasks) => prevTasks.filter((t) => t.id !== taskId));
		} catch (error) {
			console.error("Error deleting task:", error);
			alert("Wystąpił błąd podczas usuwania zadania.");
		}
	};

	const handleRemoveTaskSubmission = async () => {
		try {
			console.log(taskId, "taskId");
			console.log(submission?.id, "submission");
			await axios.delete(
				`/v1/job-service/task/${taskId}/removeSubmission/${submission?.id}`,
				{
					headers: {
						Authorization: `Bearer ${token}`,
					},
				}
			);
			if (submission?.id) {
				handleStatusChange(submission.id, "UNDER_REVIEW");
			}
		} catch (error) {
			console.error("Error removing task from submission:", error);
		}
	};

	const handleEvaluation = async () => {
		const results = await handleEvaluate(
			code || "",
			language,
			testCases,
			functionName,
			setEvaluationProcessing,
			id,
			timeLeft,
			taskInputType,
			taskOutputType
		);
		setEvaluationResults(results);
		setResultsModalVisible(true);
	};

	const handleCloseResultsModal = () => {
		setResultsModalVisible(false);
		if (submission?.id) {
			handleStatusChange(submission.id, "TASK_COMPLETED");
		}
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

	const displayTask = (submission: Submission, isCompanyUser: boolean) => {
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

	const displayCreateTask = (
		submission: Submission,
		isCompanyUser: boolean
	) => {
		if (isCompanyUser && submission.status !== "ASSIGN_TASK") {
			return true;
		} else {
			return false;
		}
	};

	const correctCount = evaluationResults.filter(
		(result) => result.isCorrect
	).length;
	const totalCount = evaluationResults.length;

	const formatTime = (seconds: number) => {
		const minutes = Math.floor(seconds / 60);
		const remainingSeconds = seconds % 60;
		return `${minutes.toString().padStart(2, "0")}:${remainingSeconds
			.toString()
			.padStart(2, "0")}`;
	};

	const handleAddTestCases = () => {
		try {
			const parsedTestCases = JSON.parse(testCasesJson);

			const isValid = parsedTestCases.every(
				(testCase: { input: unknown; expectedOutput: unknown }) =>
					validateTestCaseTypes(testCase, newTaskInputType, newTaskOutputType)
			);

			if (!isValid) {
				setTestCasesError(
					"Typy danych w przypadkach testowych nie zgadzają się z zadeklarowanymi typami zadania"
				);
				return;
			}

			const formattedTestCases = parsedTestCases.map(
				(testCase: { input: unknown; expectedOutput: unknown }) => {
					let input: string = testCase.input as string;
					let output: string = testCase.expectedOutput as string;

					switch (newTaskInputType) {
						case "string":
							input =
								typeof testCase.input === "string"
									? `"${testCase.input.replace(/^"|"$/g, "")}"`
									: `"${testCase.input}"`;
							break;
						case "array":
						case "matrix":
							input =
								typeof testCase.input === "string"
									? testCase.input
									: JSON.stringify(testCase.input);
							break;
						case "boolean":
							input =
								typeof testCase.input === "boolean"
									? testCase.input.toString()
									: String(testCase.input);
							break;
						case "number":
							input = String(testCase.input);
							break;
					}

					switch (newTaskOutputType) {
						case "string":
							output =
								typeof testCase.expectedOutput === "string"
									? `"${testCase.expectedOutput.replace(/^"|"$/g, "")}"`
									: `"${testCase.expectedOutput}"`;
							break;
						case "array":
						case "matrix":
							output =
								typeof testCase.expectedOutput === "string"
									? testCase.expectedOutput
									: JSON.stringify(testCase.expectedOutput);
							break;
						case "boolean":
							output =
								typeof testCase.expectedOutput === "boolean"
									? testCase.expectedOutput.toString()
									: String(testCase.expectedOutput);
							break;
						case "number":
							output = String(testCase.expectedOutput);
							break;
					}

					return {
						input,
						expectedOutput: output,
						inputType: newTaskInputType,
						outputType: newTaskOutputType,
					};
				}
			);

			setNewTestCases(formattedTestCases);
			setTestCasesJson("");
			setTestCasesError("");
		} catch (error) {
			setTestCasesError("Błąd podczas parsowania JSON");
		}
	};

	function getEditorLanguage(language: string): string {
		const languageMap: { [key: string]: string } = {
			JavaScript: "javascript",
			Python: "python",
			Java: "java",
			"C++": "cpp",
		};

		const languageOption = languageOptions.find(
			(lang) => lang.id.toString() === language
		);
		if (languageOption) {
			return languageMap[languageOption.name] || "javascript";
		}

		return "javascript";
	}

	const handleNewTaskLanguageChange = (newLanguage: Language) => {
		setNewTaskLanguage(newLanguage);

		if (newTaskCodeScaffold) {
			try {
				const parsedFunction = parseFunction(
					newTaskCodeScaffold,
					newLanguage.name
				);
				setNewTaskFunctionName(parsedFunction.name);
			} catch (error) {
				console.error("Error parsing function:", error);
				setNewTaskFunctionName("");
			}
		}
	};

	const handleEditTaskLanguageChange = (newLanguage: Language) => {
		if (!editingTask) return;

		setEditingTask({
			...editingTask,
			language: newLanguage.id.toString(),
		});

		if (editingTask.codeScaffold) {
			try {
				const parsedFunction = parseFunction(
					editingTask.codeScaffold,
					newLanguage.name
				);
				setEditingFunctionName(parsedFunction.name);
			} catch (error) {
				console.error("Error parsing function:", error);
				setEditingFunctionName("");
			}
		}
	};

	const handleSubmit = async () => {
		if (!newTaskDescription?.trim()) {
			alert("Wprowadź opis zadania.");
			return;
		}

		if (!newTaskCategory?.trim()) {
			alert("Wybierz kategorię zadania.");
			return;
		}

		if (!newTaskDifficulty?.trim()) {
			alert("Wybierz poziom trudności zadania.");
			return;
		}

		if (!newTaskCodeScaffold?.trim()) {
			alert("Wprowadź kod zadania.");
			return;
		}

		if (!newTaskFunctionName) {
			alert(
				"Nie wykryto nazwy funkcji w kodzie. Upewnij się, że kod zawiera definicję funkcji."
			);
			return;
		}

		if (!newTaskLanguage) {
			alert("Wybierz język programowania.");
			return;
		}

		if (newTestCases.length === 0) {
			alert("Dodaj przynajmniej jeden przypadek testowy.");
			return;
		}

		try {
			setIsSubmitting(true);
			const response = await axios.post(
				`/v1/job-service/task/create`,
				{
					description: newTaskDescription,
					category: newTaskCategory,
					difficulty: newTaskDifficulty,
					codeScaffold: newTaskCodeScaffold,
					functionName: newTaskFunctionName,
					testCases: newTestCases,
					author: username,
					language: newTaskLanguage.id,
					inputType: newTaskInputType,
					outputType: newTaskOutputType,
				},
				{
					headers: {
						Authorization: `Bearer ${token}`,
					},
				}
			);

			const createdTask = response.data;

			setTasks((prevTasks) => [...prevTasks, createdTask]);

			setNewTaskDescription("");
			setNewTaskCategory(categories[0]);
			setNewTaskDifficulty(difficulties[0]);
			setNewTaskCodeScaffold("");
			setNewTaskFunctionName("");
			setNewTestCases([]);

			alert("Zadanie zostało pomyślnie utworzone.");
		} catch (error) {
			console.error("Error submitting task:", error);
			alert("Wystąpił błąd podczas przesyłania zadania");
		} finally {
			setIsSubmitting(false);
		}
	};

	const handleEditTask = (task: Task) => {
		if (task.author !== username) {
			alert(
				"Nie możesz edytować tego zadania, ponieważ nie jesteś jego autorem."
			);
			return;
		}

		const formattedTestCases = task.testCases.map((testCase: TestCase) => ({
			input: JSON.parse(testCase.input),
			expectedOutput: JSON.parse(testCase.expectedOutput),
			inputType: testCase.inputType,
			outputType: testCase.outputType,
		}));

		setEditingTask({
			...task,
			testCases: formattedTestCases,
		});
		setEditingFunctionName(task.functionName);
		setEditingTestCasesJson(
			JSON.stringify(
				formattedTestCases,
				(key, value) => {
					if (
						Array.isArray(value) &&
						(key === "input" || key === "expectedOutput")
					) {
						if (value.length > 0 && Array.isArray(value[0])) {
							const formattedArray = value
								.map((subArray) => `[${subArray.join(", ")}]`)
								.join(", ");
							return `[${formattedArray}]`;
						} else {
							return value.length > 0 ? `[${value.join(", ")}]` : "[]";
						}
					}
					return value;
				},
				2
			)
		);
		setIsEditModalOpen(true);
	};

	const handleUpdateTestCases = () => {
		try {
			const parsedTestCases = JSON.parse(editingTestCasesJson);

			const isValid = parsedTestCases.every(
				(testCase: { input: unknown; expectedOutput: unknown }) =>
					validateTestCaseTypes(
						testCase,
						editingTask?.inputType || "",
						editingTask?.outputType || ""
					)
			);

			if (!isValid) {
				setEditingTestCasesError(
					"Typy danych w przypadkach testowych nie zgadzają się z zadeklarowanymi typami zadania"
				);
				return;
			}

			if (editingTask) {
				setEditingTask({
					...editingTask,
					testCases: parsedTestCases,
				});
			}
			setEditingTestCasesError("");
		} catch (error) {
			setEditingTestCasesError("Błąd podczas parsowania JSON");
		}
	};

	const handleSaveTask = async (editedTask: Task | null) => {
		if (!editingFunctionName) {
			alert(
				"Nie wykryto nazwy funkcji w kodzie. Upewnij się, że kod zawiera definicję funkcji."
			);
			return;
		}

		try {
			const testCases = JSON.parse(editingTestCasesJson);
			if (testCases.length === 0) {
				alert("Dodaj przynajmniej jeden przypadek testowy.");
				return;
			}

			const isValid = testCases.every(
				(testCase: { input: unknown; expectedOutput: unknown }) =>
					validateTestCaseTypes(
						testCase,
						editingTask?.inputType || "",
						editingTask?.outputType || ""
					)
			);

			if (!isValid) {
				alert(
					"Typy danych w przypadkach testowych nie zgadzają się z zadeklarowanymi typami zadania"
				);
				return;
			}

			const formattedTestCases = testCases.map(
				(testCase: { input: unknown; expectedOutput: unknown }) => {
					let input: string = testCase.input as string;
					let output: string = testCase.expectedOutput as string;

					switch (editingTask?.inputType) {
						case "string":
							input =
								typeof testCase.input === "string"
									? `"${testCase.input.replace(/^"|"$/g, "")}"`
									: `"${testCase.input}"`;
							break;
						case "array":
						case "matrix":
							input =
								typeof testCase.input === "string"
									? testCase.input
									: JSON.stringify(testCase.input);
							break;
						case "boolean":
							input =
								typeof testCase.input === "boolean"
									? testCase.input.toString()
									: String(testCase.input);
							break;
						case "number":
							input = String(testCase.input);
							break;
					}

					switch (editingTask?.outputType) {
						case "string":
							output =
								typeof testCase.expectedOutput === "string"
									? `"${testCase.expectedOutput.replace(/^"|"$/g, "")}"`
									: `"${testCase.expectedOutput}"`;
							break;
						case "array":
						case "matrix":
							output =
								typeof testCase.expectedOutput === "string"
									? testCase.expectedOutput
									: JSON.stringify(testCase.expectedOutput);
							break;
						case "boolean":
							output =
								typeof testCase.expectedOutput === "boolean"
									? testCase.expectedOutput.toString()
									: String(testCase.expectedOutput);
							break;
						case "number":
							output = String(testCase.expectedOutput);
							break;
					}

					return {
						input,
						expectedOutput: output,
						inputType: editingTask?.inputType || "",
						outputType: editingTask?.outputType || "",
					};
				}
			);

			if (!editedTask) return;

			const updateRequest = {
				id: editedTask.id,
				description: editedTask.description,
				category: editedTask.category,
				difficulty: editedTask.difficulty,
				codeScaffold: editedTask.codeScaffold,
				functionName: editingFunctionName,
				testCases: formattedTestCases,
				language: editedTask.language,
				inputType: editedTask.inputType,
				outputType: editedTask.outputType,
			};

			console.log("Task to be updated:", updateRequest);

			const response = await axios.put(
				`/v1/job-service/task/update`,
				updateRequest,
				{
					headers: {
						Authorization: `Bearer ${token}`,
					},
				}
			);

			setTasks(
				tasks.map((task) => (task.id === editedTask?.id ? response.data : task))
			);

			setIsEditModalOpen(false);
			setEditingTask(null);
			alert("Zadanie zostało zaktualizowane.");
		} catch (error) {
			console.error("Error updating task:", error);
			alert("Wystąpił błąd podczas aktualizacji zadania.");
		}
	};

	const validateTestCaseTypes = (
		testCase: { input: unknown; expectedOutput: unknown },
		inputType: string,
		outputType: string
	) => {
		try {
			let input = testCase.input;
			let output = testCase.expectedOutput;

			if (typeof input === "string" && input !== "true" && input !== "false") {
				try {
					input = JSON.parse(input);
				} catch (e) {}
			}
			if (
				typeof output === "string" &&
				output !== "true" &&
				output !== "false"
			) {
				try {
					output = JSON.parse(output);
				} catch (e) {}
			}

			switch (inputType) {
				case "string":
					if (typeof input !== "string")
						throw new Error("Input must be a string");
					testCase.input = `"${input.replace(/^"|"$/g, "")}"`;
					break;
				case "array":
					if (!Array.isArray(input)) throw new Error("Input must be an array");
					testCase.input = JSON.stringify(input);
					break;
				case "number":
					if (typeof input !== "number")
						throw new Error("Input must be a number");
					testCase.input = input.toString();
					break;
				case "matrix":
					if (!Array.isArray(input) || !input.every(Array.isArray))
						throw new Error("Input must be a 2D array");
					testCase.input = JSON.stringify(input);
					break;
				case "boolean":
					if (typeof input === "string") {
						input = input === "true";
					}
					if (typeof input !== "boolean")
						throw new Error("Input must be a boolean");
					testCase.input = input.toString();
					break;
			}

			switch (outputType) {
				case "string":
					if (typeof output !== "string")
						throw new Error("Output must be a string");
					testCase.expectedOutput = `"${output.replace(/^"|"$/g, "")}"`;
					break;
				case "array":
					if (!Array.isArray(output))
						throw new Error("Output must be an array");
					testCase.expectedOutput = JSON.stringify(output);
					break;
				case "number":
					if (typeof output !== "number")
						throw new Error("Output must be a number");
					testCase.expectedOutput = output.toString();
					break;
				case "matrix":
					if (!Array.isArray(output) || !output.every(Array.isArray))
						throw new Error("Output must be a 2D array");
					testCase.expectedOutput = JSON.stringify(output);
					break;
				case "boolean":
					if (typeof output === "string") {
						output = output === "true";
					}
					if (typeof output !== "boolean")
						throw new Error("Output must be a boolean");
					testCase.expectedOutput = output.toString();
					break;
			}

			return true;
		} catch (error) {
			return false;
		}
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
							{submission?.creationTimestamp
								? new Date(submission.creationTimestamp).toLocaleString()
								: "Nie podano"}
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
								{currentTasks.map((task) => (
									<Card
										key={task.id}
										className="p-4 mb-2 text-left cursor-pointer relative w-full"
										isPressable
										onPress={() => handleEditTask(task)}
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
										<div className="absolute bottom-2 right-2 flex items-center gap-2">
											<Button
												variant="flat"
												color="primary"
												className="flex items-center"
												onClick={(e) => {
													e.stopPropagation();
													handleAssignTask(task.id);
												}}
											>
												Przydziel
											</Button>
											{task.author === username && (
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
											)}
										</div>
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
							<div className="mt-8">
								<div className="space-y-6">
									<Textarea
										label="Opis zadania"
										placeholder="Wprowadź opis zadania..."
										value={newTaskDescription}
										onChange={(e) => setNewTaskDescription(e.target.value)}
									/>

									<LanguagesDropdown
										language={newTaskLanguage}
										onLanguageChange={handleNewTaskLanguageChange}
									/>

									<Select
										label="Kategoria"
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

									<div className="space-y-2">
										<label className="text-md font-medium">
											Początkowy kod funkcji
										</label>
										<Editor
											height="300px"
											language={getEditorLanguage(
												newTaskLanguage.id.toString()
											)}
											value={newTaskCodeScaffold}
											onChange={(value) => {
												setNewTaskCodeScaffold(value || "");
												if (!value || value.trim() === "") {
													setNewTaskFunctionName("");
													return;
												}
												try {
													const parsedFunction = parseFunction(
														value,
														newTaskLanguage.name
													);
													setNewTaskFunctionName(parsedFunction.name);
												} catch (error) {
													setNewTaskFunctionName("");
												}
											}}
											options={{
												minimap: { enabled: false },
												lineNumbers: "on",
												roundedSelection: false,
												readOnly: false,
												theme: "vs-light",
											}}
										/>
										{syntaxErrors.length > 0 && (
											<div className="mt-2 text-red-500">
												<p className="font-bold">Błędy składni:</p>
												<ul className="list-disc pl-5">
													{syntaxErrors.map((error, index) => (
														<li key={index}>{error}</li>
													))}
												</ul>
											</div>
										)}
									</div>

									<div>
										<label className="block text-md font-medium">
											Wykryta nazwa funkcji:
										</label>
										<div className="mt-1 p-2 w-full rounded-md border border-gray-300 bg-gray-50">
											<span className="text-gray-900">
												{newTaskFunctionName || "Nie wykryto nazwy"}
											</span>
										</div>
									</div>

									<div className="space-y-6">
										<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
											<div className="space-y-2">
												<Select
													label="Typ danych wejściowych"
													value={newTaskInputType}
													defaultSelectedKeys={["array"]}
													onChange={(e) => setNewTaskInputType(e.target.value)}
												>
													{dataTypes.map((type) => (
														<SelectItem key={type.value} value={type.value}>
															{type.label}
														</SelectItem>
													))}
												</Select>
												<div className="text-sm text-gray-600 mt-1">
													{
														dataTypes.find((t) => t.value === newTaskInputType)
															?.description
													}
												</div>
											</div>

											<div className="space-y-2">
												<Select
													label="Typ danych wyjściowych"
													value={newTaskOutputType}
													defaultSelectedKeys={["number"]}
													onChange={(e) => setNewTaskOutputType(e.target.value)}
												>
													{dataTypes.map((type) => (
														<SelectItem key={type.value} value={type.value}>
															{type.label}
														</SelectItem>
													))}
												</Select>
												<div className="text-sm text-gray-600 mt-1">
													{
														dataTypes.find((t) => t.value === newTaskOutputType)
															?.description
													}
												</div>
											</div>
										</div>

										<Card className="p-4 bg-gray-50">
											<h4 className="text-md font-semibold mb-2">
												Przykład formatu danych:
											</h4>
											<div className="space-y-2">
												<p className="text-sm">
													<span className="font-medium">
														Wejście (
														{
															dataTypes.find(
																(t) => t.value === newTaskInputType
															)?.label
														}
														):
													</span>{" "}
													{
														dataTypes.find((t) => t.value === newTaskInputType)
															?.example
													}
												</p>
												<p className="text-sm">
													<span className="font-medium">
														Wyjście (
														{
															dataTypes.find(
																(t) => t.value === newTaskOutputType
															)?.label
														}
														):
													</span>{" "}
													{
														dataTypes.find((t) => t.value === newTaskOutputType)
															?.example
													}
												</p>
											</div>
										</Card>

										<TestCaseExample
											inputType={newTaskInputType}
											outputType={newTaskOutputType}
										/>
									</div>

									<Textarea
										label="Przypadki testowe (format JSON)"
										placeholder="Wprowadź przypadki testowe w formacie JSON..."
										value={testCasesJson}
										onChange={(e) => setTestCasesJson(e.target.value)}
										rows={8}
									/>
									{testCasesError && (
										<p className="text-red-500 text-sm">{testCasesError}</p>
									)}
									<Button
										color="primary"
										onClick={handleAddTestCases}
										className="mt-2 w-full"
									>
										Dodaj przypadki testowe
									</Button>

									{/* Wyświetlanie dodanych przypadków testowych */}
									{newTestCases.length > 0 && (
										<div className="mt-4">
											<h3 className="text-lg font-semibold mb-2">
												Dodane przypadki testowe:
											</h3>
											<div className="space-y-2">
												{newTestCases.map((testCase, index) => (
													<div
														key={index}
														className="p-3 bg-gray-50 rounded-lg flex justify-between items-start"
													>
														<div>
															<p className="text-sm">
																<span className="font-medium">
																	Dane wejściowe:
																</span>{" "}
																{testCase.input}
															</p>
															<p className="text-sm">
																<span className="font-medium">
																	Oczekiwany wynik:
																</span>{" "}
																{testCase.expectedOutput}
															</p>
														</div>
														<Button
															color="danger"
															size="sm"
															onClick={() =>
																setNewTestCases(
																	newTestCases.filter((_, i) => i !== index)
																)
															}
														>
															Usuń
														</Button>
													</div>
												))}
											</div>
										</div>
									)}

									<Button
										onClick={handleSubmit}
										variant="flat"
										color="primary"
										className="w-full"
										disabled={syntaxErrors.length > 0 || isSubmitting}
									>
										Utwórz zadanie
									</Button>
								</div>
							</div>
						</div>
					)}
				{displayTask(submission, isCompanyUser) && (
					<>
						<Divider className="mt-12 mb-10" />
						<div className="space-y-4">
							<div className="flex justify-between items-start">
								<h2 className="text-2xl font-bold ml-1.5">
									Zadanie rekrutacyjne
								</h2>
								<div className="flex gap-2 mt-2">
									<span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
										{taskCategory}
									</span>
									<span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm">
										{taskDifficulty}
									</span>
									<span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
										{language?.label || "Nieznany język"}
									</span>
								</div>
							</div>
							<div className="space-y-2">
								<h3 className="text-lg font-semibold ml-1.5">Treść zadania</h3>
								<p className="px-1.5 py-2 text-gray-700">{taskDescription}</p>
							</div>
						</div>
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
									<p className="text-base">
										{formatTime(submission.timeUsed || 0)}
									</p>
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
													onChange={(_action: string, data: string) =>
														setCode(data)
													}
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
															code || "",
															language,
															testCases,
															functionName,
															setProcessing,
															setOutputDetails,
															taskInputType,
															taskOutputType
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
						{evaluationResults.map((result, index) => (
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
			<Modal
				isOpen={isEditModalOpen}
				onClose={() => {
					setIsEditModalOpen(false);
					setEditingTask(null);
				}}
				size="3xl"
				scrollBehavior="inside"
			>
				<ModalContent>
					<ModalHeader className="border-b">Edytuj zadanie</ModalHeader>
					<ModalBody className="max-h-[70vh] overflow-y-auto">
						{editingTask && (
							<div className="space-y-4">
								<Textarea
									label="Opis zadania"
									value={editingTask.description}
									onChange={(e) =>
										setEditingTask({
											...editingTask,
											description: e.target.value,
										})
									}
								/>
								<div className="grid grid-cols-2 gap-4">
									<Select
										label="Kategoria"
										selectedKeys={[editingTask.category]}
										onChange={(e) =>
											setEditingTask({
												...editingTask,
												category: e.target.value,
											})
										}
									>
										{categories.map((category) => (
											<SelectItem key={category} value={category}>
												{category}
											</SelectItem>
										))}
									</Select>
									<Select
										label="Poziom trudności"
										selectedKeys={[editingTask.difficulty]}
										onChange={(e) =>
											setEditingTask({
												...editingTask,
												difficulty: e.target.value,
											})
										}
									>
										{difficulties.map((difficulty) => (
											<SelectItem key={difficulty} value={difficulty}>
												{difficulty}
											</SelectItem>
										))}
									</Select>
								</div>
								<LanguagesDropdown
									language={
										languageOptions.find(
											(lang) => lang.id === parseInt(editingTask.language)
										) || languageOptions[0]
									}
									onLanguageChange={handleEditTaskLanguageChange}
								/>
								<div className="text-sm">
									<span className="font-medium">Wykryta nazwa funkcji: </span>
									<span>{editingFunctionName || "Nie wykryto"}</span>
								</div>
								<Editor
									height="300px"
									language={getEditorLanguage(editingTask.language)}
									value={editingTask.codeScaffold}
									onChange={(value) => {
										setEditingTask({
											...editingTask,
											codeScaffold: value || "",
										});
										if (value) {
											try {
												const parsedFunction = parseFunction(
													value,
													languageOptions.find(
														(lang) => lang.id === parseInt(editingTask.language)
													)?.name || "JavaScript"
												);
												setEditingFunctionName(parsedFunction.name);
											} catch (error) {
												setEditingFunctionName("");
											}
										} else {
											setEditingFunctionName("");
										}
									}}
									options={{
										minimap: { enabled: false },
										lineNumbers: "on",
										roundedSelection: false,
										readOnly: false,
										theme: "vs-light",
									}}
								/>
								<div className="space-y-4">
									<h3 className="text-lg font-semibold">Przypadki testowe</h3>
									<div className="space-y-4">
										<div className="grid grid-cols-2 gap-4">
											<Select
												label="Typ danych wejściowych"
												selectedKeys={[editingTask.inputType]}
												onChange={(e) =>
													setEditingTask({
														...editingTask,
														inputType: e.target.value,
													})
												}
											>
												{dataTypes.map((type) => (
													<SelectItem key={type.value} value={type.value}>
														{type.label}
													</SelectItem>
												))}
											</Select>
											<Select
												label="Typ danych wyjściowych"
												selectedKeys={[editingTask.outputType]}
												onChange={(e) =>
													setEditingTask({
														...editingTask,
														outputType: e.target.value,
													})
												}
											>
												{dataTypes.map((type) => (
													<SelectItem key={type.value} value={type.value}>
														{type.label}
													</SelectItem>
												))}
											</Select>
										</div>
										<div className="grid grid-cols-2 gap-4">
											<div className="text-sm text-gray-600">
												{
													dataTypes.find(
														(t) => t.value === editingTask.inputType
													)?.description
												}
											</div>
											<div className="text-sm text-gray-600">
												{
													dataTypes.find(
														(t) => t.value === editingTask.outputType
													)?.description
												}
											</div>
										</div>
									</div>
									<Textarea
										label="Przypadki testowe (format JSON)"
										value={editingTestCasesJson}
										onChange={(e) => setEditingTestCasesJson(e.target.value)}
										rows={8}
									/>
									{editingTestCasesError && (
										<p className="text-red-500 text-sm">
											{editingTestCasesError}
										</p>
									)}
									<Button
										color="primary"
										className="w-full"
										onPress={handleUpdateTestCases}
									>
										Aktualizuj przypadki testowe
									</Button>

									{/* Wyświetlanie aktualnych przypadków testowych */}
									{editingTask.testCases &&
										editingTask.testCases.length > 0 && (
											<div className="mt-4">
												<h4 className="text-lg font-semibold mb-2">
													Aktualne przypadki testowe:
												</h4>
												<div className="space-y-2">
													{editingTask.testCases.map(
														(testCase: TestCase, index: number) => {
															const displayInput =
																typeof testCase.input === "string"
																	? testCase.input === "true" ||
																	  testCase.input === "false"
																		? testCase.input === "true"
																		: testCase.input.startsWith("[") ||
																		  testCase.input.startsWith("{")
																		? JSON.parse(testCase.input)
																		: testCase.input.replace(/^"|"$/g, "")
																	: testCase.input;

															const displayOutput =
																typeof testCase.expectedOutput === "string"
																	? testCase.expectedOutput === "true" ||
																	  testCase.expectedOutput === "false"
																		? testCase.expectedOutput === "true"
																		: testCase.expectedOutput.startsWith("[") ||
																		  testCase.expectedOutput.startsWith("{")
																		? JSON.parse(testCase.expectedOutput)
																		: testCase.expectedOutput.replace(
																				/^"|"$/g,
																				""
																		  )
																	: testCase.expectedOutput;

															return (
																<div
																	key={index}
																	className="p-3 bg-gray-50 rounded-lg flex justify-between items-start"
																>
																	<div>
																		<p className="text-sm">
																			<span className="font-medium">
																				Dane wejściowe:{" "}
																			</span>
																			{typeof displayInput === "boolean"
																				? displayInput.toString()
																				: Array.isArray(displayInput)
																				? JSON.stringify(displayInput)
																				: displayInput}
																		</p>
																		<p className="text-sm">
																			<span className="font-medium">
																				Oczekiwany wynik:{" "}
																			</span>
																			{typeof displayOutput === "boolean"
																				? displayOutput.toString()
																				: Array.isArray(displayOutput)
																				? JSON.stringify(displayOutput)
																				: displayOutput}
																		</p>
																	</div>
																	<Button
																		color="danger"
																		size="sm"
																		onClick={() => {
																			const newTestCases = [
																				...editingTask.testCases,
																			];
																			newTestCases.splice(index, 1);
																			setEditingTask({
																				...editingTask,
																				testCases: newTestCases,
																			});
																			setEditingTestCasesJson(
																				JSON.stringify(
																					newTestCases,
																					(key, value) => {
																						if (
																							Array.isArray(value) &&
																							key === "input"
																						) {
																							return value.length > 0
																								? `[${value.join(", ")}]`
																								: "[]";
																						}
																						return value;
																					},
																					2
																				)
																			);
																		}}
																	>
																		Usuń
																	</Button>
																</div>
															);
														}
													)}
												</div>
											</div>
										)}
								</div>
							</div>
						)}
					</ModalBody>
					<ModalFooter className="border-t">
						<Button
							color="danger"
							variant="light"
							onPress={() => setIsEditModalOpen(false)}
						>
							Anuluj
						</Button>
						<Button color="primary" onPress={() => handleSaveTask(editingTask)}>
							Zapisz
						</Button>
					</ModalFooter>
				</ModalContent>
			</Modal>
		</Card>
	);
}
