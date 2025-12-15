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
	Dropdown,
	DropdownMenu,
	DropdownItem,
	DropdownTrigger,
	Spinner,
} from "@nextui-org/react";
import { FaTrash } from "react-icons/fa";
import { statusTranslations } from "@/components/submission/util/statusTranslations";

interface SubmissionData {
	id: string;
	name: string;
	surname: string;
	email: string;
	phoneNumber: string;
	status: string;
	jobTitle?: string;
	companyName?: string;
	[key: string]: any;
}

interface SubmissionsTableProps {
	submissions: SubmissionData[];
	isLoading: boolean;
	onStatusChange: (submissionId: string, status: string) => void;
	onDelete: (submissionId: string) => void;
	onRowClick: (submissionId: string) => void;
}

const SubmissionsTable = ({
	submissions,
	isLoading,
	onStatusChange,
	onDelete,
	onRowClick,
}: SubmissionsTableProps) => {
	if (isLoading) {
		return <Spinner size="lg" />;
	}

	if (submissions.length === 0) {
		return <p className="mt-2">Brak aplikacji</p>;
	}

	return (
		<Table className="mt-4" aria-label="Aplikacje Kandydatów">
			<TableHeader>
				<TableColumn>Stanowisko</TableColumn>
				<TableColumn>Firma</TableColumn>
				<TableColumn>Imię</TableColumn>
				<TableColumn>Nazwisko</TableColumn>
				<TableColumn>Email</TableColumn>
				<TableColumn>Numer Telefonu</TableColumn>
				<TableColumn>Status Aplikacji</TableColumn>
				<TableColumn>&nbsp;</TableColumn>
			</TableHeader>
			<TableBody>
				{submissions.map((submission) => (
					<TableRow
						key={submission.id}
						className="cursor-pointer"
						onClick={() => onRowClick(submission.id)}
					>
						<TableCell>{submission.jobTitle}</TableCell>
						<TableCell>{submission.companyName}</TableCell>
						<TableCell>{submission.name}</TableCell>
						<TableCell>{submission.surname}</TableCell>
						<TableCell>{submission.email}</TableCell>
						<TableCell>{submission.phoneNumber}</TableCell>
						<TableCell>
							<Dropdown>
								<DropdownTrigger>
									<Button variant="bordered" aria-label="Zmień Status">
										{statusTranslations[submission.status] || "Zmień Status"}
									</Button>
								</DropdownTrigger>
								<DropdownMenu
									aria-label="Statusy Aplikacji"
									onAction={(key) =>
										onStatusChange(submission.id, key as string)
									}
								>
									<DropdownItem key="UNDER_REVIEW">
										W Trakcie Rozpatrywania
									</DropdownItem>
									<DropdownItem key="REJECTED">
										Odrzucona Aplikacja
									</DropdownItem>
									<DropdownItem key="OFFERED">Złożona Oferta</DropdownItem>
									<DropdownItem key="HIRED">Zatrudniony Kandydat</DropdownItem>
									<DropdownItem key="CLOSED">Zamknięta Rekrutacja</DropdownItem>
								</DropdownMenu>
							</Dropdown>
						</TableCell>
						<TableCell>
							<Button
								variant="flat"
								className="w-1/2"
								startContent={
									<FaTrash className="text-red-500 cursor-pointer" />
								}
								onClick={(e) => {
									e.stopPropagation();
									onDelete(submission.id);
								}}
							/>
						</TableCell>
					</TableRow>
				))}
			</TableBody>
		</Table>
	);
};

export default SubmissionsTable;
