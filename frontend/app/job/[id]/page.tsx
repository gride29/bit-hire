"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import {
	Card,
	Button,
	CardHeader,
	Image,
	CardBody,
	CardFooter,
	Spacer,
	Spinner,
} from "@nextui-org/react";
import { useAuth } from "@/components/auth/AuthContext";
import { Job } from "@/types";
import { handleError } from "@/utils/errorHandler";

interface JobPageProps {
	params: {
		id: string;
	};
}

const fetchJobById = async (id: string) => {
	try {
		const response = await axios.get(`/v1/job-service/job/getJobById/${id}`, {
			headers: {
				accept: "application/json",
			},
		});
		return response.data;
	} catch (error) {
		handleError(error, "fetchJobs");
		return null;
	}
};

export default function JobPage({ params }: JobPageProps) {
	const { id } = params;
	const [job, setJob] = useState<Job | null>(null);
	const router = useRouter();
	const auth = useAuth();
	const isCompanyUser = auth?.isCompanyUser;

	useEffect(() => {
		if (id) {
			const fetchData = async () => {
				const jobData = await fetchJobById(id);
				setJob(jobData);
			};
			fetchData();
		}
	}, [id]);

	if (!job) {
		return (
			<div>
				<Spinner size="lg" />
			</div>
		);
	}

	const handleApplyClick = () => {
		if (isCompanyUser) {
			alert("Konto firmowe nie może aplikować na oferty pracy.");
			return;
		}
		router.push(`/apply/${job.id}`);
	};

	return (
		<div className="w-[80vw] px-6 pb-20 flex justify-center">
			<Card className="w-full max-w-6xl p-6 h-full overflow-y-auto">
				<CardHeader className="flex items-center space-x-4 mb-6">
					<Image
						src={job.companyLogo}
						alt={`${job.companyName} logo`}
						width={48}
						height={48}
						className="rounded-md"
					/>
					<div>
						<h1 className="text-2xl font-bold">{job.position}</h1>
						<h2 className="text-lg">{job.companyName}</h2>
					</div>
				</CardHeader>
				<CardBody className="space-y-6">
					<div>
						<h3 className="text-xl font-semibold">Lokalizacja</h3>
						<p>{job.location}</p>
					</div>
					<div>
						<h3 className="text-xl font-semibold">Kategoria</h3>
						<p>{job.categoryName}</p>
					</div>
					<div>
						<h3 className="text-xl font-semibold">Tryb pracy</h3>
						<p>{job.workMode}</p>
					</div>
					<div>
						<h3 className="text-xl font-semibold">Typ umowy</h3>
						<p>{job.jobType}</p>
					</div>
					<div>
						<h3 className="text-xl font-semibold">Godziny pracy</h3>
						<p>{job.workingHours}</p>
					</div>
					<div>
						<h3 className="text-xl font-semibold">Wynagrodzenie</h3>
						<p>{job.formattedSalary}</p>
					</div>
					<div>
						<h3 className="text-xl font-semibold">Zakres obowiązków</h3>
						<p>{job.responsibilities}</p>
					</div>
					<div>
						<h3 className="text-xl font-semibold">Wymagania</h3>
						<p>{job.requirements}</p>
					</div>
					<div>
						<h3 className="text-xl font-semibold">O projekcie</h3>
						<p>{job.aboutProject}</p>
					</div>
					<div>
						<h3 className="text-xl font-semibold">Specjalizacje</h3>
						<p>{job.specializations?.join(", ") || "Nie podano"}</p>
					</div>
					<div>
						<h3 className="text-xl font-semibold">Technologie</h3>
						<p>{job.technologies?.join(", ") || "Nie podano"}</p>
					</div>
					<div>
						<h3 className="text-xl font-semibold">Benefity</h3>
						<p>{job.benefits?.join(", ") || "Nie podano"}</p>
					</div>
				</CardBody>
				<CardFooter className="flex justify-center mt-6">
					<Button color="primary" onClick={handleApplyClick}>
						Aplikuj teraz
					</Button>
				</CardFooter>
			</Card>
		</div>
	);
}
