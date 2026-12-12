import UpdateBooking from "@/app/myBookings/components/UpdateBooking";
import dbConnect from "@/lib/dbConnect";
import { ObjectId } from "mongodb";


const updateBooking = async({params}) => {
    const id = await params;
    const bookingCollection = dbConnect("booking");
    const booking = await bookingCollection.findOne({ _id: new ObjectId(id) });

    if (!booking) {
    return (
      <p className="mt-20 text-center text-xl text-slate-500">
        Booking not found
      </p>
    );
  }

  const bookingData = {
    ...booking,
    _id: booking._id.toString(),
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <h2 className="mb-6 text-2xl font-bold text-slate-800">Update Booking</h2>
      <UpdateBooking booking={bookingData} />
    </div>
  )
}

export default updateBooking