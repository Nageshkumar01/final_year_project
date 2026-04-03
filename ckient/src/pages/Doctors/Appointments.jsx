import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import DoctorsData from "./DoctorsData.json";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { setHours, setMinutes } from "date-fns";
import toast from "react-hot-toast";

const Appointments = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const doctor = DoctorsData.find((d) => d.id === Number(id));

  const [selectedDateTime, setSelectedDateTime] = useState(new Date());

  const extractDate = (dateObj) => {
    const day = String(dateObj.getDate()).padStart(2, "0");
    const month = String(dateObj.getMonth() + 1).padStart(2, "0");
    const year = dateObj.getFullYear();
    return `${day}-${month}-${year}`;
  };

  const extractTime = (timeObj) => {
    let hours = timeObj.getHours();
    const minutes = timeObj.getMinutes();
    const seconds = timeObj.getSeconds();
    const ampm = hours >= 12 ? "PM" : "AM";

    hours = hours % 12;
    hours = hours ? hours : 12;

    return `${String(hours).padStart(2, "0")}:${String(
      minutes
    ).padStart(2, "0")}:${String(seconds).padStart(2, "0")} ${ampm}`;
  };

  const handleBooking = () => {
    if (!doctor.available) {
      toast.error("Doctor not available");
      return;
    }

    const bookingData = {
      doctorId: doctor.id,
      slotDate: extractDate(selectedDateTime),
      slotTime: extractTime(selectedDateTime),
    };

    console.log("Booking:", bookingData);

    toast.success("Appointment Booked Successfully");
    navigate("/");
  };

  if (!doctor) return <h3>Doctor not found</h3>;

  return (
    <div className="container docinfo-container" style={{ minHeight: "55vh" }}>
      <div className="row m-3">
        <div className="col-md-3 d-flex flex-column align-items-center">
          <img src={doctor.pic} alt="doc" height={200} width={200} />
          <h6>{doctor.name}</h6>
          <h6 className={doctor.available ? "text-success" : "text-danger"}>
            {doctor.available ? "Available" : "Not Available"}
          </h6>
        </div>

        <div className="col-md-8 d-flex flex-column justify-content-center m-3">
          <h6>Experience: {doctor.experience} Years</h6>
          <h6>About Doctor:</h6>
          <p>{doctor.about}</p>
          <h5>Consultation Fee: ₹{doctor.fee}</h5>

          <div className="date-time mt-3">
            <h6>Select Booking Date & Time 👇</h6>

            <DatePicker
              className="calender"
              minDate={new Date()}
              selected={selectedDateTime}
              onChange={(date) => setSelectedDateTime(date)}
              showTimeSelect
              timeFormat="h:mm aa"
              timeIntervals={30}
              dateFormat={"d-MMMM-yyyy h:mm aa"}
              minTime={new Date()}
              maxTime={setHours(setMinutes(new Date(), 0), 22)}
            />

            <p>
              Selected:{" "}
              {selectedDateTime.toLocaleString()}
            </p>
          </div>

          <button
            className="btn btn-primary w-50"
            onClick={handleBooking}
            disabled={!doctor.available}
          >
            {doctor.available ? "Book Now" : "Doctor Not Available"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Appointments;