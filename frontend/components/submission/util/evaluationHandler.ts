import axios from "axios";
import { getCookie } from "cookies-next";

// Nowa funkcja pomocnicza do formatowania inputu
const formatInput = (input: string | any[], type: string) => {
	// If input is already an array and type is array, return it directly
	if (Array.isArray(input)) {
		return input;
	}

	switch (type) {
		case "array":
			try {
				// For array type, just return the input as is if it's already in array format
				// This will handle inputs like "[1,8,6,2,5,4,8,3,7]"
				return input;
			} catch {
				return input;
			}
		case "string":
			// Usuń wszystkie cudzysłowy i zwróć czysty string
			return input.toString().replace(/^"|"$/g, "");
		case "number":
			return input.toString();
		case "matrix":
			try {
				const parsedInput =
					typeof input === "string" ? JSON.parse(input) : input;
				return parsedInput;
			} catch {
				return input;
			}
		default:
			return input;
	}
};

// Nowa funkcja do formatowania outputu
const formatOutput = (output: string, type: string) => {
	let parsedOutput;
	try {
		// Usuń whitespace i newlines z outputu
		const cleanOutput = output.trim();
		parsedOutput = JSON.parse(cleanOutput);
	} catch {
		parsedOutput = output.trim();
	}

	switch (type) {
		case "array":
			// Konwertuj output do standardowego formatu JSON array
			return Array.isArray(parsedOutput)
				? JSON.stringify(parsedOutput)
				: `[${parsedOutput}]`;
		case "string":
			return parsedOutput.toString();
		case "number":
			return Number(parsedOutput).toString();
		case "boolean":
			return parsedOutput.toString().toLowerCase();
		case "matrix":
			// Upewnij się, że macierz jest w poprawnym formacie JSON
			return Array.isArray(parsedOutput)
				? JSON.stringify(parsedOutput)
				: parsedOutput;
		default:
			return parsedOutput.toString();
	}
};

// Zmodyfikowana funkcja getLanguageOutputStatement aby obsługiwać różne typy outputu
const getLanguageOutputStatement = (
	language: any,
	code: string,
	functionName: string,
	input: string,
	inputType: string,
	outputType: string
) => {
	const formattedInput = formatInput(input, inputType);

	switch (language.id) {
		case 62: // Java
			return `import java.util.*;

				class Solution {
					${code}
				}

				class Main {
					public static void main(String[] args) {
						Solution solution = new Solution();
						${getJavaInputSetup(inputType, formattedInput)}
						${getJavaOutputStatement(functionName, outputType)}
					}
				}`;
		case 71: // Python
			return `${code}\n${getPythonOutputStatement(
				functionName,
				formattedInput,
				inputType,
				outputType
			)}`;
		case 63: // JavaScript
			return `${code}\n${getJavaScriptOutputStatement(
				functionName,
				formattedInput,
				outputType
			)}`;
		case 54: // C++
			return `#include <iostream>
					#include <vector>
					#include <string>
					#include <algorithm>
					using namespace std;

					class Solution {
					public:
						${code}
					};

					int main() {
						Solution solution;
						${getCppInputSetup(inputType, formattedInput)}
						${getCppOutputStatement(functionName, outputType)}
						return 0;
					}`;
		default:
			return `${code}\n${getJavaScriptOutputStatement(
				functionName,
				formattedInput,
				outputType
			)}`;
	}
};

// Funkcje pomocnicze dla różnych języków i typów outputu
const getJavaOutputStatement = (functionName: string, outputType: string) => {
	switch (outputType) {
		case "array":
			return `System.out.println(Arrays.toString(solution.${functionName}(input)));`;
		case "matrix":
			return `System.out.println(Arrays.deepToString(solution.${functionName}(input)));`;
		default:
			return `System.out.println(solution.${functionName}(input));`;
	}
};

const getPythonInputSetup = (inputType: string, input: any) => {
	switch (inputType) {
		case "string":
			return `"${input}"`;
		case "array":
			return `[${input}]`;
		case "matrix":
			return JSON.stringify(input).replace(/\[/g, "[").replace(/\]/g, "]");
		case "boolean":
			return (
				input.toString().charAt(0).toUpperCase() + input.toString().slice(1)
			);
		case "number":
			return input;
		default:
			return input;
	}
};

