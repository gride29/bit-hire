"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import {
	Card,
	CardHeader,
	CardBody,
	CardFooter,
	Button,
	Image,
	Table,
	TableBody,
	TableCell,
	TableHeader,
	TableRow,
	Spinner,
} from "@nextui-org/react";
import { useRouter } from "next/navigation";
import { handleError } from "@/utils/errorHandler";

export default function CompanyProfilePage({ params }: any) {
	const { id } = params;
	const [company, setCompany] = useState(null as any);
	const [jobs, setJobs] = useState([] as any);
	const router = useRouter();

	useEffect(() => {
		const fetchCompany = async () => {
			try {
				const response = await axios.get(`/v1/user/getUserById/${id}`);
				const companyData = response.data.companyDetails;
				companyData.name = response.data.companyDetails.companyName;
				companyData.logo = response.data.userDetails.profilePicture;
				setCompany(companyData);
			} catch (error) {
				handleError(error, "default");
			}
		};

		const fetchJobs = async () => {
			try {
				const response = await axios.get(
					`/v1/job-service/job/getJobsByUserId/${id}`
				);
				setJobs(response.data);
			} catch (error) {
				handleError(error, "fetchJobs");
			}
		};

		if (id) {
			fetchCompany();
			fetchJobs();
		}
	}, [id]);

	if (!company) {
		return (
			<div>
				<Spinner size="lg" />
			</div>
		);
	}

	const handleRowClick = (jobId: string) => {
		router.push(`/job/${jobId}`);
	};

	return (
		<div className="w-full px-6 pb-20">
			<Card className="w-full p-6 shadow-lg">
				<CardHeader className="flex items-center space-x-4 mb-6">
					<Image
						src={company.logo}
						alt={`${company.name} logo`}
						width={60}
						height={60}
						className="rounded-md"
					/>
					<div>
						<h1 className="text-2xl font-bold">{company.name}</h1>
						<h2 className="text-lg text-gray-600">{company.location}</h2>
					</div>
				</CardHeader>
				<CardBody className="space-y-6">
					<div>
						<h3 className="text-xl font-semibold">Opis firmy</h3>
						<p>{company.description}</p>
					</div>
					<div>
						<h3 className="text-xl font-semibold">Sprzęt</h3>
						<p>{company.hardware.join(", ")}</p>
					</div>
					<div>
						<h3 className="text-xl font-semibold">Technologie</h3>
						<p>{company.technologies.join(", ")}</p>
					</div>
					<div>
						<h3 className="text-xl font-semibold">Projekty</h3>
						<ul className="list-disc list-inside">
							{company.projects.map((project: any, index: any) => (
								<li key={index}>{project}</li>
							))}
						</ul>
					</div>
					<div>
						<h3 className="text-xl font-semibold">Benefity</h3>
						<p>{company.benefits.join(", ")}</p>
					</div>
					<div>
						<h3 className="text-xl font-semibold mb-3">Zdjęcia</h3>
						<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
							{company.photos.map((photo: any, index: any) => (
								<Image
									isZoomed
									key={index}
									src={photo}
									alt={`Company photo ${index + 1}`}
									className="rounded-md h-72 w-96"
								/>
							))}
						</div>
					</div>
					{jobs && jobs.length > 0 && (
						<div>
							<h3 className="text-2xl font-semibold m-2">Oferty pracy</h3>
							<table className="min-w-full m-2">
								<thead>
									<tr>
										<th className="py-2">Stanowisko</th>
										<th className="py-2">Tryb pracy</th>
										<th className="py-2">Lokalizacja</th>
										<th className="py-2">Wynagrodzenie</th>
										<th className="py-2">Kategoria</th>
									</tr>
								</thead>
								<tbody>
									{jobs.map((job: any) => (
										<tr
											key={job.id}
											onClick={() => handleRowClick(job.id)}
											className="cursor-pointer"
										>
											<td className="py-2">{job.position}</td>
											<td className="py-2">{job.workMode}</td>
											<td className="py-2">{job.location}</td>
											<td className="py-2">{job.formattedSalary}</td>
											<td className="py-2">{job.categoryName}</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>
					)}
				</CardBody>
			</Card>
		</div>
	);
}
