"use client";

import React, { useState } from "react";
import {
	Input,
	Button,
	Modal,
	ModalContent,
	ModalHeader,
	ModalBody,
	ModalFooter,
	Slider,
	Select,
	SelectItem,
} from "@nextui-org/react";
import axios from "axios";
import {
	WORK_MODES,
	JOB_TYPES,
	WORKING_HOURS,
	SPECIALIZATIONS,
	TECHNOLOGIES,
	BENEFITS,
} from "@/constants/jobOptions";
import { handleError } from "@/utils/errorHandler";

interface Category {
	id: string;
	name: string;
}

interface JobData {
	id: string;
	position: string;
	workMode: string;
	location: string;
	jobType: string;
	workingHours: string;
	salaryMin: number;
	salaryMax: number;
	responsibilities: string;
	requirements: string;
	aboutProject: string;
	categoryId: string;
	categoryName: string;
	specializations: string[];
	technologies: string[];
	benefits: string[];
}

interface EditJobModalProps {
	isOpen: boolean;
	onClose: () => void;
	job: JobData;
	categories: Category[];
	token: string | null | undefined;
	onSave: () => void;
}

const EditJobModal = ({
	isOpen,
	onClose,
	job,
	categories,
	token,
	onSave,
}: EditJobModalProps) => {
	const [selectedJob, setSelectedJob] = useState<JobData>(job);
	const [salaryRange, setSalaryRange] = useState<[number, number]>([
		job.salaryMin || 12000,
		job.salaryMax || 18000,
	]);

	React.useEffect(() => {
		setSelectedJob(job);
		setSalaryRange([job.salaryMin || 12000, job.salaryMax || 18000]);
	}, [job]);

	const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const { name, value } = e.target;

		setSelectedJob((prevJob) => ({
			...prevJob,
			[name]:
				name === "specializations" ||
				name === "technologies" ||
				name === "benefits"
					? value.split(",").map((item: string) => item.trim())
					: value,
		}));
	};

	const handleSalaryChange = (value: [number, number]) => {
		setSalaryRange(value);
		setSelectedJob((prevJob) => ({
			...prevJob,
			salaryMin: value[0],
			salaryMax: value[1],
		}));
	};

	const handleSaveJob = async () => {
		try {
			await axios.put(`/v1/job-service/job/update`, selectedJob, {
				headers: {
					Authorization: `Bearer ${token}`,
				},
			});
			onClose();
			onSave();
		} catch (error) {
			handleError(error, "updateJob");
		}
	};

	return (
		<Modal
			isOpen={isOpen}
			onClose={onClose}
			placement="top"
			size="3xl"
			hideCloseButton
		>
			<ModalContent className="max-h-[90vh] overflow-y-auto">
				<ModalHeader>
					<h2 className="text-xl font-bold">Edytuj Ofertę Pracy</h2>
				</ModalHeader>
				<ModalBody>
					<div className="grid grid-cols-2 gap-4">
						<Input
							label="Stanowisko"
							name="position"
							value={selectedJob.position}
							onChange={handleInputChange}
						/>
						<Select
							label="Kategoria"
							selectedKeys={[selectedJob.categoryName]}
							onChange={(e) => {
								const selectedCategory = categories.find(
									(cat) => cat.name === e.target.value
								);
								setSelectedJob((prev) => ({
									...prev,
									categoryName: e.target.value,
									categoryId: selectedCategory?.id || "",
								}));
							}}
						>
							{categories.map((category) => (
								<SelectItem key={category.name} value={category.name}>
									{category.name}
								</SelectItem>
							))}
						</Select>
						<Select
							label="Tryb Pracy"
							selectedKeys={[selectedJob.workMode]}
							onChange={(e) => {
								setSelectedJob((prev) => ({
									...prev,
									workMode: e.target.value,
								}));
							}}
						>
							{WORK_MODES.map((mode) => (
								<SelectItem key={mode} value={mode}>
									{mode}
								</SelectItem>
							))}
						</Select>
						<Input
							label="Lokalizacja"
							name="location"
							value={selectedJob.location}
							onChange={handleInputChange}
						/>
						<Select
							label="Rodzaj Umowy"
							selectedKeys={[selectedJob.jobType]}
							onChange={(e) => {
								setSelectedJob((prev) => ({
									...prev,
									jobType: e.target.value,
								}));
							}}
						>
							{JOB_TYPES.map((type) => (
								<SelectItem key={type} value={type}>
									{type}
								</SelectItem>
							))}
						</Select>
						<Select
							label="Wymiar Pracy"
							selectedKeys={[selectedJob.workingHours]}
							onChange={(e) => {
								setSelectedJob((prev) => ({
									...prev,
									workingHours: e.target.value,
								}));
							}}
						>
							{WORKING_HOURS.map((hours) => (
								<SelectItem key={hours} value={hours}>
									{hours}
								</SelectItem>
							))}
						</Select>
						<div className="col-span-2">
							<label className="block mb-2 text-sm font-medium text-gray-900">
								Wynagrodzenie
							</label>
							<Slider
								aria-label="Suwak wynagrodzenia"
								step={500}
								minValue={0}
								maxValue={50000}
								value={[selectedJob.salaryMin || 0, selectedJob.salaryMax || 0]}
								onChange={(value: any) => handleSalaryChange(value)}
								className="w-full"
							/>
							<div className="flex justify-between mt-2">
								<span>{selectedJob.salaryMin?.toLocaleString()} PLN</span>
								<span>{selectedJob.salaryMax?.toLocaleString()} PLN</span>
							</div>
						</div>
						<div className="col-span-2">
							<Input
								label="Obowiązki"
								name="responsibilities"
								value={selectedJob.responsibilities}
								onChange={handleInputChange}
							/>
						</div>
						<div className="col-span-2">
							<Input
								label="Wymagania"
								name="requirements"
								value={selectedJob.requirements}
								onChange={handleInputChange}
							/>
						</div>
						<div className="col-span-2">
							<Input
								label="Opis Projektu"
								name="aboutProject"
								value={selectedJob.aboutProject}
								onChange={handleInputChange}
							/>
						</div>
						<Select
							label="Specjalizacje"
							selectionMode="multiple"
							selectedKeys={new Set(selectedJob.specializations)}
							onChange={(e) => {
								setSelectedJob((prev) => ({
									...prev,
									specializations: Array.from(
										new Set(e.target.value.split(","))
									),
								}));
							}}
						>
							{SPECIALIZATIONS.map((spec) => (
								<SelectItem key={spec} value={spec}>
									{spec}
								</SelectItem>
							))}
						</Select>
						<Select
							label="Technologie"
							selectionMode="multiple"
							selectedKeys={new Set(selectedJob.technologies)}
							onChange={(e) => {
								setSelectedJob((prev) => ({
									...prev,
									technologies: Array.from(new Set(e.target.value.split(","))),
								}));
							}}
						>
							{TECHNOLOGIES.map((tech) => (
								<SelectItem key={tech} value={tech}>
									{tech}
								</SelectItem>
							))}
						</Select>
						<div className="col-span-2">
							<Select
								label="Benefity"
								selectionMode="multiple"
								selectedKeys={new Set(selectedJob.benefits)}
								onChange={(e) => {
									setSelectedJob((prev) => ({
										...prev,
										benefits: Array.from(new Set(e.target.value.split(","))),
									}));
								}}
							>
								{BENEFITS.map((benefit) => (
									<SelectItem key={benefit} value={benefit}>
										{benefit}
									</SelectItem>
								))}
							</Select>
						</div>
					</div>
				</ModalBody>
				<ModalFooter>
					<Button variant="flat" color="danger" onClick={onClose}>
						Anuluj
					</Button>
					<Button variant="flat" color="primary" onClick={handleSaveJob}>
						Zapisz
					</Button>
				</ModalFooter>
			</ModalContent>
		</Modal>
	);
};

export default EditJobModal;
