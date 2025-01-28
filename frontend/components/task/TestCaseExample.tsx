import React from "react";

const TestCaseExample = () => {
	return (
		<div className="bg-gray-50 p-4 rounded-lg mb-4">
			<h3 className="text-sm font-medium mb-2">Format danych testowych:</h3>
			<div className="space-y-2">
				<p className="text-sm text-gray-600">
					Każdy przypadek testowy powinien zawierać:
				</p>
				<ul className="list-disc pl-5 text-sm text-gray-600">
					<li>
						<code>input</code>: dane wejściowe w formacie JSON (np. "[1,2,3]"
						lub "\"text\"" lub "[1,2,3]")
					</li>
					<li>
						<code>expectedOutput</code>: oczekiwany wynik w formacie JSON (np.
						"6" lub "[1,2]" lub "true")
					</li>
				</ul>
				<div className="mt-3">
					<p className="text-sm font-medium">
						Przykłady poprawnych przypadków testowych:
					</p>
					<pre className="bg-gray-100 p-2 rounded mt-1 text-sm">
						{`[
    {
        "input": "[[1,2,3],[5,6,4]]",
        "expectedOutput": "[7,0,8]"
    },
    {
        "input": "\\"abcabcbb\\"",
        "expectedOutput": "3"
    },
    {
        "input": "[[1,2],[3,4]]",
        "expectedOutput": "true"
    }
]`}
					</pre>
				</div>
			</div>
		</div>
	);
};

export default TestCaseExample;
