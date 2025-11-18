import connect from "@/lib/db"
import { NextResponse } from "next/server";
import Order from "@/lib/modals/order";

const Post = async (req: Request) => {
    try {
        await connect()
        const body = req.json();
        // @ts-ignore
        const { userInformation, cartItems } = body;
        if (!userInformation || !cartItems || cartItems.length === 0) {
            return NextResponse.json(
                { error: "Missing fields" },
                { status: 400 }
            );
        }

        const newOrder = await Order.create({
            userInformation,
            cartItems
        })
        return NextResponse.json(
            { error: "Order dispatched" },
            { status: 201 }
        );
    }
    catch (error:any) {
        return NextResponse.json(
            { error: error.message },
            { status: 500 }
        );
    }

}