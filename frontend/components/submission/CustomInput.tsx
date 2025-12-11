import React from "react";
import { Textarea } from "@nextui-org/react";
import { CustomInputProps } from "@/types";

const CustomInput = ({ customInput, setCustomInput }: CustomInputProps) => {
	return (
		<>
			<Textarea
				rows={5}
				value={customInput}
				onChange={(e) => setCustomInput(e.target.value)}
				placeholder="1,2,3..."
				className="pt-2"
			/>
		</>
	);
};

export default CustomInput;
