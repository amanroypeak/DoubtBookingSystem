import React, { useState } from "react";
import useTeacher from "../Contexts/Context";

function Appointments() {

  // Context se data 
  const { Teachers } = useTeacher();

  // Assume user ke 2 appointments 
  const [appointments, setAppointments] = useState([
    {
      id: "tea1",
      date: "18 Apr 2026",
      time: "12:00 PM"
    },
    {
      id: "tea4",
      date: "20 Apr 2026",
      time: "10:30 AM"
    }
  ]);

  //  Cancel handler
  const handleCancel = (id) => {

    const confirmCancel = window.confirm("Do you want to cancel?");

    if (confirmCancel) {
      const updated = appointments.filter((item) => item.id !== id);
      setAppointments(updated);
    }
  };

  return (
    <div className="p-10">

      <h1 className="text-3xl font-bold mb-8">My Appointments</h1>

      {/*LIST */}
      <div className="flex flex-col gap-6">

        {appointments.length === 0 ? (
          <p>No appointments found</p>
        ) : (
          appointments.map((app, index) => {

            //teacher find
            const teacher = Teachers.find((t) => t.id === app.id);

            return (
              <div
                key={index}
                className="flex flex-col md:flex-row items-center justify-between bg-white p-6 rounded-xl shadow"
              >

                {/* LEFT SIDE */}
                <div className="flex items-center gap-6">

                  <img
                    src={teacher?.image}
                    alt={teacher?.name}
                    className="w-24 h-24 rounded-lg object-cover"
                  />

                  <div>
                    <h2 className="text-xl font-semibold">{teacher?.name}</h2>
                    <p className="text-gray-500 capitalize">
                      {teacher?.speciality}
                    </p>

                    <p className="mt-2 text-sm">
                      Date: {app.date}
                    </p>
                    <p className="text-sm">
                      Time: {app.time}
                    </p>
                  </div>

                </div>

                {/* CANCEL BUTTON */}
                <button
                  onClick={() => handleCancel(app.id)}
                  className="mt-4 md:mt-0 px-6 py-2 border border-red-500 text-red-500 rounded-full hover:bg-red-500 hover:text-white transition"
                >
                  Cancel Appointment
                </button>

              </div>
            );
          })
        )}

      </div>

    </div>
  );
}

export default Appointments;