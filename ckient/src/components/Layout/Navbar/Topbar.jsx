import React from "react";

const Topbar = () => {
  return (
    <>
      <div className="topbar-container">
        <h6>
          {" "}
          <i className="fa-solid fa-phone-volume"></i> Emergency Call :
          8742####10
        </h6>
        <h6>
          {" "}
          <i className="fa-solid fa-clock"></i> 10:00am TO 10:00pm
        </h6>
        <h6>
          {" "}
          <i className="fa-solid fa-envelope"></i> MediCareHelp.com
        </h6>
        <h6>
          {" "}
          <i className="fa-solid fa-caret-down"></i> English
        </h6>
      </div>
    </>
  );
};

export default Topbar;
