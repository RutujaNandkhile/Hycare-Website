import React from "react";

const ServicesCard = ({ icon, title, description }) => {
  return (
    <div className="card p-4 h-100 text-center">
      <div className="service-icon mb-3" style={{ fontSize: "40px" }}>
        {icon}
      </div>
      <h5 className="fw-semibold mb-2">{title}</h5>
      <p>{description}</p>
    </div>
  );
};

export default ServicesCard;
