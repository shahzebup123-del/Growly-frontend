import React, { useState } from "react";

export default function LeadCapturedForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    businessType: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((s) => ({ ...s, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    try {
      const res = await fetch("http://localhost:5000/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus("✅ " + (data.message || "Submitted"));
        setFormData({ name: "", email: "", phone: "", businessType: "", message: "" });
      } else {
        setStatus("❌ " + (data.message || "Server error"));
      }
    } catch (err) {
      setStatus("❌ Network error: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-blue-50 to-blue-100">
      <form onSubmit={handleSubmit} className="w-full max-w-lg bg-white rounded-2xl shadow-lg p-8 space-y-5">
        <h2 className="text-2xl font-bold text-center text-blue-600">Get in Touch</h2>

        {status && (
          <div className={`text-center font-medium ${status.startsWith("✅") ? "text-green-600" : "text-red-600"}`}>
            {status}
          </div>
        )}

        <div>
          <label className="block text-sm font-medium mb-1">Name</label>
          <input 
            name="name" 
            value={formData.name} 
            onChange={handleChange} 
            required
            placeholder="Enter your full name"
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400" 
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input 
            name="email" 
            type="email" 
            value={formData.email} 
            onChange={handleChange} 
            required
            placeholder="Enter your email address"
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400" 
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Phone</label>
          <input 
            name="phone" 
            type="tel" 
            value={formData.phone} 
            onChange={handleChange} 
            required
            placeholder="Enter your phone number"
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400" 
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Business Type</label>
          <select 
            name="businessType" 
            value={formData.businessType} 
            onChange={handleChange} 
            required
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option value="">Select business type</option>
            <option value="Retail">Retail</option>
            <option value="Services">Services</option>
            <option value="Manufacturing">Manufacturing</option>
            <option value="Technology">Technology</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Message</label>
          <textarea 
            name="message" 
            value={formData.message} 
            onChange={handleChange} 
            rows={4}
            placeholder="Write your message here..."
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400" 
          />
        </div>

        <button 
          disabled={loading} 
          type="submit"
          className="w-full py-3 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 disabled:bg-gray-400"
        >
          {loading ? "Submitting..." : "Submit"}
        </button>
      </form>
    </div>
  );
}
