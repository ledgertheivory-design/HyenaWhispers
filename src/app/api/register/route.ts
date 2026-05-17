import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { fullName, dob, email, phoneNumber, password } = body;

    // Check if a user with this email already exists
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return NextResponse.json({ error: "Email is already in use." }, { status: 400 });
    }

    // Hash the password securely (scrambles it 10 times)
    const hashedPassword = await bcrypt.hash(password, 10);

    // Save the new user to the database
    await prisma.user.create({
      data: {
        fullName,
        dob,
        email,
        phoneNumber,
        hashedPassword, // Notice we save the hash, NOT the raw password
      },
    });

    return NextResponse.json({ message: "Registration successful!" }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "An error occurred during registration." }, { status: 500 });
  }
}
