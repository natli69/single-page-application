import { useState } from 'react';

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setStatus('Message sent! I will reach out shortly.');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="contact container-card">
      <div className="section-title">Contact</div>
      <div className="contact-grid">
        <div>
          <h2>Let&apos;s bring your next idea to life.</h2>
          <p className="text-muted">
            Send a short message and I&apos;ll respond with a plan for your portfolio platform or design system.
          </p>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            Name
            <input name="name" value={form.name} onChange={handleChange} required />
          </label>
          <label>
            Email
            <input type="email" name="email" value={form.email} onChange={handleChange} required />
          </label>
          <label>
            Message
            <textarea name="message" rows="5" value={form.message} onChange={handleChange} required />
          </label>
          <button type="submit" className="primary-button">
            Send message
          </button>
          {status && <p className="status-message">{status}</p>}
        </form>
      </div>
    </section>
  );
}

export default Contact;
