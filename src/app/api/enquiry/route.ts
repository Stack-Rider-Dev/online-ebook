import { NextRequest, NextResponse } from "next/server";
import { connect } from "@/dbConfig/dbConfig"; 
import Enquiry from "@/models/EnquiryModel"; 

export async function POST(request: NextRequest) {
  try {
    await connect();

    const { fullName, email, phoneNumber, companyName, designation, query } = await request.json();

    const newEnquiry = new Enquiry({
      fullName,
      email,
      phoneNumber,
      companyName,
      designation,
      query,
    });

    await newEnquiry.save();

    return NextResponse.json({ success: true, message: "Enquiry submitted successfully" }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
