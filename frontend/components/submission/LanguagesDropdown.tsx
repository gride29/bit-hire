import React, { useState } from "react";
import { Select, SelectItem } from "@nextui-org/react";
import { languageOptions } from "./util/languageOptions";

const LanguagesDropdown = ({ onSelectChange }: any) => {
	const [selectedLanguage, setSelectedLanguage] = useState(
		languageOptions[0] as any
	);

	const handleChange = (selected: any) => {
		const selectedObj = languageOptions.find(
			(option) => option.value === selected
		);
		setSelectedLanguage(selectedObj);
		onSelectChange(selectedObj);
	};

	return (
		<Select
			label="Język programowania"
			className="w-full"
			placeholder="Wybierz język"
			selectedKeys={[selectedLanguage.value]}
			onChange={(e) => handleChange(e.target.value)}
			required
		>
			{languageOptions.map((option) => (
				<SelectItem key={option.value} value={option.value}>
					{option.label}
				</SelectItem>
			))}
		</Select>
	);
};

export default LanguagesDropdown;
