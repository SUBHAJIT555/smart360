import React, { useState } from "react";
import CustomButton from "./ui/CustomButton";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const budgetOptions = [
  "<AED 1,000",
  "AED 1,000-AED 5,000",
  "AED 5,000-AED 10,000",
  "AED 10,000-AED 20,000",
  "AED 20,000-AED 50,000",
  ">AED 50,000",
];

export default function ContactForm() {
  const [form, setForm] = useState<{
    name: string;
    company: string;
    goal: string;
    date: Date | null;
    budget: string;
    email: string;
    details: string;
    privacy: boolean;
  }>({
    name: "",
    company: "",
    goal: "",
    date: null,
    budget: "",
    email: "",
    details: "",
    privacy: false,
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value, type } = e.target;
    let fieldValue: string | boolean = value;
    if (type === "checkbox" && e.target instanceof HTMLInputElement) {
      fieldValue = e.target.checked;
    }
    setForm((prev) => ({
      ...prev,
      [name]: fieldValue,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here
    alert("Inquiry sent! (Demo)");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8"
    >
      <p className="text-3xl sm:text-4xl md:text-5xl mb-8 sm:mb-15 text-[#03534c] font-thin tracking-tighter underline underline-offset-5 decoration-1 decoration-[#0AA79A]">
        Fill the form below:
      </p>
      <div className="space-y-4 sm:space-y-6">
        <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal tracking-tighter text-[#03534c] flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-x-4 gap-y-2">
          <span>Hi! My name is</span>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            placeholder="Enter your name*"
            className="border-b border-[#0AA79A] text-xl sm:text-2xl tracking-normal bg-transparent px-2 py-1 w-full sm:w-72 focus:outline-none focus:border-[#0AA79A] placeholder-gray-400"
          />
          <span>and I work with</span>
          <input
            type="text"
            name="company"
            value={form.company}
            onChange={handleChange}
            required
            placeholder="Company name type here*"
            className="border-b border-[#0AA79A] text-xl sm:text-2xl tracking-normal bg-transparent px-2 py-1 w-full sm:w-96 focus:outline-none focus:border-[#0AA79A] placeholder-gray-400"
          />
        </div>
        <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal tracking-tighter text-[#03534c] flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-x-4 gap-y-2">
          <span>I'm looking for a partner to help me with</span>
          <input
            type="text"
            name="goal"
            value={form.goal}
            onChange={handleChange}
            required
            placeholder="Your goal type here*"
            className="border-b border-[#0AA79A] text-xl sm:text-2xl tracking-normal bg-transparent px-2 py-1 w-full sm:w-96 focus:outline-none focus:border-[#0AA79A] placeholder-gray-400"
          />
        </div>
        <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal tracking-tighter text-[#03534c] flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-x-4 gap-y-2">
          <span>With an idea of having that completed</span>
          <DatePicker
            selected={form.date}
            onChange={(date: Date | null) =>
              setForm((prev) => ({ ...prev, date }))
            }
            className="border-b border-[#0AA79A] text-xl sm:text-2xl tracking-normal bg-transparent px-2 py-1 w-full sm:w-64 focus:outline-none focus:border-[#0AA79A] placeholder-gray-400"
            calendarClassName="bg-[#0AA79A]! text-[#03534c]! font-thin! tracking-normal! text-base! border-2! border-[#0AA79A]! rounded-lg!"
            placeholderText="Select a date"
            dateFormat="dd/MM/yyyy"
          />
        </div>
        <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal tracking-tighter text-[#03534c] flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-x-4 gap-y-2">
          <span>I am hoping to stay around a budget range of</span>
          <select
            name="budget"
            value={form.budget}
            onChange={handleChange}
            required
            className="border-b border-[#0AA79A] text-xl sm:text-2xl tracking-normal bg-transparent px-2 py-1 w-full sm:w-64 focus:outline-none focus:border-[#0AA79A] placeholder-gray-400"
          >
            <option value="" disabled>
              Select*
            </option>
            {budgetOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
        <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal tracking-tighter text-[#03534c] flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-x-4 gap-y-2">
          <span>You can reach me at</span>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            placeholder="name@example.com"
            className="border-b border-[#0AA79A] text-xl sm:text-2xl tracking-normal bg-transparent px-2 py-1 w-full sm:w-96 focus:outline-none focus:border-[#0AA79A] placeholder-gray-400"
          />
          <span>to start the conversation.</span>
        </div>
        <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal tracking-tighter text-[#03534c] flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-x-4 gap-y-2">
          <span>Optionally, i'm sharing more:</span>
          <input
            type="text"
            name="details"
            value={form.details}
            onChange={handleChange}
            placeholder="Product details type here..."
            className="border-b border-[#0AA79A] text-xl sm:text-2xl tracking-normal bg-transparent px-2 py-1 w-full focus:outline-none focus:border-[#0AA79A] placeholder-gray-400"
          />
        </div>
        <div className="flex items-center mt-6 sm:mt-8">
          <input
            type="checkbox"
            name="privacy"
            checked={form.privacy}
            onChange={handleChange}
            required
            className="w-5 h-5 sm:w-6 sm:h-6 accent-[#aef6c7] border-2 border-[#03534c]! transition"
          />
          <span className="text-base sm:text-xl text-[#03534c] ml-2">
            I agree with the{" "}
            <a
              href="/privacy-policy"
              className="underline underline-offset-2 decoration-1 decoration-[#0AA79A]"
            >
              Privacy Policy
            </a>
          </span>
        </div>
        <div className="flex justify-end mt-6 sm:mt-8">
          <CustomButton
            className="h-[50px]  w-fit bg-[#03534c]! text-[#aef6c7]! text-lg sm:text-xl"
            text="SEND YOUR INQUIRY"
          />
        </div>
      </div>
    </form>
  );
}
