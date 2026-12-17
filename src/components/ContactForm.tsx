import { useRef, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import CustomButton from "./ui/CustomButton";
import Turnstile, { type TurnstileHandle } from "./Turnstile";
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

type Budget = (typeof budgetOptions)[number];

type FormData = {
  name: string;
  company: string;
  goal: string;
  date: Date | null;
  budget: Budget;
  email: string;
  details: string;
  privacy: boolean;
  website: string;
};

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({
    defaultValues: {
      name: "",
      company: "",
      goal: "",
      date: null,
      budget: "",
      email: "",
      details: "",
      privacy: false,
      website: "",
    },
  });

  const [submitStatus, setSubmitStatus] = useState<null | "success" | "error">(
    null
  );
  const [message, setMessage] = useState<string>("");
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const turnstileRef = useRef<TurnstileHandle>(null);

  const onSubmit = async (data: FormData) => {
    console.log(data);
    setSubmitStatus(null);

    if (data.website) {
      // Honeypot filled, treat as success silently
      reset();
      turnstileRef.current?.reset();
      return;
    }

    if (!captchaToken) return;

    try {
      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("company", data.company);
      formData.append("goal", data.goal);
      formData.append("date", data.date?.toISOString() || "");
      formData.append("budget", data.budget);
      formData.append("email", data.email);
      formData.append("details", data.details);
      formData.append("formType", "contact");
      // Token only. send-enquiry.php does not call Siteverify.
      formData.append("cf-turnstile-response", captchaToken);

      const response = await fetch(`send-enquiry.php`, {
        method: "POST",
        body: formData,
      });

      const responseData = await response.json();

      if (responseData.status === "error") {
        throw new Error(responseData.message);
      }

      setMessage(responseData.message);

      setSubmitStatus("success");
      reset();
      turnstileRef.current?.reset();
      // Hide message after 1 second and show form again
      setTimeout(() => setSubmitStatus(null), 3000);
    } catch (error) {
      console.error(error);
      setSubmitStatus("error");
      if (error instanceof Error) {
        setMessage(error.message);
      }
      setTimeout(() => setSubmitStatus(null), 3000);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8"
      noValidate
    >
      <p className="text-3xl sm:text-4xl md:text-5xl mb-8 sm:mb-15 text-[#03534c] font-thin tracking-tighter underline underline-offset-5 decoration-1 decoration-[#0AA79A]">
        Fill the form below:
      </p>

      {/* Fixed height container to prevent layout shift */}
      <div style={{ minHeight: "650px" }} className="relative">
        {/* Success message */}
        {submitStatus === "success" && (
          <div className="text-center py-16 absolute inset-0 flex flex-col items-center justify-center">
            <div className="text-7xl mb-6">😊</div>
            <p className="text-2xl text-green-700 font-semibold">{message}</p>
          </div>
        )}

        {/* Error message */}
        {submitStatus === "error" && (
          <div className="text-center py-16 absolute inset-0 flex flex-col items-center justify-center">
            <div className="text-7xl mb-6">😞</div>
            <p className="text-2xl text-red-600 font-semibold mb-4">
              Sorry, something went wrong.
            </p>
            <p className="text-lg">{message}</p>
          </div>
        )}

        {/* Form inputs (shown only when no submit status) */}
        {submitStatus === null && (
          <div className="space-y-4 sm:space-y-6">
            {/* Name and company */}
            <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal tracking-tighter text-[#03534c] flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-x-4 gap-y-2">
              <span>Hi! My name is</span>
              <input
                type="text"
                {...register("name", { required: "Name is required" })}
                placeholder="Enter your name*"
                className={`border-b text-xl sm:text-2xl tracking-normal bg-transparent px-2 py-1 w-full sm:w-72 focus:outline-none placeholder-gray-400 ${
                  errors.name ? "border-red-500" : "border-[#0AA79A]"
                }`}
              />
              <span>and I work with</span>
              <input
                type="text"
                {...register("company", { required: "Company is required" })}
                placeholder="Company name type here*"
                className={`border-b text-xl sm:text-2xl tracking-normal bg-transparent px-2 py-1 w-full sm:w-96 focus:outline-none placeholder-gray-400 ${
                  errors.company ? "border-red-500" : "border-[#0AA79A]"
                }`}
              />
            </div>

            {/* Goal */}
            <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal tracking-tighter text-[#03534c] flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-x-4 gap-y-2">
              <span>I'm looking for a partner to help me with</span>
              <input
                type="text"
                {...register("goal", { required: "Goal is required" })}
                placeholder="Your goal type here*"
                className={`border-b text-xl sm:text-2xl tracking-normal bg-transparent px-2 py-1 w-full sm:w-96 focus:outline-none placeholder-gray-400 ${
                  errors.goal ? "border-red-500" : "border-[#0AA79A]"
                }`}
              />
            </div>

            {/* Date */}
            <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal tracking-tighter text-[#03534c] flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-x-4 gap-y-2">
              <span>With an idea of having that completed</span>
              <Controller
                control={control}
                name="date"
                rules={{ required: "Date is required" }}
                render={({ field }) => (
                  <DatePicker
                    placeholderText="Select a date"
                    dateFormat="dd/MM/yyyy"
                    selected={field.value}
                    onChange={field.onChange}
                    className={`border-b text-xl sm:text-2xl tracking-normal bg-transparent px-2 py-1 w-full sm:w-64 focus:outline-none placeholder-gray-400 ${
                      errors.date ? "border-red-500" : "border-[#0AA79A]"
                    }`}
                    calendarClassName="bg-[#0AA79A]! text-[#03534c]! font-thin! tracking-normal! text-base! border-2! border-[#0AA79A]! rounded-lg!"
                  />
                )}
              />
            </div>

            {/* Honeypot */}
            <div className="hidden">
              <input type="text" {...register("website")} />
            </div>

            {/* Budget */}
            <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal tracking-tighter text-[#03534c] flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-x-4 gap-y-2">
              <span>I am hoping to stay around a budget range of</span>
              <select
                {...register("budget", { required: "Budget is required" })}
                className={`border-b text-xl sm:text-2xl tracking-normal bg-transparent px-2 py-1 w-full sm:w-64 focus:outline-none placeholder-gray-400 ${
                  errors.budget ? "border-red-500" : "border-[#0AA79A]"
                }`}
                defaultValue=""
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

            {/* Email */}
            <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal tracking-tighter text-[#03534c] flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-x-4 gap-y-2">
              <span>You can reach me at</span>
              <input
                type="email"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: "Invalid email address",
                  },
                })}
                placeholder="name@example.com"
                className={`border-b text-xl sm:text-2xl tracking-normal bg-transparent px-2 py-1 w-full sm:w-96 focus:outline-none placeholder-gray-400 ${
                  errors.email ? "border-red-500" : "border-[#0AA79A]"
                }`}
              />
              <span>to start the conversation.</span>
            </div>

            {/* Details */}
            <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal tracking-tighter text-[#03534c] flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-x-4 gap-y-2">
              <span>Optionally, i'm sharing more:</span>
              <input
                type="text"
                {...register("details")}
                placeholder="Product details type here..."
                className="border-b border-[#0AA79A] text-xl sm:text-2xl tracking-normal bg-transparent px-2 py-1 w-full focus:outline-none placeholder-gray-400"
              />
            </div>

            {/* Privacy */}
            <div className="flex items-center mt-6 sm:mt-8">
              <input
                type="checkbox"
                {...register("privacy", { required: true })}
                className={`w-5 h-5 sm:w-6 sm:h-6 border-2 transition ${
                  errors.privacy
                    ? "border-red-500 accent-red-500"
                    : "border-[#03534c] accent-[#03534c]"
                }`}
              />

              <span
                className={`text-base sm:text-xl ml-2 ${
                  errors.privacy ? "text-red-600" : "text-[#03534c]"
                }`}
              >
                I agree with the{" "}
                <a
                  href="#"
                  className="underline underline-offset-2 decoration-1 decoration-[#0AA79A]"
                >
                  Privacy Policy
                </a>
              </span>
            </div>

            <Turnstile
              ref={turnstileRef}
              theme="light"
              size="flexible"
              className="mt-6"
              onChange={setCaptchaToken}
            />

            {/* Submit */}
            <div className="flex justify-end mt-6 sm:mt-8">
              <CustomButton
                type="submit"
                disabled={isSubmitting || !captchaToken}
                className="h-[50px] w-fit bg-[#03534c]! text-[#aef6c7]! text-lg sm:text-xl"
                text={isSubmitting ? "Sending..." : "SEND YOUR INQUIRY"}
              />
            </div>
          </div>
        )}
      </div>
    </form>
  );
}
