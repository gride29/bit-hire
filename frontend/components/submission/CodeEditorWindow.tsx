import React, { useState, useEffect } from "react";
import Editor from "@monaco-editor/react";
import { Card } from "@nextui-org/react";
import { useTheme } from "next-themes";
import { CodeEditorWindowProps } from "@/types";

const CodeEditorWindow = ({
	onChange,
	language,
	code,
}: CodeEditorWindowProps) => {
	const [value, setValue] = useState(code || "");
	const { theme, setTheme } = useTheme();

	const handleEditorChange = (value: string | undefined) => {
		const newValue = value || "";
		setValue(newValue);
		onChange("code", newValue);
	};

	return (
		<Card className="w-full h-full shadow-xl rounded-md overflow-hidden">
			{theme && (
				<Editor
					height="70vh"
					width="100%"
					language={language.value}
					value={value}
					theme={theme == "dark" ? "vs-dark" : "light"}
					defaultValue=""
					onChange={handleEditorChange}
				/>
			)}
		</Card>
	);
};

export default CodeEditorWindow;
