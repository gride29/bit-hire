"use client";

import { Card, CardBody } from "@nextui-org/react";
import { useState, useEffect } from "react";
import axios from "axios";
import { getCookie } from "cookies-next";

const Timer = ({ submissionId, onTimeUpdate }: any) => {
	const [seconds, setSeconds] = useState(3600);
	const token = getCookie("authToken");

	useEffect(() => {
		const fetchTimer = async () => {
			try {
				const response = await axios.get(
					`/v1/job-service/timer/${submissionId}`,
					{
						headers: {
							Authorization: `Bearer ${token}`,
						},
					}
				);
				setSeconds(response.data);
			} catch (error) {
				console.error("Error fetching timer:", error);
			}
		};

		fetchTimer();
	}, [submissionId, token]);

	useEffect(() => {
		const interval = setInterval(() => {
			setSeconds((prevSeconds) => {
				const newSeconds = prevSeconds > 0 ? prevSeconds - 1 : 0;
				onTimeUpdate(newSeconds);
				return newSeconds;
			});
		}, 1000);

		return () => clearInterval(interval);
	}, [onTimeUpdate]);

	return (
		<Card className="mt-4 p-4 mb-1">
			<CardBody className="text-3xl font-mono px-4 py-2 rounded-lg text-center">
				{Math.floor(seconds / 60)}:
				{seconds % 60 < 10 ? `0${seconds % 60}` : seconds % 60}
			</CardBody>
		</Card>
	);
};

export default Timer;
