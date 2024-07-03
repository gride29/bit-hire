import { Card, CardBody } from "@nextui-org/react";
import { useState, useEffect } from "react";

const Timer = () => {
	const [seconds, setSeconds] = useState(3600);

	useEffect(() => {
		const interval = setInterval(() => {
			setSeconds((prevSeconds) => (prevSeconds > 0 ? prevSeconds - 1 : 0));
		}, 1000);

		return () => clearInterval(interval);
	}, []);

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
