import { connect } from "@/dbConfig/dbConfig";
import Contact from "@/models/ContactModel"; 
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    await connect(); // Establish the database connection

    const { firstName, lastName, contactNumber, email, message } = await request.json();

    const newContact = new Contact({
      firstName,
      lastName,
      contactNumber,
      email,
      message,
    });

    await newContact.save();

    return NextResponse.json({ success: true, message: "Contact details saved successfully" }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
