import connect from "@/lib/db"
import { NextResponse } from "next/server";
import Order from "@/lib/modals/order";

export async function POST(req: Request) {
    try {
        await connect();
        const body = await req.json();
        const { userInformation, cartItems } = body;

        if (!userInformation || !cartItems || cartItems.length === 0) {
            return NextResponse.json(
                { success: false, message: "Missing fields" },
                { status: 400 }
            );
        }

        const newOrder = await Order.create({
            userInformation,
            cartItems
        });

        return NextResponse.json(
            { success: true, message: "Order placed successfully", order: newOrder },
            { status: 201 }
        );

    } catch (error: any) {
        console.error("Order creation error:", error);
        return NextResponse.json(
            { success: false, message: error.message },
            { status: 500 }
        );
    }
}
