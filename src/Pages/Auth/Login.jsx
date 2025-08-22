import React, { useState, useEffect } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import { axiosInstance } from "../../utils/axios";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [details, setDetails] = useState({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDetails((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" })); // clear field-specific errors while typing
  };

  useEffect(() => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
  }, []);

  const validate = () => {
    const newErrors = {};

    if (!details.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(details.email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!details.password) {
      newErrors.password = "Password is required";
    } else if (details.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      setErrors({});
      setIsSubmitting(true);

      console.log("Submitting login with details:", details);
      const response = await axiosInstance.post("/auth/login/", details);
      localStorage.setItem("access_token", response.data.access_token);
      localStorage.setItem("refresh_token", response.data.refresh_token);
      console.log("Login successful:", response.data);
      navigate("/dashboard");
    } catch (err) {
      setIsSubmitting(false);
      const res = err.response;
      setErrors({ general: res?.data?.non_field_errors || "Login failed" });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#F5E8FF] to-[#C084FC] px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md"
      >
        <h2 className="text-center text-xl font-bold text-gray-800 mb-1">
          Milkha Admin Portal
        </h2>
        <p className="text-center text-sm text-gray-500 mb-6">
          Enter your credentials to access the admin portal
        </p>

        {/* Email Field */}
        <div className="mb-4">
          <label className="block text-sm text-gray-700 mb-1">
            Email Address
          </label>
          <input
            type="email"
            name="email"
            placeholder="naijasharpguy@email.com"
            value={details.email}
            onChange={handleChange}
            className={`w-full px-3 py-2 border rounded text-sm focus:outline-none focus:ring-2 ${
              errors.email
                ? "border-red-500 focus:ring-red-400"
                : "border-gray-300 focus:ring-purple-400"
            }`}
          />
          {errors.email && (
            <p className="text-red-500 text-xs mt-1">{errors.email}</p>
          )}
        </div>

        {/* Password Field */}
        <div className="mb-2">
          <label className="block text-sm text-gray-700 mb-1">Password</label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={details.password}
              onChange={handleChange}
              placeholder="********"
              className={`w-full px-3 py-2 pr-10 border rounded text-sm focus:outline-none focus:ring-2 ${
                errors.password
                  ? "border-red-500 focus:ring-red-400"
                  : "border-gray-300 focus:ring-purple-400"
              }`}
            />
            <div
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 cursor-pointer"
            >
              {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
            </div>
          </div>
          {errors.password && (
            <p className="text-red-500 text-xs mt-1">{errors.password}</p>
          )}
        </div>

        {/* Remember Me + Forgot Link */}
        <div className="flex items-center justify-between text-sm mb-4">
          <label className="flex items-center space-x-2">
            <input type="checkbox" className="form-checkbox h-4 w-4 text-purple-600" />
            <span className="text-gray-700">Remember me for 30 days</span>
          </label>
          <Link to="/forgot-password" className="text-purple-600 hover:underline font-medium">
            Forgot Password?
          </Link>
        </div>

        {/* Login Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-2 rounded bg-gradient-to-r from-purple-600 to-indigo-500 text-white font-semibold hover:opacity-90 transition disabled:opacity-60"
        >
          {isSubmitting ? "Loading..." : "Login"}
        </button>

        {/* General Errors */}
        {errors.general && (
          <div className="mt-4 text-red-500 text-sm text-center">
            {errors.general}
          </div>
        )}
      </form>
    </div>
  );
}
