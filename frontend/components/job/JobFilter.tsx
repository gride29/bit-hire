import React, { useState, useEffect } from "react";
import { Button, Slider } from "@nextui-org/react";
import axios from "axios";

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
}: {
	onFilter: (filters: ActiveFilters) => void;
}) {
	const [filterOptions, setFilterOptions] = useState<FilterOptions>({
		locations: [],
		technologies: [],
		categories: [],
	});

	const [activeFilters, setActiveFilters] = useState<ActiveFilters>({
		locations: [],
		categories: [],
		technologies: [],
		workModes: [],
		jobTypes: [],
		specializations: [],
		salaryRange: [12000, 18000],
	});

	const handleFilterSelect = (filter: string, category: string) => {
		setActiveFilters((prev) => {
			const newFilters = { ...prev };

			switch (category) {
				case "Kategorie":
					newFilters.categories = prev.categories.includes(filter)
						? prev.categories.filter((f) => f !== filter)
						: [...prev.categories, filter];
					break;
				case "Lokalizacja":
					newFilters.locations = prev.locations.includes(filter)
						? prev.locations.filter((f) => f !== filter)
						: [...prev.locations, filter];
					break;
				case "Technologie":
					newFilters.technologies = prev.technologies.includes(filter)
						? prev.technologies.filter((f) => f !== filter)
						: [...prev.technologies, filter];
					break;
				case "Tryb pracy":
					newFilters.workModes = prev.workModes.includes(filter)
						? prev.workModes.filter((f) => f !== filter)
						: [...prev.workModes, filter];
					break;
				case "Wymiar zatrudnienia":
					newFilters.jobTypes = prev.jobTypes.includes(filter)
						? prev.jobTypes.filter((f) => f !== filter)
						: [...prev.jobTypes, filter];
					break;
			}
			return newFilters;
		});
	};

	const handleSalaryChange = (value: any) => {
		if (Array.isArray(value) && value.length === 2) {
			setActiveFilters((prev) => ({
				...prev,
				salaryRange: [value[0], value[1]] as [number, number],
			}));
		}
	};

	const applyFilters = () => {
		onFilter(activeFilters);
	};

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
			<Button color="primary" className="mt-4" onClick={applyFilters}>
				Zastosuj filtry
			</Button>
		</div>
	);
}
