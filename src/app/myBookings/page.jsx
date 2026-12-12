import { authOptions } from "@/lib/authOptions";
import dbConnect from "@/lib/dbConnect";
import { getServerSession } from "next-auth";
import Image from "next/image";
import { redirect } from "next/navigation";
import { FaRegEdit } from "react-icons/fa";
import DeleteBooking from "./components/DeleteBooking";
import Link from "next/link";

const MyBookings = async () => {
  const session = await getServerSession(authOptions);

  if (!session?.user?.email) {
    redirect("/login");
  }

  const bookingCollection = dbConnect("booking");
  const myBookings = await bookingCollection
    .find({ email: session?.user?.email })
    .toArray();

  return (
    <div className="mx-auto max-w-5xl px-2">
      {myBookings.length > 0 ? (
        <div className="mt-8 overflow-x-auto rounded-xl border border-slate-200 shadow-sm">
          <table className="w-full border-collapse bg-white text-left">
            <thead className="bg-slate-100 text-slate-700">
              <tr>
                <th className="border-b border-slate-200 p-4 font-semibold">
                  Service Img
                </th>
                <th className="border-b border-slate-200 p-4 font-semibold">
                  Service Name
                </th>
                <th className="border-b border-slate-200 p-4 font-semibold">
                  Service Date
                </th>
                <th className="border-b border-slate-200 p-4 font-semibold">
                  Price
                </th>
                <th className="border-b border-slate-200 p-4 text-center font-semibold">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {myBookings.map((booking) => (
                <tr
                  key={booking._id.toString()}
                  className="border-b border-slate-100 transition-colors hover:bg-slate-50"
                >
                  <td className="p-4">
                    <div className="relative h-12 w-16 overflow-hidden rounded-md bg-slate-200">
                      <Image
                        src={booking.serviveImg}
                        alt={booking.serviceName}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </div>
                  </td>
                  <td className="p-4 font-medium text-slate-900">
                    {booking.serviceName}
                  </td>
                  <td className="p-4 text-slate-500">{booking.date}</td>
                  <td className="p-4 font-semibold text-red-500">
                    {booking.servicePrice}
                  </td>
                  <td className="p-4">
                    <div className="flex items-center justify-center gap-3">
                      <Link href={`/updateBooking/${booking._id.toString()}`}><FaRegEdit size={20} /></Link>
                      <DeleteBooking id={booking._id.toString()} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="mt-20 text-2xl font-bold text-center text-slate-500">No booking available</p>
      )}
    </div>
  );
}

export default MyBookings;
