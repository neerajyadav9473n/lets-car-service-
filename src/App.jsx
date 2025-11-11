import { useState } from "react";

const services = [
  { id: 1, title: "Towing Service", desc: "Safe and secure towing for your vehicle.", icon: "🚚" },
  { id: 2, title: "Jump Start", desc: "Battery drained? We’ll jump start your car instantly.", icon: "⚡" },
  { id: 3, title: "Flat Tyre", desc: "Tyre punctured? On-site tyre change and repair.", icon: "🛞" },
  { id: 4, title: "Fuel Delivery", desc: "Out of fuel? We’ll deliver fuel right where you are.", icon: "⛽" },
  { id: 5, title: "Lockout Help", desc: "Locked your keys inside? We’ll get you back in safely.", icon: "🔑" },
  { id: 6, title: "Battery Replacement", desc: "Quick on-site battery testing and replacement.", icon: "🔋" },
];

const plans = [
  {
    name: "Basic",
    price: "₹299 / Month",
    features: ["Towing up to 5km", "Jump Start", "Flat Tyre Service"],
  },
  {
    name: "Standard",
    price: "₹499 / Month",
    features: ["Towing up to 15km", "Fuel Delivery", "Battery Replacement"],
  },
  {
    name: "Premium",
    price: "₹899 / Month",
    features: ["Unlimited Towing", "Priority Support", "All Standard Services"],
  },
];

