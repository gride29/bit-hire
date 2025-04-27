import React, { useState, useCallback } from "react";
import { Input, Button } from "@nextui-org/react";
import { FaSearch, FaTimes, FaFilter } from "react-icons/fa";
import JobFilter from "./JobFilter";
import debounce from "lodash/debounce";

interface ActiveFilters {
	locations: string[];
	categories: string[];
	technologies: string[];
	workModes: string[];
	jobTypes: string[];
	specializations: string[];
	salaryRange: [number, number];
}

export default function JobSearch({
	onSearch,
}: {
	onSearch: (searchText: string, filters: ActiveFilters) => void;
}) {
	const [inputText, setInputText] = useState<string>("");
	const [filtersVisible, setFiltersVisible] = useState(false);
	const [activeFilters, setActiveFilters] = useState<ActiveFilters>({
		locations: [],
		categories: [],
		technologies: [],
		workModes: [],
		jobTypes: [],
		specializations: [],
		salaryRange: [0, 50000],
	});

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const newText = e.target.value;
		setInputText(newText);

		const timeoutId = setTimeout(() => {
			onSearch(newText, activeFilters);
		}, 300);

		return () => clearTimeout(timeoutId);
	};

	const handleFilter = useCallback(
		(filters: ActiveFilters) => {
			setActiveFilters(filters);
			onSearch(inputText, filters);
		},
		[inputText, onSearch]
	);

	const handleClear = () => {
		const emptyFilters = {
			locations: [],
			categories: [],
			technologies: [],
			workModes: [],
			jobTypes: [],
			specializations: [],
			salaryRange: [0, 50000] as [number, number],
		};

		setInputText("");
		setActiveFilters(emptyFilters);
		onSearch("", emptyFilters);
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
					<JobFilter
						onFilter={handleFilter}
						onClose={() => setFiltersVisible(false)}
						activeFilters={activeFilters}
					/>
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