const getPythonOutputStatement = (
	functionName: string,
	input: string,
	inputType: string,
	outputType: string
) => {
	const formattedInput = getPythonInputSetup(inputType, input);

	switch (outputType) {
		case "boolean":
			return `print(str(${functionName}(${formattedInput})).lower())`;
		case "array":
		case "matrix":
			return `import json\nprint(json.dumps(${functionName}(${formattedInput})))`;
		default:
			return `print(${functionName}(${formattedInput}))`;
	}
};

const getJavaScriptOutputStatement = (
	functionName: string,
	input: string,
	outputType: string
) => {
	switch (outputType) {
		case "array":
		case "matrix":
			return `console.log(JSON.stringify(${functionName}(${input})))`;
		case "number":
			return `console.log(${functionName}(${input}))`;
		default:
			return `console.log(${functionName}(${input}))`;
	}
};

const getCppOutputStatement = (functionName: string, outputType: string) => {
	switch (outputType) {
		case "array":
			return `
				auto result = solution.${functionName}(input);
				cout << "[";
				for(int i = 0; i < result.size(); i++) {
					cout << result[i];
					if(i < result.size()-1) cout << ",";
				}
				cout << "]" << endl;`;
		case "matrix":
			return `
				auto result = solution.${functionName}(input);
				cout << "[";
				for(int i = 0; i < result.size(); i++) {
					cout << "[";
					for(int j = 0; j < result[i].size(); j++) {
						cout << result[i][j];
						if(j < result[i].size()-1) cout << ",";
					}
					cout << "]";
					if(i < result.size()-1) cout << ",";
				}
				cout << "]" << endl;`;
		default:
			return `cout << solution.${functionName}(input) << endl;`;
	}
};

// Funkcje pomocnicze dla różnych języków
const getJavaInputSetup = (type: string, input: string | any[]) => {
	switch (type) {
		case "array":
			// If input is already an array, convert it to string and remove brackets
			if (Array.isArray(input)) {
				return `int[] input = {${input.join(",")}};`;
			}
			// If input is a string, remove brackets and any quotes
			const cleanInput = input.toString().replace(/[\[\]'"]/g, "");
			return `int[] input = {${cleanInput}};`;
		case "string":
			// Zakładamy, że input jest już czystym stringiem bez cudzysłowów
			return `String input = "${input}";`;
		case "number":
			return `int input = ${input};`;
		case "matrix":
			try {
				const parsedInput = Array.isArray(input) ? input : JSON.parse(input);
				if (Array.isArray(parsedInput)) {
					const rows = parsedInput.map((row) => `{${row.join(",")}}`).join(",");
					return `int[][] input = {${rows}};`;
				}
			} catch {
				return input;
			}
			break;
		default:
			return `var input = ${input};`;
	}
};

const getJavaMethodParam = (type: string) => {
	switch (type) {
		case "array":
		case "matrix":
		case "string":
		case "number":
			return "input";
		default:
			return "input";
	}
};

const getCppInputSetup = (type: string, input: string) => {
	switch (type) {
		case "array":
			return `vector<int> input{${input.slice(1, -1)}};`;
		case "string":
			return `string input = ${input};`;
		case "number":
			return `int input = ${input};`;
		case "matrix":
			return `vector<vector<int>> input = ${input};`;
		default:
			return `auto input = ${input};`;
	}
};

const getCppMethodParam = (type: string) => {
	switch (type) {
		case "array":
		case "matrix":
		case "string":
		case "number":
			return "input";
		default:
			return "input";
	}
};

export const handleCompile = (
	code: string,
	language: any,
	testCases: any,
	functionName: string,
	setProcessing: any,
	setOutputDetails: any,
	inputType: string,
	outputType: string
) => {
	if (!testCases && !functionName) return;
	setProcessing(true);

	console.log(inputType, outputType);

	const formData = {
		language_id: language.id,
		source_code: btoa(
			getLanguageOutputStatement(
				language,
				code,
				functionName,
				testCases[0].input,
				inputType,
				outputType
			)
		),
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
			checkStatus(token, setProcessing, setOutputDetails);
		})
		.catch((err) => {
			let error = err.response ? err.response.data : err;
			console.log(error);
			setProcessing(false);
		});
};

export const checkStatus = async (
	token: any,
	setProcessing: any,
	setOutputDetails: any
) => {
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
				checkStatus(token, setProcessing, setOutputDetails);
			}, 2000);
			return;
		} else {
			setProcessing(false);
			setOutputDetails(response.data);
			return;
		}
	} catch (err) {
		setProcessing(false);
	}
};

