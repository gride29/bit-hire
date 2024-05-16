import React, { useState } from "react";
import { Input } from "@nextui-org/react";
import { FaSearch, FaTimes } from "react-icons/fa";
import JobFilter from "./JobFilter"; // Adjust the import path if necessary

const SearchIcon = ({ fill, size }: { fill?: string; size?: number }) => (
	<FaSearch fill={fill} size={size} />
);

const ClearIcon = ({ onClick }: { onClick: () => void }) => (
	<FaTimes onClick={onClick} className="cursor-pointer mr-1" />
);

export default function JobSearch({ onSearch }: any) {
	const [searchText, setSearchText] = useState("");

	const handleFilterSelect = (filter: any) => {
		// Check if the filter is a salary range
		const isSalaryRange = filter.includes("PLN");

		setSearchText((prevText) => {
			// If it's a salary range, replace the existing salary range in the search text
			if (isSalaryRange) {
				const updatedText = prevText
					.replace(/(\d{1,3}( \d{3})*) PLN - (\d{1,3}( \d{3})*) PLN/, "")
					.trim();
				return `${updatedText} ${filter}`.trim();
			}
			return prevText.includes(filter)
				? prevText
				: `${prevText} ${filter}`.trim();
		});
	};

	const handleChange = (e: any) => {
		setSearchText(e.target.value);
		onSearch(e.target.value); // Update the job table
	};

	const handleClear = () => {
		setSearchText("");
		onSearch(""); // Update the job table
	};

	// Update the job table whenever searchText changes
	React.useEffect(() => {
		onSearch(searchText);
	}, [searchText, onSearch]);

	return (
		<div className="w-full">
			<Input
				isClearable
				radius="lg"
				placeholder="Wyszukaj oferty pracy..."
				startContent={<SearchIcon />}
				endContent={searchText && <ClearIcon onClick={handleClear} />}
				className="w-full pt-10"
				value={searchText}
				onChange={handleChange}
			/>
			<JobFilter onSelect={handleFilterSelect} />
		</div>
	);
}
