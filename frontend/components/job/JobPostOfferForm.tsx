"use client";

import React, { useState, useEffect } from "react";
import {
	Input,
	Textarea,
	Select,
	SelectItem,
	CheckboxGroup,
	Checkbox,
	Button,
	Slider,
	Spinner,
} from "@nextui-org/react";
import axios from "axios";
import { getCookie } from "cookies-next";
import { useRouter } from "next/navigation";

const jobTypes = ["Umowa o pracę", "Umowa zlecenie", "Umowa o dzieło", "B2B"];
const workModes = ["Stacjonarny", "Hybrydowy", "Zdalny"];
const locations = [
	"Warszawa",
	"Kraków",
	"Poznań",
	"Gdańsk",
	"Wrocław",
	"Lublin",
	"Łódź",
	"Katowice",
	"Szczecin",
	"Bydgoszcz",
];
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
	"Machine Learning",
	"PowerBI",
	"Cybersecurity",
	"Mobile Development",
	"UI/UX Design",
];
const technologies = [
	"Java",
	"Python",
	"JavaScript",
	"React",
	"Node.js",
	"C#",
	"SQL",
	"Kotlin",
	"TypeScript",
	"Angular",
	"Vue.js",
	"Ruby",
	"PHP",
	"Go",
	"Swift",
	"Rust",
];
const benefits = [
	"Ubezpieczenie zdrowotne",
	"Elastyczne godziny pracy",
	"Praca zdalna",
	"Karnet na siłownię",
	"Wyjazdy integracyjne",
];

const formatSalary = (value: number) => {
	return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + " PLN";
};

const JobPostOfferForm = () => {
	const [formData, setFormData] = useState({
		companyName: "",
		nip: "",
		companyLogo: "",
		position: "",
		workMode: "",
		location: "",
		jobType: "",
		workingHours: "",
		salary: "12,000 PLN - 18,000 PLN",
		responsibilities: "",
		requirements: "",
		aboutProject: "",
		specializations: [] as string[],
		technologies: [] as string[],
		benefits: [] as string[],
		categoryId: "",
		userId: "",
	});
	const [isLoading, setIsLoading] = useState(true);
	const [categories, setCategories] = useState([]);
	const [salaryRange, setSalaryRange] = useState<[number, number]>([
		12000, 18000,
	]);
	const router = useRouter();

	const token = getCookie("authToken");
	const username = getCookie("username");

	useEffect(() => {
		if (!token || !username) {
			router.push("/company-login");
			return;
		}

		const fetchUserData = async () => {
			try {
				const response = await axios.get(
					`/v1/user/getUserByUsername/${username}`,
					{
						headers: {
							Authorization: `Bearer ${token}`,
						},
					}
				);
				const userData = await axios.get(
					`/v1/user/getUserById/${response.data.id}`,
					{
						headers: {
							Authorization: `Bearer ${token}`,
						},
					}
				);
				const { companyDetails, userDetails } = userData.data;
				setFormData((prevData) => ({
					...prevData,
					companyName: companyDetails.companyName,
					nip: companyDetails.nip,
					companyLogo: userDetails.profilePicture,
					userId: userData.data.id,
				}));
				setIsLoading(false);
			} catch (error) {
				console.error("Error fetching user data:", error);
				setIsLoading(false);
			}
		};

		const fetchCategories = async () => {
			try {
				const response = await axios.get("/v1/job-service/category/getAll");
				setCategories(response.data);
			} catch (error) {
				console.error("Error fetching categories:", error);
			}
		};

		fetchUserData();
		fetchCategories();
	}, [username, token, router]);

	const handleChange = (key: string, value: any) => {
		setFormData({ ...formData, [key]: value });
	};

	const handleSalaryChange = (value: [number, number]) => {
		setSalaryRange(value);
		setFormData({
			...formData,
			salary: `${formatSalary(value[0])} - ${formatSalary(value[1])}`,
		});
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();

		const submissionData = {
			companyName: formData.companyName,
			companyLogo: formData.companyLogo,
			position: formData.position,
			workMode: formData.workMode,
			location: formData.location,
			jobType: formData.jobType,
			workingHours: formData.workingHours,
			salary: formData.salary,
			responsibilities: formData.responsibilities,
			requirements: formData.requirements,
			aboutProject: formData.aboutProject,
			specializations: formData.specializations,
			technologies: formData.technologies,
			benefits: formData.benefits,
			categoryId: formData.categoryId,
			userId: formData.userId,
		};

		try {
			const response = await axios.post(
				"/v1/job-service/job/create",
				submissionData,
				{
					headers: {
						Authorization: `Bearer ${token}`,
					},
				}
			);
			console.log("Job Posted Successfully: ", response.data);
			router.push(`/job/${response.data.id}`);
		} catch (error) {
			console.error("Error posting job: ", error);
		}
	};

	if (isLoading) {
		return (
			<div>
				<Spinner size="lg" />
			</div>
		);
	}

	return (
		<form className="space-y-6 pb-10" onSubmit={handleSubmit}>
			<h2 className="text-2xl font-bold">Główne informacje</h2>
			<Input
				label="Nazwa firmy"
				value={formData.companyName}
				readOnly
				isDisabled
			/>
			<Input label="NIP" value={formData.nip} readOnly isDisabled />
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
				onChange={(e) => handleChange("workMode", e.target.value)}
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
				onChange={(e) => handleChange("location", e.target.value)}
				required
			>
				{locations.map((loc) => (
					<SelectItem key={loc} value={loc}>
						{loc}
					</SelectItem>
				))}
			</Select>
			<h2 className="text-2xl font-bold pt-1">Opis stanowiska</h2>
			<Select
				label="Rodzaj umowy"
				placeholder="Wybierz rodzaj umowy"
				value={formData.jobType}
				onChange={(e) => handleChange("jobType", e.target.value)}
				required
			>
				{jobTypes.map((type) => (
					<SelectItem key={type} value={type}>
						{type}
					</SelectItem>
				))}
			</Select>
			<Select
				label="Wymiar pracy"
				className="pt-2"
				placeholder="Wybierz wymiar pracy"
				value={formData.workingHours}
				onChange={(e) => handleChange("workingHours", e.target.value)}
				required
			>
				{workingHours.map((hours) => (
					<SelectItem key={hours} value={hours}>
						{hours}
					</SelectItem>
				))}
			</Select>
			<div>
				<label className="block mb-2 text-sm font-medium text-gray-900">
					Wynagrodzenie
				</label>
				<Slider
					aria-label="Suwak wynagrodzenia"
					step={500}
					minValue={0}
					maxValue={50000}
					value={salaryRange}
					onChange={(value: any) => handleSalaryChange(value)}
					className="w-full"
				/>
				<div className="flex justify-between mt-2">
					<span>{formatSalary(salaryRange[0])}</span>
					<span>{formatSalary(salaryRange[1])}</span>
				</div>
			</div>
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
			<Select
				label="Kategoria"
				placeholder="Wybierz kategorię"
				value={formData.categoryId}
				onChange={(e) => handleChange("categoryId", e.target.value)}
				required
			>
				{categories.map((category: any) => (
					<SelectItem key={category.id} value={category.id}>
						{category.name}
					</SelectItem>
				))}
			</Select>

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
				classNames={{
					wrapper: "mb-4",
				}}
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
