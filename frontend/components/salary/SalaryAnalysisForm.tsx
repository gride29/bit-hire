import React, { useState } from "react";
import { Select, Button, SelectItem } from "@nextui-org/react";
import { categories, technologies, locations } from "./data";

const SalaryAnalysisForm = ({ onGenerateReport }: any) => {
	const [selectedCategory, setSelectedCategory] = useState(null);
	const [selectedTechnology, setSelectedTechnology] = useState(null);
	const [selectedLocation, setSelectedLocation] = useState(null);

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
						placeholder="Wybierz kategorię"
						value={selectedCategory || undefined}
						onChange={(value: any) => setSelectedCategory(value)}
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
						placeholder="Wybierz technologię"
						value={selectedTechnology || undefined}
						onChange={(value: any) => setSelectedTechnology(value)}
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
						placeholder="Wybierz lokalizację"
						value={selectedLocation || undefined}
						onChange={(value: any) => setSelectedLocation(value)}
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
				<Button
					className="mt-4"
					color="primary"
					variant="flat"
					onClick={handleGenerateReport}
				>
					Generuj Raport
				</Button>
			</div>
		</div>
	);
};

export default SalaryAnalysisForm;
