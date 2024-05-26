"use client";

import React, { useState } from "react";
import {
	Input,
	Textarea,
	Select,
	SelectItem,
	CheckboxGroup,
	Checkbox,
	Button,
} from "@nextui-org/react";

const jobTypes = ["Umowa o pracę", "Umowa zlecenie", "Umowa o dzieło", "B2B"];
const workModes = ["Stacjonarny", "Hybrydowy", "Zdalny"];
const locations = ["Warszawa", "Kraków", "Poznań", "Gdańsk", "Wrocław"];
const workingHours = [
	"Pełny etat",
	"Część etatu",
	"Praca tymczasowa",
	"Staże/Praktyki",
];
const specializations = [
	"Backend",
	"Frontend",
	"Fullstack",
	"DevOps",
	"Data Science",
];
const technologies = ["Java", "Python", "JavaScript", "React", "Node.js"];
const operatingSystems = ["Windows", "Linux", "macOS"];
const benefits = [
	"Ubezpieczenie zdrowotne",
	"Elastyczne godziny pracy",
	"Praca zdalna",
	"Karnet na siłownię",
	"Wyjazdy integracyjne",
];

const JobPostOfferForm = () => {
	const [formData, setFormData] = useState({
		companyName: "",
		position: "",
		workMode: "",
		location: "",
		jobType: [],
		workingHours: "",
		salary: "",
		responsibilities: "",
		requirements: "",
		aboutProject: "",
		specializations: [],
		technologies: [],
		operatingSystem: "",
		benefits: [],
	});

	const handleChange = (key: any, value: any) => {
		setFormData({ ...formData, [key]: value });
	};

	const handleSubmit = (e: any) => {
		e.preventDefault();
		console.log("Form Data Submitted: ", formData);
	};

	return (
		<form className="space-y-6 pb-20" onSubmit={handleSubmit}>
			<h2 className="text-2xl font-bold">Główne informacje</h2>
			<Input
				label="Nazwa firmy"
				value={formData.companyName}
				onChange={(e) => handleChange("companyName", e.target.value)}
				required
			/>
			<Input
				label="Stanowisko"
				value={formData.position}
				onChange={(e) => handleChange("position", e.target.value)}
				required
			/>
			<Select
				label="Tryb pracy"
				placeholder="Wybierz tryb pracy"
				value={formData.workMode}
				onChange={(value) => handleChange("workMode", value)}
				required
			>
				{workModes.map((mode) => (
					<SelectItem key={mode} value={mode}>
						{mode}
					</SelectItem>
				))}
			</Select>
			<Select
				label="Miejsce pracy"
				placeholder="Wybierz miejsce pracy"
				value={formData.location}
				onChange={(value) => handleChange("location", value)}
				required
			>
				{locations.map((loc) => (
					<SelectItem key={loc} value={loc}>
						{loc}
					</SelectItem>
				))}
			</Select>
			<h2 className="text-2xl font-bold pt-1">Opis stanowiska</h2>
			<CheckboxGroup
				classNames={{
					label: "-mt-2",
				}}
				label="Rodzaj umowy"
				value={formData.jobType}
				orientation="horizontal"
				onChange={(value) => handleChange("jobType", value)}
			>
				{jobTypes.map((type) => (
					<Checkbox key={type} value={type}>
						{type}
					</Checkbox>
				))}
			</CheckboxGroup>
			<Select
				label="Wymiar pracy"
				className="pt-2"
				placeholder="Wybierz wymiar pracy"
				value={formData.workingHours}
				onChange={(value) => handleChange("workingHours", value)}
				required
			>
				{workingHours.map((hours) => (
					<SelectItem key={hours} value={hours}>
						{hours}
					</SelectItem>
				))}
			</Select>
			<Input
				label="Wynagrodzenie"
				value={formData.salary}
				onChange={(e) => handleChange("salary", e.target.value)}
				type="number"
				required
			/>
			<Textarea
				label="Zakres obowiązków"
				value={formData.responsibilities}
				onChange={(e) => handleChange("responsibilities", e.target.value)}
				required
			/>
			<Textarea
				label="Wymagania"
				value={formData.requirements}
				onChange={(e) => handleChange("requirements", e.target.value)}
				required
			/>
			<Textarea
				label="O projekcie"
				value={formData.aboutProject}
				onChange={(e) => handleChange("aboutProject", e.target.value)}
				required
			/>
			<CheckboxGroup
				label="Specjalizacje"
				value={formData.specializations}
				orientation="horizontal"
				onChange={(value) => handleChange("specializations", value)}
			>
				{specializations.map((spec) => (
					<Checkbox key={spec} value={spec}>
						{spec}
					</Checkbox>
				))}
			</CheckboxGroup>
			<CheckboxGroup
				label="Technologie"
				value={formData.technologies}
				orientation="horizontal"
				onChange={(value) => handleChange("technologies", value)}
			>
				{technologies.map((tech) => (
					<Checkbox key={tech} value={tech}>
						{tech}
					</Checkbox>
				))}
			</CheckboxGroup>
			<CheckboxGroup
				label="Benefity - dodatki pozapłacowe"
				value={formData.benefits}
				orientation="horizontal"
				onChange={(value) => handleChange("benefits", value)}
			>
				{benefits.map((benefit) => (
					<Checkbox key={benefit} value={benefit}>
						{benefit}
					</Checkbox>
				))}
			</CheckboxGroup>

			<Button type="submit" color="primary" className="w-full">
				Opublikuj ofertę
			</Button>
		</form>
	);
};

export default JobPostOfferForm;
