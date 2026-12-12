import dbConnect from "@/lib/dbConnect";
import { authOptions } from "@/lib/authOptions";
import { ObjectId } from "mongodb";
import Image from "next/image";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

const CheckoutPage = async ({ params }) => {
  const { id } = await params;
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) {
    redirect(`/login?callbackUrl=/checkout/${id}`);
  }

  const serviceCollection = dbConnect("services");
  const service = await serviceCollection.findOne({
    _id: new ObjectId(id),
  });

  if (!service) {
    return (
      <main className="px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-slate-900">
          Service not found
        </h1>
        <Link href="/" className="mt-4 inline-block text-red-500">
          Back to services
        </Link>
      </main>
    );
  }

  const handleServiceBooking = async(fromData) => {
    'use server'
    const serviceTitle = fromData.get('service');
    const amount = fromData.get('amount');
    const email = fromData.get('email');
    const phone = fromData.get('phone');
    const addres = fromData.get('address');
    const date = fromData.get('date');

    const bookingPayload = {
      // session
      customerName:session?.user?.name,
      email,

      // user input
      date,
      phone,
      addres,

      // Extra Information
      service_id:service._id,
      serviceName:serviceTitle,
      serviveImg:service.img,
      servicePrice:amount

    }

    try{
      const bookingCollection = dbConnect("booking");
      const result = await bookingCollection.insertOne(bookingPayload);
      console.log("Database e save hoye geche!", result);
    }
    catch(error){
      console.log("Error:", error);
    }

    console.log(bookingPayload);
  }

  return (
    <main className="bg-slate-50 px-4 py-10 md:py-16">
      <div className="mx-auto max-w-5xl">
        <Link
          href={`/services/${service._id}`}
          className="mb-8 inline-flex text-sm font-semibold text-red-500"
        >
          ← Back to service
        </Link>

        <section className="grid overflow-hidden rounded-2xl bg-white shadow-xl md:grid-cols-2">
          <div className="relative min-h-72 bg-slate-100">
            <Image
              src={service.img}
              alt={service.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>

          <div className="p-6 sm:p-10">
            <p className="text-sm font-bold uppercase tracking-widest text-red-500">
              Checkout
            </p>
            <h1 className="mt-3 text-3xl font-bold text-slate-900">
              {service.title}
            </h1>
            <p className="mt-4 text-slate-500">
              {service.description || "Book this service for your car."}
            </p>
            <p className="mt-6 text-3xl font-bold text-red-500">
              ${service.price}
            </p>

            <form action={handleServiceBooking} className="mt-8 space-y-4">
              <input
                type="text"
                name="service"
                value={service.title}
                readOnly
                required
                aria-label="Service"
                className="input w-full border-slate-200 bg-slate-100"
              />
              <input
                type="text"
                name="amount"
                value={`$${service.price}`}
                readOnly
                required
                aria-label="Amount"
                className="input w-full border-slate-200 bg-slate-100"
              />
              <input
                type="email"
                name="email"
                value={session?.user?.email || ""}
                readOnly
                required
                aria-label="Email"
                className="input w-full border-slate-200 bg-slate-100"
              />
              <input
                type="tel"
                name="phone"
                placeholder="Your phone number"
                required
                className="input w-full border-slate-200"
              />
              <input
                type="date"
                name="date"
                required
                className="input w-full border-slate-200"
              />
              <textarea
                name="address"
                placeholder="Your address"
                required
                rows={4}
                className="textarea w-full border-slate-200"
              />
              <button
                type="submit"
                className="btn w-full border-0 bg-red-500 text-white hover:bg-red-600"
              >
                Confirm Booking
              </button>
            </form>
          </div>
        </section>
      </div>
    </main>
  );
};

export default CheckoutPage;