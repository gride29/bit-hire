import { SVGProps } from "react";

export type IconSvgProps = SVGProps<SVGSVGElement> & {
	size?: number;
};

export interface AuthContextType {
	authToken: string | null;
	login: (token: string, username: string) => Promise<void>;
	logout: () => void;
	isLoading: boolean;
	isCompanyUser: boolean;
}

export interface Job {
	id: string;
	companyName: string;
	companyLogo?: string;
	position: string;
	workMode: string;
	location: string;
	jobType: string;
	workingHours?: string;
	salaryMin: number;
	salaryMax: number;
	salary?: string;
	formattedSalary?: string;
	responsibilities?: string;
	requirements?: string;
	aboutProject?: string;
	specializations?: string[];
	technologies?: string[];
	benefits?: string[];
	categoryId?: string;
	categoryName?: string;
	userId: string;
	creationTimestamp?: string;
	[key: string]: string | number | string[] | undefined;
}

export interface UserDetails {
	profilePicture?: string;
	bio?: string;
	skills?: string[];
	firstName?: string;
	lastName?: string;
	phoneNumber?: string;
	country?: string;
	city?: string;
	region?: string;
}

export interface CompanyDetails {
	companyName?: string;
	industry?: string;
	website?: string;
	nip?: string;
}

export interface User {
	id: string;
	username: string;
	email: string;
	userDetails?: UserDetails;
	companyDetails?: CompanyDetails;
}

export interface Submission {
	id: string;
	name: string;
	surname: string;
	email: string;
	phoneNumber: string;
	country: string;
	region: string;
	city: string;
	recruitmentSource: string;
	cvFileId?: string;
	userId: string;
	jobId: string;
	jobTitle?: string;
	jobPosition?: string;
	companyName?: string;
	salary?: string;
	formattedSalary?: string;
	status: string;
	userCode?: string;
	testCasesPassed?: number;
	totalTestCases?: number;
	timeUsed?: number;
	creationTimestamp?: string;
}

export interface TestCase {
	input: string;
	expectedOutput: string;
	inputType: string;
	outputType: string;
}

export interface Task {
	id: string;
	description: string;
	category: string;
	difficulty: string;
	codeScaffold: string;
	testCases: TestCase[];
	functionName: string;
	inputType: string;
	outputType: string;
	language: string;
	author: string;
}

export interface Company {
	id: string;
	companyName: string;
	logo?: string;
	industry?: string;
	website?: string;
	description?: string;
	location?: string;
	technologies?: string[];
}

export interface ActiveFilters {
	specializations: string[];
	technologies: string[];
	workModes: string[];
	jobTypes: string[];
	salaryRange: [number, number];
	categories?: string[];
	locations?: string[];
}

export interface LanguageOption {
	id: number;
	name: string;
	label: string;
	value: string;
}

export interface EvaluationResult {
	statusId: number;
	isCorrect: boolean;
	output: string;
	expectedOutput: string;
}

export interface CodeEditorWindowProps {
	onChange: (action: string, data: string) => void;
	language: LanguageOption;
	code: string;
}

export interface OutputDetailsProps {
	outputDetails: {
		status?: { id: number; description: string };
		memory?: number;
		time?: string;
		stdout?: string;
		stderr?: string;
		compile_output?: string;
	} | null;
}

export interface OutputWindowProps {
	outputDetails: {
		status?: { id: number; description: string };
		stdout?: string;
		stderr?: string;
		compile_output?: string;
	} | null;
}

export interface CustomInputProps {
	customInput: string;
	setCustomInput: (value: string) => void;
}

export interface AuthUserFormProps {
	isCompany: boolean;
}
