import { NextResponse } from "next/server";
import crypto from "crypto"
export default async function POST(req){
    const {razorpay_order_id, razorpay_payment_id, razorpay_signature} = await req.json()
    const body =razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSignature = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
    .update(body.toString())
    .digest("hex");
    const isAuthenticated = expectedSignature == razorpay_signature
    if(isAuthenticated){
        NextResponse.json({success: true})
    }else {
    return NextResponse.json({ success: false }, { status: 400 });
  }
} 