import React from "react";
import "./ShortIntro.css";
import ImageHos from "../../../assets/images/hospital/hos.jpg";

const ShortIntro = () => {
  return (
    <>
      <div className="intro-container">
        <div className="row">
          <div className="col-md-6 img-container">
            <img src={ImageHos} alt="hospital" className="hos-image" />
          </div>

          <div className="col-md-5 info-container">
            <h1>MediCare</h1>
            <h6>Your Health, Our Priority</h6>

            <p>
              Welcome to MediCare, where advanced medical technology meets
              compassionate care. Our expert doctors and modern facilities ensure
              you receive the best treatment with comfort and trust.
            </p>

            <p>
              From routine checkups to specialized treatments, we are committed
              to providing reliable and accessible healthcare for you and your
              family — anytime, anywhere.
            </p>

            <button className="btn btn-primary">
              Book an Appointment
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ShortIntro;