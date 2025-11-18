import connect from "@/lib/db";
import Category from "@/lib/modals/category";
import { NextResponse } from "next/server";

export const GET = async () => {
    try {
        await connect();
        const categories = await Category.find();
        return NextResponse.json(categories, { status: 200 });
    } catch (error: any) {
        console.error("Error in fetching categories:", error);
        return NextResponse.json(
            { message: "Error in fetching categories", error: error.message },
            { status: 500 }
        );
    }
};
export const POST = async (request: Request) => {
    try {
        const body = await request.json();
        await connect();

        const newCategory = new Category(body);
        await newCategory.save();

        return NextResponse.json(
            { message: "Category created successfully", category: newCategory },
            { status: 201 }
        );
    } catch (error: any) {
        console.error("Error in creating category:", error);
        return NextResponse.json(
            { message: "Error in creating category", error: error.message },
            { status: 500 }
        );
    }
};