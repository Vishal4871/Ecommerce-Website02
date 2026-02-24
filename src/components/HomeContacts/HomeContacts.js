import React, { useState } from "react";
import "./Homecontact.scss";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";
import { usercontact } from "../../redux/slice/userAuthSlice/userAuthSlice";

const HomeContacts = () => {

  const dispatch = useDispatch();

  const [inputvalue, setInputvalue] = useState({
    name: "",
    email: "",
    message: "",
  });

  // Handle Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setInputvalue((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Email Regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Handle Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    const { name, email, message } = inputvalue;

    if (name.trim() === "") {
      toast.error("Name is required");
      return;
    }

    if (email.trim() === "") {
      toast.error("Email is required");
      return;
    }

    if (!emailRegex.test(email)) {
      toast.error("Enter valid email");
      return;
    }

    if (message.trim() === "") {
      toast.error("Message is required");
      return;
    }

    try {
      const res = await dispatch(usercontact(inputvalue));

      if (res?.payload) {
        toast.success("Message sent successfully!");

        // Reset Form
        setInputvalue({
          name: "",
          email: "",
          message: "",
        });
      }
    } catch (error) {
      console.log("Error:", error);
      toast.error("Something went wrong");
    }
  };

  return (
    <section id="contact">
      <div className="contact containers">

        {/* Google Map */}
        <div className="map">
          <iframe
            src="https://www.google.com/maps/place/Sasaram,+Bihar/@24.9528972,83.9883587,14z/data=!3m1!4b1!4m6!3m5!1s0x398db0cc8035805f:0x186db1ffca1ea333!8m2!3d24.9538803!4d84.0142866!16zL20vMDVsMjds?entry=ttu&g_ep=EgoyMDI2MDIxOC4wIKXMDSoASAFQAw%3D%3D"
            width="100%"
            height="450"
            style={{ border: "0" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Sasaram Map"
          ></iframe>
        </div>

        {/* Contact Form */}
        <form onSubmit={handleSubmit}>
          <div className="form">
            
            <div className="form-txt">
              <h4>INFORMATION</h4>
              <h1>Contact Us</h1>
              <span>
                As you might expect of a company that began as a high-end interiors contractor,
                we pay strict attention.
              </span>

              <h3>USA</h3>
              <p>
                195 E Parker Square Dr, Parker, CO 801 <br />
                +43 982-314-0958
              </p>

              <h3>India</h3>
              <p>
                Sasaram, Rohtas, Bihar <br />
                821115
              </p>
            </div>

            <div className="form-details">
              <input
                type="text"
                name="name"
                value={inputvalue.name}
                onChange={handleChange}
                placeholder="Name"
                className="textinp"
              />

              <input
                type="email"
                name="email"
                value={inputvalue.email}
                onChange={handleChange}
                placeholder="Email"
                className="emailinp"
              />

              <textarea
                name="message"
                value={inputvalue.message}
                onChange={handleChange}
                cols="52"
                rows="7"
                placeholder="Message"
                className="textareainp"
              ></textarea>

              <button type="submit">SEND MESSAGE</button>
            </div>

          </div>
        </form>
      </div>
    </section>
  );
};

export default HomeContacts;