import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

export async function POST(request: NextRequest) {
	try {
		const body = await request.json();

		const options = {
			method: "POST",
			url: `${process.env.RAPID_API_URL}/batch?base64_encoded=true`,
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
		console.error("Error submitting batch:", error);
		return NextResponse.json(
			{ error: "Failed to submit batch" },
			{ status: 500 }
		);
	}
}

export async function GET(request: NextRequest) {
	try {
		const searchParams = request.nextUrl.searchParams;
		const tokens = searchParams.get("tokens");

		if (!tokens) {
			return NextResponse.json(
				{ error: "Tokens parameter is required" },
				{ status: 400 }
			);
		}

		const options = {
			method: "GET",
			url: `${process.env.RAPID_API_URL}/batch`,
			params: {
				tokens: tokens,
				base64_encoded: "true",
				fields: "*",
			},
			headers: {
				"X-RapidAPI-Host": process.env.RAPID_API_HOST,
				"X-RapidAPI-Key": process.env.RAPID_API_KEY,
			},
		};

		const response = await axios.request(options);
		return NextResponse.json(response.data);
	} catch (error) {
		console.error("Error fetching batch results:", error);
		return NextResponse.json(
			{ error: "Failed to fetch batch results" },
			{ status: 500 }
		);
	}
}
