'use client'

import { useRouter } from 'next/navigation';
import React from 'react';
import { MdDeleteForever } from 'react-icons/md';

const DeleteBooking = ({id}) => {

    const router = useRouter();

      const handleDeleteBooking = async () => {
      const res = await fetch(`/api/bookings/${id}`,
         { method: "DELETE" });
        const data = await res.json()
        if (res.ok) {
      router.refresh();
    }
  };


    return (
        <div onClick={handleDeleteBooking}>
            <MdDeleteForever size={23} />
        </div>
    );
}

export default DeleteBooking;