import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import useTeacher from '../Contexts/Context'

function MyAppointments() {

  const { id } = useParams()
  const { Teachers } = useTeacher()

  const [tec, setTec] = useState(null)
  const [teaSlot, setTeaSlot] = useState([])
  const [slotIndex, setSlotIndex] = useState(0)
  const [slotTime, setSlotTime] = useState('')

  //  Find teacher
  const teacher = () => {
    const tec = Teachers.find((t) => t.id === id)
    setTec(tec)
  }

  //  Generate slots (Mon–Sat, till 5PM)
  const AvailableSlots = () => {

    let today = new Date()
    let allSlots = []

    for (let i = 0; i < 7; i++) {

      let currentdate = new Date(today)
      currentdate.setDate(today.getDate() + i)

      let day = currentdate.getDay()

      // Skip Sunday
      if (day === 0) continue

      //  End time = 5 PM
      let endTime = new Date(currentdate)
      endTime.setHours(17, 0, 0, 0)

      // Start time
      if (i === 0) {
        currentdate.setHours(
          currentdate.getHours() > 10 ? currentdate.getHours() + 1 : 10
        )
        currentdate.setMinutes(currentdate.getMinutes() > 30 ? 30 : 0)
      } else {
        currentdate.setHours(10)
        currentdate.setMinutes(0)
      }

      let timeslots = []

      while (currentdate < endTime) {

        let formattedTime = currentdate.toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit'
        })

        timeslots.push({
          datetime: new Date(currentdate),
          time: formattedTime
        })

        currentdate.setMinutes(currentdate.getMinutes() + 30)
      }

      allSlots.push(timeslots)
    }

    setTeaSlot(allSlots)
  }

  useEffect(() => {
    teacher()
  }, [Teachers, id])

  useEffect(() => {
    AvailableSlots()
  }, [tec])

  return (
    <>
      {!tec ? (
        <p className="text-center mt-10">Loading...</p>
      ) : (
        <div className="p-10">

          {/* TEACHER CARD */}
          <div className="flex flex-col md:flex-row gap-8 bg-white p-6 rounded-xl shadow">

            <img
              src={tec.image}
              alt={tec.name}
              className="w-[250px] h-[250px] object-cover rounded-lg"
            />

            <div>
              <h1 className="text-3xl font-bold">{tec.name}</h1>
              <p className="text-gray-500 mt-2 capitalize">{tec.speciality}</p>

              <p className="mt-4 text-gray-600">
                Experienced professor with strong subject knowledge and teaching skills.
              </p>
            </div>

          </div>

          {/* BOOKING SECTION */}
          <div className="mt-10">

            <h2 className="text-xl font-semibold mb-4">Booking slots</h2>

            {/*  DAYS */}
            <div className="flex gap-3 overflow-x-auto mb-6">
              {teaSlot.map((item, index) => {

                let date = new Date(item[0]?.datetime)

                return (
                  <div
                    key={index}
                    onClick={() => setSlotIndex(index)}
                    className={`px-4 py-3 rounded-full cursor-pointer text-center min-w-[70px]
                    ${slotIndex === index
                        ? "bg-blue-600 text-white"
                        : "border"
                      }`}
                  >
                    <p className="text-sm">
                      {date.toLocaleDateString("en-US", { weekday: "short" })}
                    </p>
                    <p className="font-semibold">{date.getDate()}</p>
                  </div>
                )
              })}
            </div>

            {/*  TIME SLOTS */}
            <div className="flex gap-3 flex-wrap mb-6">
              {teaSlot[slotIndex]?.map((item, i) => (
                <button
                  key={i}
                  onClick={() => setSlotTime(item.time)}
                  className={`px-4 py-2 rounded-full border text-sm
                  ${slotTime === item.time
                      ? "bg-blue-600 text-white"
                      : "hover:bg-blue-500 hover:text-white"
                    }`}
                >
                  {item.time}
                </button>
              ))}
            </div>

            {/*  BUTTON */}
            <button
              onClick={() => alert(`Booked: ${slotTime}`)}
              className="bg-gradient-to-r from-indigo-500 to-blue-600 text-white px-8 py-3 rounded-full shadow hover:scale-105 transition"
            >
              Book an appointment
            </button>

          </div>

        </div>
      )}
    </>
  )
}

export default MyAppointments