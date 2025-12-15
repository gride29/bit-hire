"use client";

import React, { useState } from "react";
import {
	Card,
	Avatar,
	CardHeader,
	CardBody,
	Divider,
	Spinner,
} from "@nextui-org/react";
import { useRouter } from "next/navigation";
import { title } from "@/components/primitives";
import { useAuth } from "@/components/auth/AuthContext";
import { useCompanyData } from "@/hooks/useCompanyData";
import EditJobModal from "./EditJobModal";
import PublishedJobsTable from "./PublishedJobsTable";
import SubmissionsTable from "./SubmissionsTable";

const defaultJob = {
	id: "",
	position: "",
	workMode: "",
	location: "",
	jobType: "",
	workingHours: "",
	salaryMin: 0,
	salaryMax: 0,
	responsibilities: "",
	requirements: "",
	aboutProject: "",
	categoryId: "",
	categoryName: "",
	specializations: [] as string[],
	technologies: [] as string[],
	benefits: [] as string[],
};

const CompanyPanel = () => {
	const {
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
	} = useCompanyData();

	const [selectedJob, setSelectedJob] = useState(defaultJob);
	const [isEditModalVisible, setIsEditModalVisible] = useState(false);

	const router = useRouter();
	const { isCompanyUser }: any = useAuth();

	const handleEditJob = (job: any) => {
		setSelectedJob(job);
		setIsEditModalVisible(true);
	};

	const handleJobRowClick = (id: string) => {
		router.push(`/job/${id}`);
	};

	const handleSubmissionRowClick = (id: string) => {
		router.push(`/submission/${id}`);
	};

	const handleModalSave = () => {
		if (userData) {
			fetchPublishedJobs(userData.id);
		}
	};

	if (!token || !isCompanyUser || !userData) {
		return (
			<div className="flex items-center justify-center min-h-screen">
				<Spinner size="lg" />
			</div>
		);
	}

	return (
		<>
			<EditJobModal
				isOpen={isEditModalVisible}
				onClose={() => setIsEditModalVisible(false)}
				job={selectedJob}
				categories={categories}
				token={token}
				onSave={handleModalSave}
			/>
			<Card className="p-6 mt-4 mb-20">
				<CardHeader className="flex flex-row justify-between mb-2">
					<div className="ml-1.5">
						<h1 className={title()}>Panel rekrutera</h1>
					</div>
					<div className="flex items-center space-x-4 mt-2">
						{userData.userDetails?.profilePicture && (
							<Avatar
								src={userData.userDetails.profilePicture}
								alt="Profile Picture"
								size="lg"
							/>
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
					</div>
				</CardHeader>
				<CardBody>
					<Divider className="mb-6" />
					<h2 className="text-2xl font-bold ml-1.5">
						Opublikowane Oferty Pracy
					</h2>
					<PublishedJobsTable
						jobs={publishedJobs}
						isLoading={isLoadingPublishedJobs}
						onEdit={handleEditJob}
						onDelete={handleDeleteJob}
						onRowClick={handleJobRowClick}
					/>
					<Divider className="mt-12 mb-10" />
					<h2 className="text-2xl font-bold ml-1.5">Aplikacje Kandydatów</h2>
					<SubmissionsTable
						submissions={submissions}
						isLoading={isLoadingSubmissions}
						onStatusChange={handleStatusChange}
						onDelete={handleDeleteSubmission}
						onRowClick={handleSubmissionRowClick}
					/>
				</CardBody>
			</Card>
		</>
	);
};

export default CompanyPanel;
