import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    query: '',
    message: ''
  });

  const BOT_TOKEN = "8629844800:AAF3bjAUKBPj4OIsucQtGcV_xWrPHoDwjz8"; // 👉 TOKEN
  const CHAT_ID = "8319693207"; // 👉 CHAT ID

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const text = `
📩 Yangi xabar!
👤 Ism: ${formData.name}
📧 Email: ${formData.email}
📌 Mavzu: ${formData.query}
💬 Xabar: ${formData.message}
    `;

    const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;

    await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text: text
      })
    });

    alert("Xabar yuborildi ✅");
  };

  return (
    <section className="contact">
      <div className="container contact__container">

        <form className="contact__form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            className="contact__input"
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            className="contact__input"
            onChange={handleChange}
          />

          <select
            name="query"
            className="contact__input contact__select"
            onChange={handleChange}
          >
            <option value="">Query Related</option>
            <option value="Technical">Technical</option>
            <option value="Sales">Sales</option>
          </select>

          <textarea
            name="message"
            placeholder="Message"
            className="contact__textarea"
            onChange={handleChange}
          ></textarea>

          <button type="submit" className="contact__btn">
            Send Message
          </button>
        </form>

      </div>
    </section>
  );
};

export default Contact;