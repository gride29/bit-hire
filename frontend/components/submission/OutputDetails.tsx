import React from "react";
import { OutputDetailsProps } from "@/types";

const OutputDetails = ({ outputDetails }: OutputDetailsProps) => {
	return (
		<div className="metrics-container ml-1 mt-5 flex flex-col space-y-4">
			<p className="text-sm">
				Status:
				<span className=" px-2 py-1 rounded-md">
					{outputDetails?.status?.description}
				</span>
			</p>
			<p className="text-sm">
				Pamięć:
				<span className=" px-2 py-1 rounded-md">
					{outputDetails?.memory && outputDetails?.memory + " kB"}
				</span>
			</p>
			<p className="text-sm">
				Czas:
				<span className=" px-2 py-1 rounded-md">
					{outputDetails?.time && outputDetails?.time + " s"}
				</span>
			</p>
		</div>
	);
};

export default OutputDetails;
