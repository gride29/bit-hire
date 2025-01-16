import axios from "axios";
import { getCookie } from "cookies-next";

const getLanguageOutputStatement = (
	language: any,
	code: string,
	functionName: string,
	input: string
) => {
	switch (language.id) {
		case 62: // Java
			return `class Solution {
    					${code}
					}

					class Main {
						public static void main(String[] args) {
        					Solution solution = new Solution();
        					int[] input = {${input.slice(1, -1)}};
        					System.out.println(solution.${functionName}(input));
    					}
					}`;
		case 71: // Python
			return `${code}\nprint(${functionName}(${input}))`;
		case 63: // JavaScript
			return `${code}\nconsole.log(${functionName}(${input}))`;
		case 54: // C++
			return `#include <iostream>
					#include <vector>
					#include <algorithm>
					using namespace std;

					class Solution {
					public:
						${code}
					};

					int main() {
						Solution solution;
						vector<int> input{${input.slice(1, -1)}};
						cout << solution.${functionName}(input) << endl;
						return 0;
					}`;
		default:
			return `${code}\nconsole.log(${functionName}(${input}))`;
	}
};

export const handleCompile = (
	code: string,
	language: any,
	testCases: any,
	functionName: string,
	setProcessing: any,
	setOutputDetails: any
) => {
	if (!testCases && !functionName) return;
	setProcessing(true);

	const formData = {
		language_id: language.id,
		source_code: btoa(
			getLanguageOutputStatement(
				language,
				code,
				functionName,
				testCases[0].input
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
	timeLeft: number
) => {
	if (!testCases && !functionName) return;
	setEvaluationProcessing(true);

	const submissions = testCases.map((testCase: any) => ({
		language_id: language.id,
		source_code: btoa(
			getLanguageOutputStatement(language, code, functionName, testCase.input)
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
				const isCorrect =
					output.trim() === testCasesLocal[index].expectedOutput.trim();
				return {
					statusId: submission.status_id,
					isCorrect,
					output,
					expectedOutput: testCasesLocal[index].expectedOutput,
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
