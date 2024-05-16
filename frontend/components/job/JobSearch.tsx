import React, { useState, useEffect } from "react";
import { Input, Button } from "@nextui-org/react";
import { FaSearch, FaTimes, FaFilter } from "react-icons/fa";
import JobFilter from "./JobFilter";

const SearchIcon = ({ fill, size }: { fill?: string; size?: number }) => (
	<FaSearch fill={fill} size={size} />
);

const ClearIcon = ({ onClick }: { onClick: () => void }) => (
	<FaTimes onClick={onClick} className="cursor-pointer mr-1" />
);

export default function JobSearch({ onSearch }: any) {
	const [searchText, setSearchText] = useState("");
	const [filtersVisible, setFiltersVisible] = useState(false);

	const handleFilterSelect = (filter: any) => {
		const isSalaryRange = filter.includes("PLN");

		setSearchText((prevText) => {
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
		onSearch(e.target.value);
	};

	const handleClear = () => {
		setSearchText("");
		onSearch("");
	};

	useEffect(() => {
		onSearch(searchText);
	}, [searchText, onSearch]);

	return (
		<div className="w-full pt-10">
			<div className="flex items-center">
				<Input
					isClearable
					radius="lg"
					placeholder="Wyszukaj oferty pracy..."
					startContent={<SearchIcon />}
					endContent={searchText && <ClearIcon onClick={handleClear} />}
					className="flex-1"
					value={searchText}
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
					<JobFilter onSelect={handleFilterSelect} />
				</div>
			)}
		</div>
	);
}
