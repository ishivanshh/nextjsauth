import { connect } from "@/dbConfig/dbConfig";
import User from "@/models/userModel.js";
import bcryptjs from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export async function POST(request: NextRequest) {
  try {
    await connect();

    const reqBody = await request.json();
    const { email, password } = reqBody;

    const user = await User.findOne({ email });
    if (!user) {
      return NextResponse.json({ error: "User does not exist" }, { status: 400 });
    }

    const validPassword = await bcryptjs.compare(password, user.password);
    if (!validPassword) {
      return NextResponse.json({ error: "Invalid password" }, { status: 400 });
    }

    // Create token data 
    const tokendata = {
      id: user._id,
      email: user.email,
      username: user.username,
    };

    // Create token (jwt.sign is synchronous, no need for await)
    const token = jwt.sign(tokendata, process.env.TOKEN_SECRET!, { expiresIn: "1d" });

    // 1. Create the JSON response first
    const response = NextResponse.json({
      message: "Login successful",
      success: true,
    });

    // 2. Set the token into the response cookies
    response.cookies.set("token", token, {
      httpOnly: true, // Prevents client-side JS from reading it (secure against XSS)
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 60 * 60 * 24, // 1 day in seconds
    });

    // 3. Return the response containing the cookie
    return response;

  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Something went wrong";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}