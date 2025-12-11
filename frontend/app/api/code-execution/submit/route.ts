import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

export async function POST(request: NextRequest) {
	try {
		const body = await request.json();

		const options = {
			method: "POST",
			url: process.env.RAPID_API_URL,
			params: { base64_encoded: "true", fields: "*" },
			headers: {
				"content-type": "application/json",
				"X-RapidAPI-Host": process.env.RAPID_API_HOST,
				"X-RapidAPI-Key": process.env.RAPID_API_KEY,
			},
			data: body,
		};

		const response = await axios.request(options);
		return NextResponse.json(response.data);
	} catch (error) {
		console.error("Error submitting code:", error);
		return NextResponse.json(
			{ error: "Failed to submit code" },
			{ status: 500 }
		);
	}
}
