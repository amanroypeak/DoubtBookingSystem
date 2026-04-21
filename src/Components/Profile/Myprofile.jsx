import React, { useState } from "react";
import { assets } from "../../assets/Use";

function MyProfile() {

  // initial data 
  const [user, setUser] = useState({
    name: "Aman Roy",
    email: "aman@gmail.com",
    phone: "9876543210",
    address: "Kolkata, India",
    image: assets.profile
  });

  // edit mode
  const [isEdit, setIsEdit] = useState(false);

  //  input change handler
  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    });
  };

  //  save button
  const handleSave = () => {
    setIsEdit(false);
    console.log("Saved Data:", user);
  };

  return (
    <div className="p-10 flex justify-center">

      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-3xl">

        {/* PROFILE TOP */}
        <div className="flex flex-col md:flex-row gap-8 items-center">

          {/*  IMAGE (NOT EDITABLE) */}
          <img
            src={user.image}
            alt="profile"
            className="w-40 h-40 rounded-full object-cover border"
          />

          {/* DETAILS */}
          <div className="w-full space-y-4">

            {/* NAME */}
            <input
              type="text"
              name="name"
              value={user.name}
              onChange={handleChange}
              disabled={!isEdit}
              placeholder="Name"
              className={`w-full p-2 border rounded ${
                !isEdit && "bg-gray-100"
              }`}
            />

            {/* EMAIL */}
            <input
              type="email"
              name="email"
              value={user.email}
              onChange={handleChange}
              disabled={!isEdit}
              placeholder="Email"
              className={`w-full p-2 border rounded ${
                !isEdit && "bg-gray-100"
              }`}
            />

            {/* PHONE */}
            <input
              type="text"
              name="phone"
              value={user.phone}
              onChange={handleChange}
              disabled={!isEdit}
              placeholder="Contact Number"
              className={`w-full p-2 border rounded ${
                !isEdit && "bg-gray-100"
              }`}
            />

            {/* ADDRESS */}
            <textarea
              name="address"
              value={user.address}
              onChange={handleChange}
              disabled={!isEdit}
              placeholder="Address"
              className={`w-full p-2 border rounded ${
                !isEdit && "bg-gray-100"
              }`}
            />

          </div>
        </div>

        {/*  BUTTONS */}
        <div className="mt-8 flex gap-4 justify-end">

          {!isEdit ? (
            <button
              onClick={() => setIsEdit(true)}
              className="px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700"
            >
              Edit
            </button>
          ) : (
            <button
              onClick={handleSave}
              className="px-6 py-2 bg-green-600 text-white rounded-full hover:bg-green-700"
            >
              Save
            </button>
          )}

        </div>

      </div>

    </div>
  );
}

export default MyProfile;