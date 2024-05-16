"use client";

import { useEffect, useState } from "react";
import { title } from "@/components/primitives";
import { jobs } from "../../../components/job/data";

const getJobById = (id: number) => {
	return jobs.find((job) => job.id === id);
};

export default function JobPage({ params }: any) {
	const { id } = params;

	const [job, setJob] = useState<any>(undefined);

	useEffect(() => {
		if (id) {
			const jobData = getJobById(Number(id));
			setJob(jobData);
		}
	}, [id]);

	if (!job) {
		return <div>Loading...</div>;
	}

	if (typeof job === "function") {
		return <div>Loading...</div>;
	}

	return (
		<div className="space-y-4">
			<h1 className={title()}>{job.title}</h1>
			<h2>{job.company}</h2>
			<p>{job.description}</p>
		</div>
	);
}
