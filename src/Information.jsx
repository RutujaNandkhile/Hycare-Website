import React from "react";
import servicesData from "./ServicesData";

const Information = () => {
  return (
    <section className="services-section py-5">
      <div className="container text-center">
        <h2 className="fw-bold mb-4">
          Our <span>Services</span>
        </h2>
        <p className="text-muted mb-5">
          We provide customized IT solutions designed to help businesses reach their objectives effectively.
        </p>

        <div className="row g-4">
          {servicesData.map((service, index) => (
            <div key={index} className="col-lg-6 col-md-12">
              <div className="card p-4 h-100 text-center">
                <div className="service-icon mb-3" style={{ fontSize: "40px" }}>
                  {service.icon}
                </div>

                <h5 className="fw-semibold mb-2">{service.title}</h5>

                <p>{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Information;
