import React, { useState, useEffect } from "react";
import Editor from "@monaco-editor/react";
import { Card } from "@nextui-org/react";
import { useTheme } from "next-themes";

const CodeEditorWindow = ({ onChange, language, code }: any) => {
	const [value, setValue] = useState(code || "");
	const { theme, setTheme } = useTheme();

	const handleEditorChange = (value: any) => {
		setValue(value);
		onChange("code", value);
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
