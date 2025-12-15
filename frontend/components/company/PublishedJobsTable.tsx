"use client";

import React from "react";
import {
	Button,
	Table,
	TableHeader,
	TableColumn,
	TableBody,
	TableRow,
	TableCell,
	Spinner,
} from "@nextui-org/react";
import { FaTrash, FaEdit } from "react-icons/fa";

interface JobData {
	id: string;
	position: string;
	companyName: string;
	workMode: string;
	formattedSalary: string;
	categoryName: string;
	location: string;
	technologies: string[];
	[key: string]: any;
}

interface PublishedJobsTableProps {
	jobs: JobData[];
	isLoading: boolean;
	onEdit: (job: JobData) => void;
	onDelete: (jobId: string) => void;
	onRowClick: (jobId: string) => void;
}

const PublishedJobsTable = ({
	jobs,
	isLoading,
	onEdit,
	onDelete,
	onRowClick,
}: PublishedJobsTableProps) => {
	if (isLoading) {
		return <Spinner size="lg" />;
	}

	if (jobs.length === 0) {
		return <p className="mt-2">Brak opublikowanych ofert pracy</p>;
	}

	return (
		<Table className="mt-4" aria-label="Opublikowane Oferty Pracy">
			<TableHeader>
				<TableColumn>Stanowisko</TableColumn>
				<TableColumn>Firma</TableColumn>
				<TableColumn>Tryb Pracy</TableColumn>
				<TableColumn>Wynagrodzenie</TableColumn>
				<TableColumn>Kategoria</TableColumn>
				<TableColumn>Lokalizacja</TableColumn>
				<TableColumn>Technologie</TableColumn>
				<TableColumn>&nbsp;</TableColumn>
			</TableHeader>
			<TableBody>
				{jobs.map((job) => (
					<TableRow
						key={job.id}
						className="cursor-pointer"
						onClick={() => onRowClick(job.id)}
					>
						<TableCell>{job.position}</TableCell>
						<TableCell>{job.companyName}</TableCell>
						<TableCell>{job.workMode}</TableCell>
						<TableCell>{job.formattedSalary}</TableCell>
						<TableCell>{job.categoryName}</TableCell>
						<TableCell>{job.location}</TableCell>
						<TableCell>{job.technologies.join(", ")}</TableCell>
						<TableCell>
							<div className="flex flex-row space-x-2">
								<Button
									variant="flat"
									className="w-1/2"
									startContent={
										<FaEdit className="text-blue-500 cursor-pointer" />
									}
									onClick={(e) => {
										e.stopPropagation();
										onEdit(job);
									}}
								/>
								<Button
									variant="flat"
									className="w-1/2"
									startContent={
										<FaTrash className="text-red-500 cursor-pointer" />
									}
									onClick={(e) => {
										e.stopPropagation();
										onDelete(job.id);
									}}
								/>
							</div>
						</TableCell>
					</TableRow>
				))}
			</TableBody>
		</Table>
	);
};

export default PublishedJobsTable;
