import React, { useState } from "react";
import { Input, Button } from "@nextui-org/react";
import { FaSearch, FaTimes, FaFilter } from "react-icons/fa";
import JobFilter from "./JobFilter";

export default function JobSearch({
	onSearch,
}: {
	onSearch: (searchText: string) => void;
}) {
	const [inputText, setInputText] = useState<string>("");
	const [currentFilter, setCurrentFilter] = useState<string>("");
	const [filtersVisible, setFiltersVisible] = useState(false);

	const handleFilterSelect = (filter: string, category: string) => {
		// Always replace the current filter with the new one
		setCurrentFilter(filter);
		setInputText(filter);
		onSearch(filter);
	};

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setInputText(e.target.value);
	};

	const handleClear = () => {
		setInputText("");
		setCurrentFilter("");
		onSearch("");
	};

	const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
		if (e.key === "Enter") {
			setCurrentFilter(""); // Clear filter when manually searching
			onSearch(inputText.trim());
		}
	};

	return (
		<div className="w-full pt-10">
			<div className="flex items-center">
				<Input
					isClearable
					radius="lg"
					placeholder="Wyszukaj oferty pracy..."
					startContent={<SearchIcon />}
					endContent={inputText && <ClearIcon onClick={handleClear} />}
					className="flex-1"
					value={inputText}
					onChange={handleChange}
					onKeyPress={handleKeyPress}
				/>
				<Button
					className="ml-4 flex items-center"
					color="primary"
					onClick={() => setFiltersVisible((prev) => !prev)}
				>
					<FaFilter className="mr-2" />
					{filtersVisible ? "Ukryj filtry" : "Filtruj"}
				</Button>
			</div>
			{filtersVisible && (
				<div className="mt-4">
					<JobFilter onSelect={handleFilterSelect} />
				</div>
			)}
		</div>
	);
}

const SearchIcon = ({ fill, size }: { fill?: string; size?: number }) => (
	<FaSearch fill={fill} size={size} />
);

const ClearIcon = ({ onClick }: { onClick: () => void }) => (
	<FaTimes onClick={onClick} className="cursor-pointer mr-1" />
);
