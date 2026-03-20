import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";


export async function POST(request) {
    const body = await request.json();
    const student = await prisma.student.create({
        data: {
            name: body.name,
            email: body.email,
            class: body.class
        }
    })

    return NextResponse.json({
        success: true,
        message: "Students created successfully.",
        payload: student,
    })
}


export async function GET() {
    const student = await prisma.student.findMany();

    return NextResponse.json({
        success: true,
        message: "Students fetched successfully",
        payload: student,
    })
}


export async function GET(request) {
    const { searchParams } = new URL(request.url);
    const name = searchParams.get("name");
    const searchByName = await prisma.student.findMany({
        where: {
            name: {
                contains: name,
                mode: "insensitive"
            }
        }
    })  
    return NextResponse.json({
        success: true,
        status: 200,
        message: "Search Student successfully",
        payload: searchByName
    })
}
