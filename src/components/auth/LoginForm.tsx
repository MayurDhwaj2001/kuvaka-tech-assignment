"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

// 1. Zod Schema for validation (can be in a separate schemas.ts file)
const phoneLoginSchema = z.object({
  countryCode: z.string().min(1, "Please select a country"),
  phoneNumber: z
    .string()
    .min(10, "Phone number must be 10 digits")
    .max(10, "Phone number must be 10 digits")
    .regex(/^[0-9]+$/, "Phone number must only contain digits"),
});

// 2. TypeScript types for our data
type PhoneLoginData = z.infer<typeof phoneLoginSchema>;

type Country = {
  name: string;
  code: string;
};

interface CountryAPIResponse {
  name: {
    common: string;
  };
  idd: {
    root?: string;
    suffixes?: string[];
  };
}

export default function LoginForm() {
  const router = useRouter();
  const [countries, setCountries] = useState<Country[]>([]);
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // 3. Fetch country data when the component mounts
  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await fetch(
          "https://restcountries.com/v3.1/all?fields=name,idd"
        );
        const data: CountryAPIResponse[] = await response.json();

        const formatted = data
          .filter((c: CountryAPIResponse) => c.idd?.root)
          .map((c: CountryAPIResponse) => ({
            name: c.name.common,
            code: `${c.idd.root}${c.idd.suffixes?.[0] || ""}`,
          }))
          .sort((a: Country, b: Country) => a.name.localeCompare(b.name));

        setCountries(formatted);
      } catch (error) {
        toast.error("Failed to fetch country codes.");
      }
    };
    fetchCountries();
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PhoneLoginData>({
    resolver: zodResolver(phoneLoginSchema),
  });

  // 4. Handle form submission to simulate sending the OTP
  const handleSendOtp = (data: PhoneLoginData) => {
    setIsSubmitting(true);
    toast.loading("Sending OTP...");

    setTimeout(() => {
      toast.dismiss();
      toast.success(`OTP sent to ${data.countryCode} ${data.phoneNumber}`);
      setIsSubmitting(false);
      setIsOtpSent(true);
    }, 1500);
  };

  // 5. Handle OTP verification and redirect the user
  const handleVerifyOtp = () => {
    toast.success("Login successful! Redirecting...");
    router.push("/dashboard");
  };

  // Render the OTP input view if the OTP has been sent
  if (isOtpSent) {
    return (
      <div className="w-full max-w-sm space-y-4">
        <h2 className="text-xl font-semibold">Verify OTP</h2>
        <input
          type="tel"
          maxLength={6}
          placeholder="123456"
          className="w-full p-2 border rounded-md bg-gray-100 dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={handleVerifyOtp}
          className="w-full p-2 bg-green-500 text-white rounded-md hover:bg-green-600"
        >
          Verify & Login
        </button>
      </div>
    );
  }

  // Render the initial phone number form
  return (
    <form
      onSubmit={handleSubmit(handleSendOtp)}
      className="w-full max-w-sm space-y-4"
    >
      <div>
        <select
          {...register("countryCode")}
          className="w-full p-2 border rounded-md bg-gray-100 dark:bg-gray-800"
        >
          <option value="">Select Country</option>
          {countries.map((c) => (
            <option key={c.name} value={c.code}>
              {c.name} ({c.code})
            </option>
          ))}
        </select>
        {errors.countryCode && (
          <p className="text-red-500 text-sm mt-1">
            {errors.countryCode.message}
          </p>
        )}
      </div>

      <div>
        <input
          type="tel"
          {...register("phoneNumber")}
          placeholder="Phone number"
          className="w-full p-2 border rounded-md bg-gray-100 dark:bg-gray-800"
        />
        {errors.phoneNumber && (
          <p className="text-red-500 text-sm mt-1">
            {errors.phoneNumber.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full p-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400"
      >
        {isSubmitting ? "Sending..." : "Send OTP"}
      </button>
    </form>
  );
}
