import dbConnect from "@/lib/dbConnect";
import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";

export const DELETE = async(request,{params}) => {
    const p = await params;
    const bookingCollection = dbConnect("booking");
    const query = {_id: new ObjectId(p.id)}
    const deleteBooking = await bookingCollection.deleteOne(query);
    return NextResponse.json(deleteBooking);
}
 
export const GET = async(request,{params}) => {
    const p = await params;
    const bookingCollection = dbConnect("booking");
    const query = {_id: new ObjectId(p.id)}
    const singleBooking = await bookingCollection.findOne(query)

    return NextResponse.json(singleBooking);
}

export const PATCH = async(request,{params}) => {
    const {id} = await params;
    const body = await request.json();
    const bookingCollection = dbConnect("booking");
    const filter = {_id : new ObjectId(id)};
    const updateDoc = {
        $set: {
            date:body.date,
            phone:body.phone,
            address:body.address
        },
    }
    const result = await bookingCollection.updateOne(filter,updateDoc);
    return NextResponse.json(result);
}