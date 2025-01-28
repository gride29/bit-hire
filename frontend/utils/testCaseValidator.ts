interface TestCase {
	input: string;
	expectedOutput: string;
}

export function validateTestCases(testCases: string): {
	isValid: boolean;
	error?: string;
} {
	try {
		const parsed = JSON.parse(testCases);

		if (!Array.isArray(parsed)) {
			return { isValid: false, error: "Dane testowe muszą być tablicą" };
		}

		if (parsed.length === 0) {
			return {
				isValid: false,
				error: "Musisz dodać przynajmniej jeden przypadek testowy",
			};
		}

		for (let i = 0; i < parsed.length; i++) {
			const testCase = parsed[i];

			// Sprawdź strukturę
			if (
				!testCase.hasOwnProperty("input") ||
				!testCase.hasOwnProperty("expectedOutput")
			) {
				return {
					isValid: false,
					error: `Przypadek testowy ${
						i + 1
					} musi zawierać pola 'input' i 'expectedOutput'`,
				};
			}

			// Sprawdź czy input i output są stringami lub liczbami
			if (
				typeof testCase.input !== "string" &&
				typeof testCase.input !== "number"
			) {
				return {
					isValid: false,
					error: `Przypadek testowy ${
						i + 1
					}: input musi być typu string lub number`,
				};
			}

			if (
				typeof testCase.expectedOutput !== "string" &&
				typeof testCase.expectedOutput !== "number"
			) {
				return {
					isValid: false,
					error: `Przypadek testowy ${
						i + 1
					}: expectedOutput musi być typu string lub number`,
				};
			}

			// Konwertuj liczby na stringi
			if (typeof testCase.input === "number") {
				testCase.input = String(testCase.input);
			}
			if (typeof testCase.expectedOutput === "number") {
				testCase.expectedOutput = String(testCase.expectedOutput);
			}
		}

		return { isValid: true };
	} catch (error) {
		return { isValid: false, error: "Niepoprawny format JSON" };
	}
}
