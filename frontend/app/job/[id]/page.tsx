"use client";

import { useEffect, useState } from "react";
import { title } from "@/components/primitives";

const jobs = [
	// Define jobs here or fetch from an API
	{
		id: 1,
		title: "Stanowisko 1",
		company: "Firma 1",
		description: "Opis stanowiska 1",
	},
	{
		id: 2,
		title: "Stanowisko 2",
		company: "Firma 2",
		description: "Opis stanowiska 2",
	},
	// ...more jobs
];

const getJobById = (id: number) => {
	return jobs.find((job) => job.id === id);
};

export default function JobPage({ params }: any) {
	const { id } = params;

	const [job, setJob] = useState<
		| { id: number; title: string; company: string; description: string }
		| (() =>
				| { id: number; title: string; company: string; description: string }
				| undefined)
		| undefined
	>(undefined);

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
