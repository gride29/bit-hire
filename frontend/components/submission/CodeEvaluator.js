import axios from "axios";
import lodashIsEqual from "lodash.isequal";
import lodashIsEqualWith from "lodash.isequalwith";

const separator = "##---##";

const FUNCTION_NAME = "evaluateFunction";

const ProgrammingLanguages = {
	javaScript: { id: "63" },
};

const ParamType = {
	STRING: "string",
	NUMBER: "number",
	ARRAY_OF_STRING: "arrayOfString",
	ARRAY_OF_NUMBER: "arrayOfNumber",
	OBJECT: "object",
	ARRAY_OF_OBJECT: "arrayOfObject",
};

class JavascriptEvaluator {
	constructor(inputTypes, outputType) {
		this.inputTypes = inputTypes;
		this.outputType = outputType;
		this.languageId = ProgrammingLanguages.javaScript.id.toString();
	}

	getResult(outputArray, testCases) {
		return testCases.map((testCase, index) => {
			try {
				return this.isEqual(outputArray[index], testCase.output);
			} catch (error) {
				console.log(error);
				return false;
			}
		});
	}

	getEvaluateTemplate(code, testCases) {
		return `
            ${code}
            function evaluate() {
                ${testCases
									.map((testCase) => {
										return `
                     console.log(JSON.stringify(${FUNCTION_NAME}(${this.getInputArgs(
											testCase,
											this.inputTypes
										)})));
                     console.log('${separator}');
                   `;
									})
									.join("\n")}
            }
            evaluate();
        `;
	}

	isEqual(result, expected) {
		try {
			if (
				[ParamType.ARRAY_OF_STRING, ParamType.ARRAY_OF_NUMBER].includes(
					this.outputType.type
				)
			) {
				return lodashIsEqual(JSON.parse(result), JSON.parse(expected));
			} else if (this.outputType.type === ParamType.OBJECT) {
				return lodashIsEqual(result, expected);
			} else if (this.outputType.type === ParamType.ARRAY_OF_OBJECT) {
				const parseResult = (result) =>
					JSON.parse(result).sort((a, b) =>
						JSON.stringify(a).localeCompare(JSON.stringify(b))
					);
				const resultArray = parseResult(result);
				const expectedArray = parseResult(expected);
				return lodashIsEqualWith(resultArray, expectedArray, (obj1, obj2) => {
					if (lodashIsEqual(obj1, obj2)) {
						return true;
					}
					return false;
				});
			} else {
				return result === expected;
			}
		} catch (error) {
			console.error(error);
			return false;
		}
	}

	getInputArgs(testCase, inputTypes) {
		return testCase.input
			.map((arg, index) => {
				if (inputTypes[index].type === ParamType.STRING) {
					return `'${arg}'`;
				} else if (
					[ParamType.OBJECT, ParamType.ARRAY_OF_OBJECT].includes(
						inputTypes[index].type
					)
				) {
					return JSON.stringify(JSON.parse(arg));
				} else {
					return `${arg}`;
				}
			})
			.join(", ");
	}
}

export class CodeEvaluator {
	constructor(language, inputTypes, outputType) {
		this.language = language;
		this.inputTypes = inputTypes;
		this.outputType = outputType;
		this.evaluator = new JavascriptEvaluator(inputTypes, outputType);
	}

	async evaluate(code, testCases) {
		const evaluateTemplate = this.evaluator.getEvaluateTemplate(
			code,
			testCases
		);
		const evaluatorResult = {
			result: [],
			output: "",
			status: "ACCEPTED",
			memory: 0,
			time: "NA",
		};
		try {
			const output = await axios.post(`/path/to/evaluation/endpoint`, {
				source_code: evaluateTemplate,
				language_id: this.evaluator.languageId,
			});
			evaluatorResult.status = output.data.status.id;
			evaluatorResult.memory = output.data.memory;
			evaluatorResult.time = output.data.time;
			if (output.data.status.id === "ACCEPTED") {
				const outputArray = output.data.stdout
					.split(separator)
					.map((output) => output.replace(/(\n|['"])/g, ""))
					.filter((output) => output);
				evaluatorResult.result = this.evaluator.getResult(
					outputArray,
					testCases
				);
			}
			if (["RUNTIME_ERROR", "COMPILE_ERROR"].includes(output.data.status.id)) {
				evaluatorResult.output = output.data.stderr;
				evaluatorResult.result = testCases.map(() => false);
			}
		} catch (error) {
			console.log(error);
		}
		return evaluatorResult;
	}
}
