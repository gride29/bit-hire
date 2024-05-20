"use client";

import { useState } from "react";
import { title } from "@/components/primitives";
import SalaryAnalysisForm from "@/components/salary/SalaryAnalysisForm";

export default function SalaryAnalysisPage() {
	const [report, setReport] = useState<string | null>(null);

	const handleGenerateReport = (data: any) => {
		// For now, just set a placeholder report
		setReport(
			`Lorem ipsum text for ${data.category.target.value} / ${data.technology.target.value} / ${data.location.target.value}`
		);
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
				<div className="mt-6 p-4 border rounded-lg shadow-md">
					<h2 className="text-xl font-bold">Raport</h2>
					<p>{report}</p>
				</div>
			)}
		</div>
	);
}
