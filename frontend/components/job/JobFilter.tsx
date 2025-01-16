import React, { useState, useEffect } from "react";
import { Button, Slider } from "@nextui-org/react";
import axios from "axios";

interface FilterOptions {
	locations: string[];
	technologies: string[];
	categories: string[];
}

export default function JobFilter({
	onSelect,
}: {
	onSelect: (filter: string, category: string) => void;
}) {
	const [filterOptions, setFilterOptions] = useState<FilterOptions>({
		locations: [],
		technologies: [],
		categories: [],
	});

	const [salaryRange, setSalaryRange] = useState<[number, number]>([
		12000, 18000,
	]);

	useEffect(() => {
		const fetchFilters = async () => {
			try {
				const response = await axios.get("/v1/job-service/job/filters");
				setFilterOptions(response.data);
			} catch (error) {
				console.error("Error fetching filters:", error);
			}
		};

		fetchFilters();
	}, []);

	const filterCategories = {
		Kategorie: filterOptions.categories,
		Lokalizacja: filterOptions.locations,
		Technologie: filterOptions.technologies,
		"Tryb pracy": ["Zdalny", "Hybrydowy", "Stacjonarny"],
	};

	const formatSalary = (value: number) => {
		return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
	};

	const handleSalaryChange = (value: [number, number]) => {
		setSalaryRange(value);
	};

	const handleSalaryChangeEnd = (value: [number, number]) => {
		onSelect(
			`${formatSalary(value[0])} - ${formatSalary(value[1])} PLN`,
			"salary"
		);
	};

	return (
		<div className="flex flex-col gap-4 mt-4">
			{Object.entries(filterCategories).map(([category, filters]) => (
				<div key={category} className="flex flex-col gap-2">
					<h4>{category}</h4>
					<div className="flex flex-wrap gap-2">
						{filters.map((filter) => (
							<Button key={filter} onClick={() => onSelect(filter, category)}>
								{filter}
							</Button>
						))}
					</div>
				</div>
			))}
			<div className="flex flex-col gap-2">
				<h4>Wynagrodzenie</h4>
				<Slider
					aria-label="Suwak wynagrodzenia"
					step={500}
					minValue={0}
					maxValue={50000}
					value={salaryRange}
					onChange={(value: any) => handleSalaryChange(value)}
					onChangeEnd={(value: any) => handleSalaryChangeEnd(value)}
					className="w-full"
				/>
				<div className="flex justify-between">
					<span>{`${formatSalary(salaryRange[0])} PLN`}</span>
					<span>{`${formatSalary(salaryRange[1])} PLN`}</span>
				</div>
			</div>
		</div>
	);
}
