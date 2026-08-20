import { NextResponse } from "next/server";

export async function GET() {
    try {
        const response = NextResponse.json({
            message: "logout Successful",
            success: true
        })
        // we are setting token is empty and expiring the token just now.
        response.cookies.set("token", "",
            { httpOnly: true, path: "/", expires: new Date(0) });
        return response;
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 })
    }
}