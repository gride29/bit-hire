"use client";

import { useEffect, useState } from "react";
import { title } from "@/components/primitives";
import { jobs } from "../../../components/job/data";
import {
	Card,
	Button,
	CardHeader,
	Image,
	CardBody,
	CardFooter,
} from "@nextui-org/react";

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
		<div className="w-full px-6 pb-20">
			<Card className="w-full p-6">
				<CardHeader className="flex items-center space-x-4 mb-6">
					<Image
						src={job.logo}
						alt={`${job.company} logo`}
						width={48}
						height={48}
						className="rounded-md"
					/>
					<div>
						<h1 className="text-2xl font-bold">{job.title}</h1>
						<h2 className="text-lg text-gray-600">{job.company}</h2>
					</div>
				</CardHeader>
				<CardBody className="space-y-6">
					<div>
						<h3 className="text-xl font-semibold">Lokalizacja</h3>
						<p>{job.remote ? "Zdalnie" : job.location}</p>
					</div>
					<div>
						<h3 className="text-xl font-semibold">Technologie</h3>
						<p>{job.technologies}</p>
					</div>
					<div>
						<h3 className="text-xl font-semibold">Wynagrodzenie</h3>
						<p>{job.salary}</p>
					</div>
					<div>
						<h3 className="text-xl font-semibold">Opis Stanowiska</h3>
						<p>
							Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris
							placerat justo vel magna vulputate, quis auctor odio suscipit.
							Integer tincidunt tincidunt nunc, id facilisis ligula. Proin ac
							ante vel arcu aliquet elementum.
						</p>
					</div>
					<div>
						<h3 className="text-xl font-semibold">Wymagania</h3>
						<p>
							- Minimum 3 lata doświadczenia w Java, Spring Boot, AWS
							<br />
							- Znajomość języka angielskiego na poziomie B2
							<br />- Umiejętność pracy w zespole
						</p>
					</div>
				</CardBody>
				<CardFooter className="flex justify-center mt-6">
					<Button className="mt-4" color="primary">
						Aplikuj teraz
					</Button>
				</CardFooter>
			</Card>
		</div>
	);
}
