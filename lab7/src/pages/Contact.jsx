import { useState } from "react";

function Contact() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {

    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      setError("All fields are required");
      return;
    }

    setError("");
    alert("Form submitted!");
  };

  return (

    <form onSubmit={handleSubmit}>

      <h2>Contact Form</h2>

      {error && <p>{error}</p>}

      <input
        name="name"
        placeholder="Name"
        onChange={handleChange}
      />

      <br/>

      <input
        name="email"
        placeholder="Email"
        onChange={handleChange}
      />

      <br/>

      <textarea
        name="message"
        placeholder="Message"
        onChange={handleChange}
      />

      <br/>

      <button type="submit">Send</button>

    </form>
  );
}

export default Contact;