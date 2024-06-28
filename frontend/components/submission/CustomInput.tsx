import React from "react";
import { Textarea } from "@nextui-org/react";

const CustomInput = ({ customInput, setCustomInput }: any) => {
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
