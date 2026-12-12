"use client";

import { useRouter } from "next/navigation";

const UpdateBooking = ({ booking }) => {
  const router = useRouter();

  const handleUpdate = async (e) => {
    e.preventDefault();
    const form = e.target;

    const updatedData = {
      date: form.date.value,
      phone: form.phone.value,
      address: form.address.value,
    };

    const res = await fetch(`/api/bookings/${booking._id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedData),
    });

    const data = await res.json();
    console.log(data);

    if (res.ok) {
      router.push("/myBookings");
      router.refresh();
    }
  };

  return (
    <form
      onSubmit={handleUpdate}
      className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      {/* সার্ভিসের নাম ও দাম শুধু দেখার জন্য (readOnly) */}
      <div>
        <label className="block text-sm font-medium text-slate-700">
          Service Name
        </label>
        <input
          type="text"
          defaultValue={booking.serviceName}
          readOnly
          className="mt-1 w-full rounded-lg border bg-slate-100 p-2.5 text-slate-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700">
          Price
        </label>
        <input
          type="text"
          defaultValue={booking.servicePrice}
          readOnly
          className="mt-1 w-full rounded-lg border bg-slate-100 p-2.5 text-slate-500"
        />
      </div>

      {/* এডিট করার ফিল্ডগুলো */}
      <div>
        <label className="block text-sm font-medium text-slate-700">
          Service Date
        </label>
        <input
          type="date"
          name="date"
          defaultValue={booking.date}
          required
          className="mt-1 w-full rounded-lg border p-2.5"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700">
          Phone
        </label>
        <input
          type="text"
          name="phone"
          defaultValue={booking.phone}
          required
          className="mt-1 w-full rounded-lg border p-2.5"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700">
          Address
        </label>
        <input
          type="text"
          name="address"
          defaultValue={booking.address}
          required
          className="mt-1 w-full rounded-lg border p-2.5"
        />
      </div>

      <button
        type="submit"
        className="w-full cursor-pointer rounded-lg bg-red-500 py-2.5 font-semibold text-white hover:bg-red-600"
      >
        Update Booking
      </button>
    </form>
  );
};

export default UpdateBooking;