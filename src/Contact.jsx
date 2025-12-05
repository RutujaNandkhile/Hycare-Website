import './Contact.css'
const Contact = () => {
  return (
    <>
      <div className="contact-wrapper">
        <div className="contact-box">

          <h2 className="contact-heading">Contact Us</h2>
          <p className="contact-text">
            Reach out for CNC services, machining, fabrication, or any engineering support.
          </p>

          <form className="contact-form">
            <input type="text" placeholder="Full Name" required />
            <input type="email" placeholder="Email Address" required />
            <input type="tel" placeholder="Phone Number" required />
            <textarea rows="4" placeholder="Your Message"></textarea>

            <button className="contact-submit">Send Message</button>
          </form>

        </div>
      </div>
    </>
  );
};

export default Contact;