export const handleEvaluate = async (
	code: string,
	language: any,
	testCases: any,
	functionName: string,
	setEvaluationProcessing: any,
	submissionId: any,
	timeLeft: number,
	inputType: string,
	outputType: string
) => {
	if (!testCases && !functionName) return;
	setEvaluationProcessing(true);

	const submissions = testCases.map((testCase: any) => ({
		language_id: language.id,
		source_code: btoa(
			getLanguageOutputStatement(
				language,
				code,
				functionName,
				testCase.input,
				inputType,
				outputType
			)
		),
	}));

	const options = {
		method: "POST",
		url: `${process.env.NEXT_PUBLIC_RAPID_API_URL}/batch?base64_encoded=true`,
		headers: {
			"content-type": "application/json",
			"X-RapidAPI-Host": process.env.NEXT_PUBLIC_RAPID_API_HOST,
			"X-RapidAPI-Key": process.env.NEXT_PUBLIC_RAPID_API_KEY,
		},
		data: {
			submissions,
		},
	};

	try {
		const response = await axios.request(options);
		const tokens = response.data.map((submission: any) => submission.token);
		const results = await checkBatchStatus(
			tokens,
			setEvaluationProcessing,
			testCases
		);
		setEvaluationProcessing(false);
		await saveEvaluationResults(submissionId, code, results, timeLeft);
		console.log(results);
		return results;
	} catch (error) {
		console.log("Error during batched submission:", error);
		setEvaluationProcessing(false);
	}
};

export const checkBatchStatus = async (
	tokens: any,
	setEvaluationProcessing: any,
	testCasesLocal: any
) => {
	const options = {
		method: "GET",
		url: `${process.env.NEXT_PUBLIC_RAPID_API_URL}/batch`,
		params: {
			tokens: tokens.join(","),
			base64_encoded: "true",
			fields: "stdout,status_id",
		},
		headers: {
			"X-RapidAPI-Host": process.env.NEXT_PUBLIC_RAPID_API_HOST,
			"X-RapidAPI-Key": process.env.NEXT_PUBLIC_RAPID_API_KEY,
		},
	};

	try {
		let allCompleted = false;
		let response;
		while (!allCompleted) {
			response = await axios.request(options);
			allCompleted = response.data.submissions.every(
				(submission: any) =>
					submission.status_id !== 1 && submission.status_id !== 2
			);
			if (!allCompleted) {
				await new Promise((resolve) => setTimeout(resolve, 2000));
			}
		}

		const results = response?.data.submissions.map(
			(submission: any, index: any) => {
				const output = submission.stdout ? atob(submission.stdout) : "";
				const formattedOutput = formatOutput(
					output,
					testCasesLocal[index].outputType
				);
				const formattedExpectedOutput = formatOutput(
					testCasesLocal[index].expectedOutput,
					testCasesLocal[index].outputType
				);

				const isCorrect = formattedOutput === formattedExpectedOutput;

				return {
					statusId: submission.status_id,
					isCorrect,
					output: formattedOutput,
					expectedOutput: formattedExpectedOutput,
				};
			}
		);
		return results;
	} catch (error) {
		console.log("Error during batch status check:", error);
		setEvaluationProcessing(false);
		return testCasesLocal.map(() => ({ status: "ERROR", isCorrect: false }));
	}
};

const saveEvaluationResults = async (
	submissionId: any,
	code: string,
	results: any,
	timeLeft: number
) => {
	try {
		const token = getCookie("authToken");
		if (!token) {
			throw new Error("No authentication token found");
		}

		const correctCount = results.filter(
			(result: any) => result.isCorrect
		).length;
		const totalCount = results.length;

		await axios.post(
			"/v1/job-service/submission/updateResult",
			{
				id: submissionId,
				userCode: code,
				testCasesPassed: correctCount,
				totalTestCases: totalCount,
				timeUsed: 3600 - timeLeft,
			},
			{
				headers: {
					Authorization: `Bearer ${token}`,
				},
			}
		);
	} catch (error) {
		console.log("Error saving evaluation results:", error);
	}
};