export default function App() {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "Towing Service",
    location: "",
  });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log("Booking submitted:", form);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setShowForm(false);
      setForm({ name: "", phone: "", service: "Towing Service", location: "" });
    }, 2000);
  }

  return (
    <div className="font-sans text-gray-800 bg-gray-50">
      {/* NAVBAR */}
      <header className="bg-white shadow fixed w-full top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-blue-700 text-white px-3 py-2 rounded-md font-bold text-lg">CS</div>
            <div>
              <h1 className="font-semibold text-lg">Car Service</h1>
              <p className="text-xs text-gray-500">24/7 Roadside Assistance</p>
            </div>
          </div>
          <nav className="hidden md:flex gap-6 text-sm font-medium">
            <a href="#services" className="hover:text-blue-700">Services</a>
            <a href="#plans" className="hover:text-blue-700">Plans</a>
            <a href="#about" className="hover:text-blue-700">About</a>
            <a href="#contact" className="hover:text-blue-700">Contact</a>
            <button
              onClick={() => setShowForm(true)}
              className="bg-blue-700 text-white px-4 py-2 rounded-md"
            >
              Book Now
            </button>
          </nav>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-blue-700 to-blue-500 text-white pt-28 pb-16">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              Fast, Reliable <br /> Roadside Assistance
            </h2>
            <p className="mt-4 text-blue-100">
              Stuck on the road? Car Service reaches you in minutes — any time, anywhere.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                onClick={() => setShowForm(true)}
                className="bg-white text-blue-700 px-6 py-3 rounded-md font-semibold"
              >
                Get Help Now
              </button>
              <a
                href="#plans"
                className="border border-white px-6 py-3 rounded-md font-semibold"
              >
                View Plans
              </a>
            </div>
          </div>
          <div className="hidden md:block">
            <img
              src="https://cdn.pixabay.com/photo/2017/06/29/01/01/car-repair-2455829_1280.png"
              alt="Car Service"
              className="w-full rounded-lg shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="max-w-7xl mx-auto px-6 py-16">
        <h3 className="text-3xl font-bold text-center mb-8">Our Services</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <div
              key={s.id}
              className="bg-white rounded-lg shadow hover:shadow-lg p-6 transition"
            >
              <div className="text-4xl">{s.icon}</div>
              <h4 className="mt-4 font-semibold text-lg">{s.title}</h4>
              <p className="mt-2 text-sm text-gray-600">{s.desc}</p>
              <button
                onClick={() => {
                  setForm({ ...form, service: s.title });
                  setShowForm(true);
                }}
                className="mt-4 text-blue-700 text-sm font-medium"
              >
                Request {s.title}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* PLANS */}
      <section id="plans" className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-3xl font-bold text-center mb-8">Membership Plans</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`p-8 rounded-xl shadow-md border ${
                  plan.name === "Premium" ? "border-blue-700" : "border-gray-200"
                }`}
              >
                <h4 className="text-xl font-semibold mb-2">{plan.name}</h4>
                <p className="text-2xl font-bold mb-4 text-blue-700">
                  {plan.price}
                </p>
                <ul className="text-sm text-gray-600 space-y-2 mb-6">
                  {plan.features.map((f, i) => (
                    <li key={i}>• {f}</li>
                  ))}
                </ul>
                <button
                  onClick={() => setShowForm(true)}
                  className="bg-blue-700 text-white w-full py-2 rounded-md"
                >
                  Choose Plan
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10">
        <div>
          <h3 className="text-3xl font-bold mb-4">About Car Service</h3>
          <p className="text-gray-600 mb-4">
            We’re redefining roadside assistance with professional technicians,
            transparent pricing, and lightning-fast dispatch. Whether it’s a
            breakdown or emergency, Car Service ensures you’re never stranded.
          </p>
          <ul className="text-gray-700 space-y-2 text-sm">
            <li>✔ 24/7 Emergency Help</li>
            <li>✔ Trained Technicians</li>
            <li>✔ Transparent Pricing</li>
          </ul>
        </div>
        <div>
          <h4 className="text-xl font-semibold mb-3">What Our Clients Say</h4>
          <div className="space-y-3">
            <div className="p-4 bg-white rounded-md shadow-sm">
              <strong>Ravi K.</strong>
              <p className="text-sm text-gray-600 mt-1">
                “Reached me in 20 minutes. Extremely professional and quick.”
              </p>
            </div>
            <div className="p-4 bg-white rounded-md shadow-sm">
              <strong>Priya S.</strong>
              <p className="text-sm text-gray-600 mt-1">
                “Very reliable service. Technician was polite and efficient.”
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10">
          <div>
            <h3 className="text-3xl font-bold mb-4">Contact Us</h3>
            <p className="text-gray-700 mb-2">
              📞 <strong>+91 98765 43210</strong>
            </p>
            <p className="text-gray-700 mb-2">
              📧 <a href="mailto:support@carservice.in">support@carservice.in</a>
            </p>
            <p className="text-gray-700">📍 Delhi NCR, India</p>
            <iframe
              title="location"
              src="https://maps.google.com/maps?q=Delhi&t=&z=12&ie=UTF8&iwloc=&output=embed"
              className="w-full h-64 rounded-lg mt-6"
            ></iframe>
          </div>
          <div>
            <h4 className="text-xl font-semibold mb-4">Request a Callback</h4>
            <form onSubmit={handleSubmit} className="space-y-3 bg-white p-6 rounded-lg shadow">
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Full Name"
                className="w-full border p-3 rounded-md"
              />
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Phone Number"
                className="w-full border p-3 rounded-md"
              />
              <input
                name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="Location"
                className="w-full border p-3 rounded-md"
              />
              <button
                type="submit"
                className="bg-blue-700 text-white w-full py-2 rounded-md"
              >
                Send Request
              </button>
              {submitted && <p className="text-green-600 text-sm">Request Sent!</p>}
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-white py-6 text-center border-t">
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} Car Service — All Rights Reserved.
        </p>
      </footer>

      {/* MODAL */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
            <h4 className="text-lg font-semibold mb-4">Book Your Service</h4>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Full Name"
                className="w-full border p-3 rounded-md"
                required
              />
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Phone Number"
                className="w-full border p-3 rounded-md"
                required
              />
              <input
                name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="Location"
                className="w-full border p-3 rounded-md"
              />
              <select
                name="service"
                value={form.service}
                onChange={handleChange}
                className="w-full border p-3 rounded-md"
              >
                {services.map((s) => (
                  <option key={s.id}>{s.title}</option>
                ))}
              </select>
              <div className="flex gap-3">
                <button
                  type="submit"
                  className="bg-blue-700 text-white w-full py-2 rounded-md"
                >
                  Submit
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="border w-full py-2 rounded-md"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
