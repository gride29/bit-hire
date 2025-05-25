import React from "react";
import { dataTypes } from "@/components/submission/util/taskOptions";

interface TestCaseExampleProps {
	inputType: string;
	outputType: string;
}

const TestCaseExample: React.FC<TestCaseExampleProps> = ({
	inputType,
	outputType,
}) => {
	const getExample = () => {
		let inputExample = dataTypes.find((t) => t.value === inputType)?.example;
		let outputExample = dataTypes.find((t) => t.value === outputType)?.example;

		// Upewnij się, że stringi są w pojedynczych cudzysłowach
		if (inputType === "string") {
			inputExample = `"${inputExample?.replace(/^"|"$/g, "")}"`;
		}
		if (outputType === "string") {
			outputExample = `"${outputExample?.replace(/^"|"$/g, "")}"`;
		}

		return `[
  {
    "input": ${inputExample},
    "expectedOutput": ${outputExample}
  },
  {
    "input": ${inputExample},
    "expectedOutput": ${outputExample}
  }
]`;
	};

	return (
		<div className="space-y-2">
			<h3 className="text-md font-semibold">Format przypadków testowych:</h3>
			<div className="bg-gray-100 p-4 rounded-lg">
				<pre className="text-sm whitespace-pre-wrap">{getExample()}</pre>
			</div>
			<p className="text-sm text-gray-600">
				Typy danych: {dataTypes.find((t) => t.value === inputType)?.label} →{" "}
				{dataTypes.find((t) => t.value === outputType)?.label}
			</p>
		</div>
	);
};

export default TestCaseExample;
