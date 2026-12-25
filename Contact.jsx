
function Contact() {
  return (
    <div className="contact">

      {/* Hero Section */}
      <div className="contact-hero">
        <p>WE WOULD LOVE TO HEAR FROM YOU</p>
        <h1>Contact Us</h1>
        <p>
          Have a question about our collections or your shopping
          experience? Get in touch with us. We are happy to help!
        </p>
      </div>

      {/* Contact Information */}
      <div className="contact-info">

        <div className="contact-card">
          <h2>Email Us</h2>
          <p>bloom@gmail.com</p>
          <p>Send us your questions and suggestions.</p>
        </div>

        <div className="contact-card">
          <h2>Call Us</h2>
          <p>+91 9876543210</p>
          <p>Contact us for shopping assistance.</p>
        </div>

        <div className="contact-card">
          <h2>Visit Us</h2>
          <p>Chennai, Tamil Nadu</p>
          <p>We are happy to assist our customers.</p>
        </div>

      </div>

      {/* Business Information */}
      <div className="contact-details">
        <h2>How Can We Help You?</h2>

        <p>
          At Bloom, customer satisfaction is important to us.
          Whether you need help choosing an outfit, want to know
          about our products or have feedback, please contact us.
        </p>

        <p>
          Our support team is here to make your shopping
          experience simple and enjoyable.
        </p>
      </div>

      {/* Contact Form */}
      <div className="contact-form-section">
        <h2>Send Us a Message</h2>

        <p>
          Fill in the form below and share your questions
          or feedback with us.
        </p>

        <form onSubmit={(e) => {
          e.preventDefault();
          alert("Message submitted successfully!");
          e.target.reset();
        }}>

          <input
            type="text"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            placeholder="Your Email"
            required
          />

          <input
            type="tel"
            placeholder="Your Phone Number"
          />

          <input
            type="text"
            placeholder="Subject"
            required
          />

          <textarea
            placeholder="Your Message"
            required
          ></textarea>

          <button type="submit">Submit Message</button>

        </form>
      </div>

      {/* Closing Section */}
      <div className="contact-footer">
        <h2>Thank You for Choosing Bloom!</h2>
        <p>
          We appreciate your interest in our store.
          Your feedback helps us serve you better.
        </p>
      </div>

    </div>
  );
}

export default Contact;
