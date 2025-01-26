import { connect } from "@/dbConfig/dbConfig";
import User from "@/models/UserModel"; // Single model for both users and admins
import { NextRequest, NextResponse } from "next/server";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";

connect();

export async function POST(request: NextRequest) {
  try {
    const reqBody = await request.json();
    const { email, password } = reqBody;

    // Find the user or admin by email
    const user = await User.findOne({ email });
    if (!user) {
      return NextResponse.json({ error: "User does not exist" }, { status: 400 });
    }

    // Validate the password
    const validPassword = await bcryptjs.compare(password, user.password);
    if (!validPassword) {
      return NextResponse.json({ error: "Invalid password" }, { status: 400 });
    }

    // Prepare token data, including the role (default to 'user' if not defined)
    const tokenData = {
      id: user._id,
      username: user.username,
      email: user.email,
      role: user.role || "user",
    };

    // Generate JWT token
    const token = jwt.sign(tokenData, process.env.TOKEN_SECRET!, { expiresIn: "7d" });

    // Prepare the response
    const response = NextResponse.json({
      message: "Login Successful",
      success: true,
      data: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role || "user",
        token,
      },
    });

    // Set the token as an HTTP-only cookie
    response.cookies.set("token", token, { httpOnly: true });

    return response;
  } catch (error: any) {
    // Handle errors and return a generic response
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
