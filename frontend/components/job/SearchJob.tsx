import React from "react";
import { Input } from "@nextui-org/react";
import { FaSearch } from "react-icons/fa";

const SearchIcon = ({ fill, size }: { fill?: string; size?: number }) => (
	<FaSearch fill={fill} size={size} />
);

export default function SearchJob() {
	return (
		<Input
			isClearable
			radius="lg"
			placeholder="Wyszukaj oferty pracy..."
			startContent={<SearchIcon />}
			className="w-[98%] pt-10"
		/>
	);
}
