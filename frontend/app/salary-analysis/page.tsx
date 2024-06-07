"use client";

import { useState } from "react";
import axios from "axios";
import SalaryAnalysisForm from "@/components/salary/SalaryAnalysisForm";
import { Divider } from "@nextui-org/react";

export default function SalaryAnalysisPage() {
	const [report, setReport] = useState<any | null>(null);
	const [error, setError] = useState<string | null>(null);

	const handleGenerateReport = async (data: any) => {
		const { category, technology, location } = data;

		try {
			const response = await axios.get(`/v1/job-service/job/generate-report`, {
				params: { category, technology, location },
			});
			const reportData = response.data;
			setReport(reportData);
			setError(null);
		} catch (error) {
			setError("Brak ofert pracy dla podanych preferencji.");
			setReport(null);
		}
	};

	return (
		<div className="px-6 space-y-10">
			<h1 className="text-2xl -mt-2">
				Wprowadź swoje preferencje i wygeneruj raport wynagrodzeń.
			</h1>
			<div>
				<SalaryAnalysisForm onGenerateReport={handleGenerateReport} />
			</div>
			{report && (
				<>
					<div className="px-1">
						<h1 className="text-2xl	-mb-2">Zarobki dla wybranych parametrów:</h1>
					</div>
					<div className="mt-2 p-4 border rounded-lg shadow-md">
						<div className="text-lg space-y-5">
							<p className="mt-1">
								<strong>Kategoria:</strong> {report.category}
							</p>
							<Divider />
							<p>
								<strong>Technologia:</strong> {report.technology}
							</p>
							<Divider />
							<p>
								<strong>Lokalizacja:</strong> {report.location}
							</p>
							<Divider />
							<p>
								<strong>Wynagrodzenie:</strong> {report.salaryRange}
							</p>
							<Divider />
							<p className="pb-2">
								<strong>Mediana wynagrodzeń:</strong> {report.medianSalary}
							</p>
						</div>
					</div>
				</>
			)}
			{error && (
				<div className="mt-6 p-4 border rounded-lg shadow-md">
					<p>{error}</p>
				</div>
			)}
		</div>
	);
}
