import React, { useState, useEffect } from "react";
import { Select, Button, SelectItem } from "@nextui-org/react";
import axios from "axios";
import { handleError } from "@/utils/errorHandler";

const SalaryAnalysisForm = ({ onGenerateReport }: any) => {
	const [categories, setCategories] = useState<string[]>([]);
	const [technologies, setTechnologies] = useState<string[]>([]);
	const [locations, setLocations] = useState<string[]>([]);
	const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
	const [selectedTechnology, setSelectedTechnology] = useState<string | null>(
		null
	);
	const [selectedLocation, setSelectedLocation] = useState<string | null>(null);

	useEffect(() => {
		const fetchFilters = async () => {
			try {
				const response = await axios.get("/v1/job-service/job/filters");
				const { categories, technologies, locations } = response.data;
				setCategories(categories);
				setTechnologies(technologies);
				setLocations(locations);
			} catch (error) {
				handleError(error, "default");
			}
		};

		fetchFilters();
	}, []);

	const handleGenerateReport = () => {
		if (selectedCategory && selectedTechnology && selectedLocation) {
			onGenerateReport({
				category: selectedCategory,
				technology: selectedTechnology,
				location: selectedLocation,
			});
		} else {
			alert("Zaznacz wszystkie pola.");
		}
	};

	return (
		<div className="space-y-4">
			<div className="flex flex-col md:flex-row md:space-x-4 space-y-4 md:space-y-0">
				<div className="flex-1">
					<h3>Kategoria</h3>
					<Select
						aria-label="Kategoria"
						placeholder="Wybierz kategorię"
						value={selectedCategory || undefined}
						onChange={(e: any) => setSelectedCategory(e.target.value)}
						className="w-full"
					>
						{categories.map((category) => (
							<SelectItem key={category} value={category}>
								{category}
							</SelectItem>
						))}
					</Select>
				</div>

				<div className="flex-1">
					<h3>Technologia</h3>
					<Select
						aria-label="Technologia"
						placeholder="Wybierz technologię"
						value={selectedTechnology || undefined}
						onChange={(e: any) => setSelectedTechnology(e.target.value)}
						className="w-full"
					>
						{technologies.map((tech) => (
							<SelectItem key={tech} value={tech}>
								{tech}
							</SelectItem>
						))}
					</Select>
				</div>

				<div className="flex-1">
					<h3>Lokalizacja</h3>
					<Select
						aria-label="Lokalizacja"
						placeholder="Wybierz lokalizację"
						value={selectedLocation || undefined}
						onChange={(e: any) => setSelectedLocation(e.target.value)}
						className="w-full"
					>
						{locations.map((location) => (
							<SelectItem key={location} value={location}>
								{location}
							</SelectItem>
						))}
					</Select>
				</div>
			</div>

			<div className="flex justify-center">
				<Button className="mt-4" color="primary" onClick={handleGenerateReport}>
					Generuj raport
				</Button>
			</div>
		</div>
	);
};

export default SalaryAnalysisForm;
