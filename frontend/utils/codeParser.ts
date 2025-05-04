interface ParsedFunction {
	name: string;
	params: string[];
	body: string;
	returnType: string;
}

export function parseFunction(code: string, language: string): ParsedFunction {
	try {
		// Jeśli kod jest pusty, zwróć pusty obiekt
		if (!code || code.trim() === "") {
			return {
				name: "",
				params: [],
				body: "",
				returnType: "",
			};
		}

		// Usuń komentarze i białe znaki odpowiednio do języka
		let cleanCode = code;
		switch (language.toLowerCase()) {
			case "python":
				cleanCode = code.replace(/#.*$/gm, "").trim();
				break;
			default:
				cleanCode = code.replace(/\/\*[\s\S]*?\*\/|\/\/.*/g, "").trim();
		}

		let functionMatch = null;
		let functionName = "";
		let params: string[] = [];
		let returnType = "";

		switch (language.toLowerCase()) {
			case "python":
				functionMatch = cleanCode.match(
					/def\s+([a-zA-Z_][a-zA-Z0-9_]*)\s*\((.*?)\):/
				);
				break;

			case "java":
				functionMatch = cleanCode.match(
					/(?:public|private|protected)?\s+(?:static\s+)?([a-zA-Z_][a-zA-Z0-9_<>]*(?:\[\])*)\s+([a-zA-Z_][a-zA-Z0-9_]*)\s*\((.*?)\)/
				);
				if (functionMatch) {
					returnType = functionMatch[1];
					functionName = functionMatch[2];
					params = (functionMatch[3] || "")
						.split(",")
						.map((p) => p.trim())
						.filter((p) => p);
				}
				break;

			case "c++":
				functionMatch = cleanCode.match(
					/(?:[\w:]+\s+)?([a-zA-Z_][a-zA-Z0-9_]*)\s*\((.*?)\)/
				);
				break;

			case "javascript":
			default:
				functionMatch = cleanCode.match(
					/function\s+([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\((.*?)\)/
				);
				if (!functionMatch) {
					functionMatch = cleanCode.match(
						/(?:const|let|var)?\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*=\s*(?:\(.*?\)|[^=]*?)\s*=>/
					);
				}
				break;
		}

		if (functionMatch) {
			if (language.toLowerCase() !== "java") {
				functionName = functionMatch[1];
				params = (functionMatch[2] || "")
					.split(",")
					.map((p) => p.trim())
					.filter((p) => p);
				returnType = functionName;
			}
		}

		// Jeśli nie znaleziono nazwy funkcji, ale kod nie jest pusty,
		// zwróć pusty obiekt zamiast rzucania błędu
		if (!functionName) {
			return {
				name: "",
				params: [],
				body: cleanCode,
				returnType: "",
			};
		}

		return {
			name: functionName,
			params: params,
			body: cleanCode,
			returnType: returnType,
		};
	} catch (error) {
		return {
			name: "",
			params: [],
			body: "",
			returnType: "",
		};
	}
}
