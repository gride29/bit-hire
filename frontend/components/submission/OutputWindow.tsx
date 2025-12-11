import React from "react";
import { Card, CardBody } from "@nextui-org/react";
import { OutputWindowProps } from "@/types";

const OutputWindow = ({ outputDetails }: OutputWindowProps) => {
	const getOutput = () => {
		let statusId = outputDetails?.status?.id;

		if (statusId === 6) {
			return (
				<pre className="px-2 py-1 font-normal text-xs text-red-500">
					{atob(outputDetails?.compile_output)}
				</pre>
			);
		} else if (statusId === 3) {
			return (
				<pre className="px-2 py-1 font-normal text-xs">
					{atob(outputDetails.stdout) !== null
						? `${atob(outputDetails.stdout)}`
						: null}
				</pre>
			);
		} else if (statusId === 5) {
			return (
				<pre className="px-2 py-1 font-normal text-xs text-red-500">
					{`Time Limit Exceeded`}
				</pre>
			);
		} else {
			return (
				<pre className="px-2 py-1 font-normal text-xs text-red-500">
					{atob(outputDetails?.stderr)}
				</pre>
			);
		}
	};

	return (
		<>
			<Card className="w-full h-52 rounded-md font-normal text-sm overflow-y-auto">
				<CardBody>{outputDetails ? <>{getOutput()}</> : null}</CardBody>
			</Card>
		</>
	);
};

export default OutputWindow;
