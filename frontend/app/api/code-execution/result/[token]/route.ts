import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

export async function GET(
	request: NextRequest,
	{ params }: { params: { token: string } }
) {
	try {
		const { token } = params;

		const options = {
			method: "GET",
			url: `${process.env.RAPID_API_URL}/${token}`,
			params: { base64_encoded: "true", fields: "*" },
			headers: {
				"X-RapidAPI-Host": process.env.RAPID_API_HOST,
				"X-RapidAPI-Key": process.env.RAPID_API_KEY,
			},
		};

		const response = await axios.request(options);
		return NextResponse.json(response.data);
	} catch (error) {
		console.error("Error fetching result:", error);
		return NextResponse.json(
			{ error: "Failed to fetch result" },
			{ status: 500 }
		);
	}
}
