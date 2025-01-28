import React from "react";
import { Select, SelectItem } from "@nextui-org/react";
import { languageOptions } from "./util/languageOptions";

export interface Language {
	id: number;
	name: string;
	label: string;
	value?: string;
}

interface LanguagesDropdownProps {
	language: Language;
	onLanguageChange: (language: Language) => void;
}

export default function LanguagesDropdown({
	language,
	onLanguageChange,
}: LanguagesDropdownProps) {
	const handleSelectionChange = (value: string) => {
		const selectedObj =
			languageOptions.find((lang) => lang.id.toString() === value) ||
			languageOptions[0];
		onLanguageChange(selectedObj);
	};

	return (
		<Select
			label="Język programowania"
			className="mb-4"
			selectedKeys={[language.id.toString()]}
			onChange={(e) => handleSelectionChange(e.target.value)}
		>
			{languageOptions.map((lang) => (
				<SelectItem key={lang.id} value={lang.id.toString()}>
					{lang.label}
				</SelectItem>
			))}
		</Select>
	);
}
