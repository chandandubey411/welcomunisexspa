import { useState } from "react";
import toast from 'react-hot-toast';
export default function ContactPage() {
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Please enter a name.";
    if (!form.email.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email))
      e.email = "Please enter a valid email.";
    if (form.phone && !/^[0-9+\-\s()]{7,15}$/.test(form.phone))
      e.phone = "Enter a valid phone number.";
    if (!form.message.trim() || form.message.trim().length < 10)
      e.message = "Message should be at least 10 characters.";
    return e;
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);

    formData.append("access_key", "7739cbf2-7591-4c2a-a116-fb6bddbf519b");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: json
    }).then((res) => res.json());

    if (res.success) {
      toast.success("form submitted succesfully");
    }
  };

  const onChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) {
      setErrors((prev) => ({ ...prev, [e.target.name]: undefined }));
    }
  };

  return (
    <main className="min-h-screen bg-offwhite text-charcoal">
      {/* Hero / Header */}
      <section className="bg-[#006453]">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h1 className="text-4xl font-semibold tracking-tight">Contact Welcome Unisex Spa</h1>
          <p className="mt-2 opacity-90 text-xl">
            Relaxed, responsive, and reliable. Send a message or book a visit in minutes.
          </p>
        </div>
      </section>

      {/* Contact + Info */}
      <section className="mx-auto px-4 py-10 grid gap-8 md:grid-cols-5">
        {/* Form */}
        <div className="md:col-span-3">
          <div className="rounded-lg border border-sage bg-offwhite p-6 shadow-sm">
            <h2 className="text-2xl font-semibold text-teal-900">Send a message</h2>
            <p className="mt-1 text-sm opacity-80">
              Questions about services or availability? Share a few details below.
            </p>

            <form onSubmit={onSubmit} className="mt-6 grid gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium">Name</label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={onChange}
                    className={`mt-1 w-full rounded-md border bg-offwhite px-3 py-2 outline-none transition
                      ${errors.name ? "border-blush focus:ring-2 focus:ring-blush" : "border-sage/70 focus:border-teal-900 focus:ring-2 focus:ring-sage/60"}`}
                    placeholder="Full name"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "name-error" : undefined}
                  />
                  {errors.name && (
                    <p id="name-error" className="mt-1 text-sm text-blush">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium">Email</label>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={onChange}
                    className={`mt-1 w-full rounded-md border bg-offwhite px-3 py-2 outline-none transition
                      ${errors.email ? "border-blush focus:ring-2 focus:ring-blush" : "border-sage/70 focus:border-teal-900 focus:ring-2 focus:ring-sage/60"}`}
                    placeholder="name@example.com"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "email-error" : undefined}
                  />
                  {errors.email && (
                    <p id="email-error" className="mt-1 text-sm text-blush">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium">Phone (optional)</label>
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={onChange}
                    className={`mt-1 w-full rounded-md border bg-offwhite px-3 py-2 outline-none transition
                      ${errors.phone ? "border-blush focus:ring-2 focus:ring-blush" : "border-sage/70 focus:border-teal-900 focus:ring-2 focus:ring-sage/60"}`}
                    placeholder="+91 98XXXXXXXX"
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? "phone-error" : undefined}
                  />
                  {errors.phone && (
                    <p id="phone-error" className="mt-1 text-sm text-blush">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium">Subject</label>
                  <input
                    name="subject"
                    value={form.subject}
                    onChange={onChange}
                    className="mt-1 w-full rounded-md border border-sage/70 bg-offwhite px-3 py-2 outline-none transition focus:border-teal-900 focus:ring-2 focus:ring-sage/60"
                    placeholder="Booking, Prices, Packages..."
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium">Message</label>
                <textarea
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={onChange}
                  className={`mt-1 w-full rounded-md border bg-offwhite px-3 py-2 outline-none transition
                    ${errors.message ? "border-blush focus:ring-2 focus:ring-blush" : "border-sage/70 focus:border-teal-900 focus:ring-2 focus:ring-sage/60"}`}
                  placeholder="Share preferred date/time, service, and any notes."
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "message-error" : undefined}
                />
                {errors.message && (
                  <p id="message-error" className="mt-1 text-sm text-blush">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="submit"
                  disabled={status.type === "loading"}
                  className={`rounded-md px-5 py-2.5 text-sm font-semibold transition
                    ${status.type === "loading"
                      ? "bg-sage/60 text-teal-900/70"
                      : "bg-sage text-teal-900 hover:bg-teal-900 hover:text-white"}`}
                >
                  {status.type === "loading" ? "Sending..." : "Send Message"}
                </button>

                {status.type === "success" && (
                  <span className="text-sm text-teal-900">{status.message}</span>
                )}
                {status.type === "error" && (
                  <span className="text-sm text-blush">{status.message}</span>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Contact Info + Map */}
        <aside className="md:col-span-2 space-y-6">
          <div className="rounded-lg border border-sage bg-offwhite p-6 shadow-sm">
            <h3 className="text-xl font-semibold text-teal-900">Visit or Call</h3>
            <ul className="mt-4 space-y-3">
              <li>
                <span className="block text-sm opacity-70">Address</span>
                <span>1st floor, Bhagwan Parshuram Chowk, Sector 13, Vasundhara, Ghaziabad, Uttar Pradesh 201012</span>
              </li>
              <li>
                <span className="block text-sm opacity-70">Phone</span>
                <a href="tel:+919266808800" className="text-teal-900 underline">+91 9266808800</a>
              </li>
              <li>
                <span className="block text-sm opacity-70">Email</span>
                <a href="gollu.gk@gmail.com" className="text-teal-900 underline">gollu.gk@gmail.com</a>
              </li>
              <li>
                <span className="block text-sm opacity-70">Hours</span>
                <span>Mon–Sun: 10:00 AM – 9:00 PM</span>
              </li>
            </ul>
          </div>

          <div className="overflow-hidden rounded-lg border border-sage shadow-sm">
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d113820.19857759669!2d77.14263042507918!3d28.634585090912914!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfbffd572c7f1%3A0x68dbc3fa48109ad!2sWelcome%20unisex%20spa%20in%20vasundhra!5e0!3m2!1sen!2sin!4v1760969002717!5m2!1sen!2sin" 
            className="h-64 w-full"
            loading="lazy" />
          </div>
        </aside>
      </section>
    </main>
  );
}
