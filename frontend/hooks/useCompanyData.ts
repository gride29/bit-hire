"use client";

import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { getCookie } from "cookies-next";
import { handleError } from "@/utils/errorHandler";

interface Category {
	id: string;
	name: string;
}

interface JobData {
	id: string;
	position: string;
	companyName: string;
	workMode: string;
	formattedSalary: string;
	categoryName: string;
	location: string;
	technologies: string[];
	[key: string]: any;
}

interface SubmissionData {
	id: string;
	name: string;
	surname: string;
	email: string;
	phoneNumber: string;
	status: string;
	jobId: string;
	jobTitle?: string;
	companyName?: string;
	salary?: string;
	formattedSalary?: string;
	creationTimestamp: string;
	[key: string]: any;
}

interface UserData {
	id: string;
	username: string;
	email: string;
	userDetails?: {
		profilePicture?: string;
		[key: string]: any;
	};
	[key: string]: any;
}

export function useCompanyData() {
	const [userData, setUserData] = useState<UserData | null>(null);
	const [publishedJobs, setPublishedJobs] = useState<JobData[]>([]);
	const [submissions, setSubmissions] = useState<SubmissionData[]>([]);
	const [categories, setCategories] = useState<Category[]>([]);
	const [isLoadingPublishedJobs, setIsLoadingPublishedJobs] = useState(true);
	const [isLoadingSubmissions, setIsLoadingSubmissions] = useState(true);

	const token = getCookie("authToken");
	const username = getCookie("username");

	const fetchPublishedJobs = useCallback(
		async (userId: string) => {
			try {
				setIsLoadingPublishedJobs(true);
				const response = await axios.get(
					`/v1/job-service/job/getJobsByUserId/${userId}`,
					{
						headers: {
							Authorization: `Bearer ${token}`,
						},
					}
				);
				setPublishedJobs(response.data);
			} catch (error) {
				handleError(error, "fetchJobs");
			} finally {
				setIsLoadingPublishedJobs(false);
			}
		},
		[token]
	);

	const fetchJobSubmissions = useCallback(
		async (userId: string) => {
			try {
				setIsLoadingSubmissions(true);
				const response = await axios.get(
					`/v1/job-service/submission/getSubmissionsByCompanyId/${userId}`,
					{
						headers: {
							Authorization: `Bearer ${token}`,
						},
					}
				);
				const submissionsWithDetails = await Promise.all(
					response.data.map(async (submission: SubmissionData) => {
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
				submissionsWithDetails.sort(
					(a, b) =>
						new Date(a.creationTimestamp).getTime() -
						new Date(b.creationTimestamp).getTime()
				);
				setSubmissions(submissionsWithDetails);
			} catch (error) {
				handleError(error, "fetchSubmissions");
			} finally {
				setIsLoadingSubmissions(false);
			}
		},
		[token]
	);

	const fetchCategories = useCallback(async () => {
		try {
			const response = await axios.get("/v1/job-service/category/getAll", {
				headers: {
					Authorization: `Bearer ${token}`,
				},
			});
			setCategories(response.data);
		} catch (error) {
			handleError(error, "fetchCategories");
		}
	}, [token]);

	const handleDeleteSubmission = useCallback(
		async (submissionId: string) => {
			try {
				const taskResponse = await axios.get(
					`/v1/job-service/task/submission/${submissionId}`,
					{
						headers: {
							Authorization: `Bearer ${token}`,
						},
					}
				);

				if (taskResponse.data) {
					await axios.delete(
						`/v1/job-service/task/${taskResponse.data.id}/removeSubmission/${submissionId}`,
						{
							headers: {
								Authorization: `Bearer ${token}`,
							},
						}
					);
				}

				await axios.delete(
					`/v1/job-service/submission/deleteSubmissionById/${submissionId}`,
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
				handleError(error, "deleteSubmission");
			}
		},
		[token]
	);

	const handleDeleteJob = useCallback(
		async (jobId: string) => {
			try {
				await axios.delete(`/v1/job-service/job/deleteJobById/${jobId}`, {
					headers: {
						Authorization: `Bearer ${token}`,
					},
				});
				setPublishedJobs((prevJobs) =>
					prevJobs.filter((job) => job.id !== jobId)
				);
			} catch (error) {
				handleError(error, "deleteJob");
			}
		},
		[token]
	);

	const handleStatusChange = useCallback(
		async (submissionId: string, status: string) => {
			if (!userData) return;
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
				fetchJobSubmissions(userData.id);
			} catch (error) {
				handleError(error, "updateStatus");
			}
		},
		[token, userData, fetchJobSubmissions]
	);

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
				const userDataResponse = await axios.get(
					`/v1/user/getUserById/${response.data.id}`,
					{
						headers: {
							Authorization: `Bearer ${token}`,
						},
					}
				);
				setUserData(userDataResponse.data);
				await fetchPublishedJobs(userDataResponse.data.id);
				await fetchJobSubmissions(userDataResponse.data.id);
			} catch (error) {
				handleError(error, "fetchUserData");
			}
		};

		if (username) {
			fetchUserData();
		}
	}, [username, token, fetchPublishedJobs, fetchJobSubmissions]);

	useEffect(() => {
		if (token) {
			fetchCategories();
		}
	}, [token, fetchCategories]);

	return {
		userData,
		publishedJobs,
		submissions,
		categories,
		isLoadingPublishedJobs,
		isLoadingSubmissions,
		token,
		fetchPublishedJobs,
		handleDeleteSubmission,
		handleDeleteJob,
		handleStatusChange,
	};
}
