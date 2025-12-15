import React, { useState, useEffect } from "react";
import { Button, Slider } from "@nextui-org/react";
import axios from "axios";
import { handleError } from "@/utils/errorHandler";

interface FilterOptions {
	locations: string[];
	technologies: string[];
	categories: string[];
}

interface ActiveFilters {
	locations: string[];
	categories: string[];
	technologies: string[];
	workModes: string[];
	jobTypes: string[];
	specializations: string[];
	salaryRange: [number, number];
}

export default function JobFilter({
	onFilter,
	activeFilters,
}: {
	onFilter: (filters: ActiveFilters) => void;
	activeFilters: ActiveFilters;
}) {
	const [filterOptions, setFilterOptions] = useState<FilterOptions>({
		locations: [],
		technologies: [],
		categories: [],
	});

	const handleFilterSelect = (filter: string, category: string) => {
		const newFilters = { ...activeFilters };

		switch (category) {
			case "Kategorie":
				newFilters.categories = activeFilters.categories.includes(filter)
					? activeFilters.categories.filter((f) => f !== filter)
					: [...activeFilters.categories, filter];
				break;
			case "Lokalizacja":
				newFilters.locations = activeFilters.locations.includes(filter)
					? activeFilters.locations.filter((f) => f !== filter)
					: [...activeFilters.locations, filter];
				break;
			case "Technologie":
				newFilters.technologies = activeFilters.technologies.includes(filter)
					? activeFilters.technologies.filter((f) => f !== filter)
					: [...activeFilters.technologies, filter];
				break;
			case "Tryb pracy":
				newFilters.workModes = activeFilters.workModes.includes(filter)
					? activeFilters.workModes.filter((f) => f !== filter)
					: [...activeFilters.workModes, filter];
				break;
			case "Wymiar zatrudnienia":
				newFilters.jobTypes = activeFilters.jobTypes.includes(filter)
					? activeFilters.jobTypes.filter((f) => f !== filter)
					: [...activeFilters.jobTypes, filter];
				break;
		}
		onFilter(newFilters);
	};

	const handleSalaryChange = (value: any) => {
		if (Array.isArray(value) && value.length === 2) {
			onFilter({
				...activeFilters,
				salaryRange: [value[0], value[1]] as [number, number],
			});
		}
	};

	useEffect(() => {
		const fetchFilters = async () => {
			try {
				const response = await axios.get("/v1/job-service/job/filters");
				setFilterOptions(response.data);
			} catch (error) {
				handleError(error, "default");
			}
		};

		fetchFilters();
	}, []);

	const filterCategories = {
		Kategorie: filterOptions.categories,
		Lokalizacja: filterOptions.locations,
		Technologie: filterOptions.technologies,
		"Tryb pracy": ["Zdalny", "Hybrydowy", "Stacjonarny"],
		"Wymiar zatrudnienia": [
			"Pełny etat",
			"Część etatu",
			"Praca tymczasowa",
			"Staże/praktyki",
		],
	};

	return (
		<div className="flex flex-col gap-4 mt-4">
			{Object.entries(filterCategories).map(([category, filters]) => (
				<div key={category} className="flex flex-col gap-2">
					<h4>{category}</h4>
					<div className="flex flex-wrap gap-2">
						{filters.map((filter) => {
							const activeFilterKey =
								category === "Kategorie"
									? "categories"
									: category === "Lokalizacja"
									? "locations"
									: category === "Technologie"
									? "technologies"
									: category === "Tryb pracy"
									? "workModes"
									: category === "Wymiar zatrudnienia"
									? "jobTypes"
									: null;

							const isActive = activeFilterKey
								? activeFilters[activeFilterKey].includes(filter)
								: false;

							return (
								<Button
									key={filter}
									onClick={() => handleFilterSelect(filter, category)}
									color={isActive ? "primary" : "default"}
									variant={isActive ? "solid" : "bordered"}
								>
									{filter}
								</Button>
							);
						})}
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
					value={activeFilters.salaryRange}
					onChange={(value: any) => handleSalaryChange(value)}
					className="w-full"
				/>
				<div className="flex justify-between">
					<span>{`${activeFilters.salaryRange[0]} PLN`}</span>
					<span>{`${activeFilters.salaryRange[1]} PLN`}</span>
				</div>
			</div>
		</div>
	);
}
