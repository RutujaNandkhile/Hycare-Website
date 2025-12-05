const About = () => {
  return (
    <>
       <div className="container-fluid about-section py-5">
  <div className="row align-items-center">

    {/* Image Section */}
    <div className="col-lg-6 col-md-12">
      <img
        src="/img/2022-06-18.webp"
        alt="About Us"
        className="img-fluid about-img"
      />
    </div>

    {/* Text Section */}
    <div className="col-lg-6 col-md-12 about-text">
      <h2>About HyCare Engineering</h2>
      <p>
       At HYCARE ENGINEERING, our experienced team delivers top-quality spot-welding electrodes, CNC components, and fabrication services. We combine expertise, precision, and modern techniques to ensure exceptional results for our clients. Our products are suitable for high-conductivity materials like copper and are ideal for spot welding, roller seam welding, projection welding, and upset welding.

Our state-of-the-art CNC and VMC machines enable us to produce components with unmatched precision and consistency. From prototyping to mass production, we cater to diverse requirements with a focus on quality and efficiency.
      </p>
    </div>

  </div>
</div>
    </>
  );
};

export default About;
