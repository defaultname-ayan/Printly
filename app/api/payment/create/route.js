import { NextResponse } from "next/server";
import Razorpay from "razorpay";

const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
})

export default async function POST(req) {
    const {amount} = await req.json()
    const options = {
        amount: amount, 
        currency: "INR",
        receipt: "receipt_" + Math.random().toString(36).substring(7),
    }
    try {
        const order = new razorpay.orders.create(options)
        return NextResponse.json(order)
    } catch (error) {
        return NextResponse.json({error:"error occured while generating payment",error})
    }
}