import React from "react";
import { useFormik } from "formik";
import { signUpSchema } from "../../validations/authValidations";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { SignupAsyncThunk } from "../../features/auth/authSlice";
import { toast } from "react-toastify";

const SignupPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  // Formik configuration for Sign Up
  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      terms: false,
    },
    validationSchema: signUpSchema,
    onSubmit: async (values) => {
      const result = await dispatch(SignupAsyncThunk(values));
      console.log(result);
      if (SignupAsyncThunk.fulfilled.match(result)) {
        toast.success(result.payload.message);
        navigate("/");
      } else {
        toast.error(result.payload.message || "Somenthing went wrong");
      }
    },
  });
  return (
    <main className="relative min-h-screen flex items-center mt-20 justify-center px-6 py-12">
      {/* Background Ambient Glow */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at top left, rgba(229, 9, 20, 0.15), transparent 40%), radial-gradient(circle at bottom right, rgba(229, 9, 20, 0.1), transparent 40%)",
        }}
      />

      {/* Main Glass Card */}
      <div className="relative z-10 w-full max-w-[1000px] bg-[#0f0f14]/80 backdrop-blur-[24px] rounded-3xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col md:flex-row">
        {/* Left Side: Cinematic Branding (Hidden on mobile) */}
        <div className="hidden md:flex md:w-1/2 relative bg-black items-end p-12">
          <div className="absolute inset-0">
            {/* Changed image to differentiate from login */}
            <img
              src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=800"
              className="w-full h-full object-cover opacity-60"
              alt="Cinematic Sign Up"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#05070a] via-[#05070a]/60 to-transparent" />
          </div>
          <div className="relative z-10">
            <div className="w-12 h-1 bg-red-600 mb-6" />
            <h2 className="text-4xl font-black mb-4 uppercase tracking-tighter leading-none">
              Start Your
              <br />
              Cinematic
              <br />
              <span
                className="text-transparent"
                style={{ WebkitTextStroke: "1px white" }}
              >
                Journey
              </span>
            </h2>
            <p className="text-sm text-gray-400 font-light max-w-sm">
              Create an account to unlock 4K streaming, exclusive originals, and
              personalized recommendations.
            </p>
          </div>
        </div>

        {/* Right Side: The Form */}
        <div className="w-full md:w-1/2 p-10 md:p-14 flex flex-col justify-center bg-[#0a0d14]">
          <h1 className="text-3xl font-black mb-2 tracking-tight">
            Create Account
          </h1>
          <p className="text-xs text-gray-500 font-bold uppercase tracking-widest mb-8">
            Join the premium experience
          </p>

          <form onSubmit={formik.handleSubmit} className="space-y-4">
            {/* Full Name Input */}
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2 pl-1">
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.name}
                className={`w-full bg-white/5 border rounded-xl py-3.5 px-5 text-sm outline-none transition-all duration-300 focus:bg-white/10 ${
                  formik.touched.name && formik.errors.name
                    ? "border-red-500 shadow-[0_0_0_4px_rgba(229,9,20,0.1)]"
                    : "border-white/10 focus:border-red-600 focus:shadow-[0_0_0_4px_rgba(229,9,20,0.1)] placeholder-gray-600"
                }`}
                placeholder="John Doe"
              />
              {formik.touched.name && formik.errors.name ? (
                <div className="text-red-500 text-[10px] mt-1.5 ml-1 font-bold uppercase tracking-widest">
                  {formik.errors.name}
                </div>
              ) : null}
            </div>

            {/* Email Input */}
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2 pl-1">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.email}
                className={`w-full bg-white/5 border rounded-xl py-3.5 px-5 text-sm outline-none transition-all duration-300 focus:bg-white/10 ${
                  formik.touched.email && formik.errors.email
                    ? "border-red-500 shadow-[0_0_0_4px_rgba(229,9,20,0.1)]"
                    : "border-white/10 focus:border-red-600 focus:shadow-[0_0_0_4px_rgba(229,9,20,0.1)] placeholder-gray-600"
                }`}
                placeholder="hello@example.com"
              />
              {formik.touched.email && formik.errors.email ? (
                <div className="text-red-500 text-[10px] mt-1.5 ml-1 font-bold uppercase tracking-widest">
                  {formik.errors.email}
                </div>
              ) : null}
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2 pl-1">
                Password
              </label>
              <input
                type="password"
                id="password"
                name="password"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.password}
                className={`w-full bg-white/5 border rounded-xl py-3.5 px-5 text-sm outline-none transition-all duration-300 focus:bg-white/10 ${
                  formik.touched.password && formik.errors.password
                    ? "border-red-500 shadow-[0_0_0_4px_rgba(229,9,20,0.1)]"
                    : "border-white/10 focus:border-red-600 focus:shadow-[0_0_0_4px_rgba(229,9,20,0.1)] placeholder-gray-600"
                }`}
                placeholder="••••••••"
              />
              {formik.touched.password && formik.errors.password ? (
                <div className="text-red-500 text-[10px] mt-1.5 ml-1 font-bold uppercase tracking-widest">
                  {formik.errors.password}
                </div>
              ) : null}
            </div>

            {/* Terms and Conditions */}
            <div>
              <div className="flex items-start pl-1 mt-2">
                <input
                  type="checkbox"
                  id="terms"
                  name="terms"
                  onChange={formik.handleChange}
                  checked={formik.values.terms}
                  className="w-4 h-4 mt-0.5 rounded border-gray-600 bg-white/5 text-red-600 focus:ring-red-600 focus:ring-offset-gray-900 cursor-pointer accent-red-600"
                />
                <label
                  htmlFor="terms"
                  className="ml-3 text-xs text-gray-400 cursor-pointer leading-relaxed"
                >
                  I agree to the{" "}
                  <a
                    href="#"
                    className="text-white hover:text-red-500 transition"
                  >
                    Terms of Service
                  </a>{" "}
                  and{" "}
                  <a
                    href="#"
                    className="text-white hover:text-red-500 transition"
                  >
                    Privacy Policy
                  </a>
                </label>
              </div>
              {formik.touched.terms && formik.errors.terms ? (
                <div className="text-red-500 text-[10px] mt-1.5 ml-8 font-bold uppercase tracking-widest">
                  {formik.errors.terms}
                </div>
              ) : null}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-red-600 hover:bg-red-700 text-white py-4 rounded-xl font-black text-xs uppercase tracking-[0.2em] transition-all transform hover:-translate-y-0.5 shadow-lg shadow-red-600/30 mt-4"
            >
              Join Rangmanch
            </button>
          </form>

          {/* Social Sign Up */}
          <div className="mt-6 flex gap-4">
            <button
              type="button"
              className="w-full py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl flex justify-center items-center transition text-xs font-bold text-gray-300 gap-2"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="currentColor"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="currentColor"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="currentColor"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Google
            </button>
            <button
              type="button"
              className="w-full py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl flex justify-center items-center transition text-xs font-bold text-gray-300 gap-2"
            >
              <svg
                className="w-5 h-5 text-white"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.19 2.31-.88 3.5-.8 1.56.12 2.89.66 3.82 1.83-3.69 1.94-3.02 7 1 8.57-.86 1.05-1.74 2.03-2.6 2.57zm-1.85-15.1c.33-2.31-1.68-4.18-3.8-3.95-.36 2.28 1.8 4.24 3.8 3.95z" />
              </svg>
              Apple
            </button>
          </div>

          <p className="text-center text-sm text-gray-500 mt-6">
            Already have an account?{" "}
            <Link
              to="/auth/login"
              className="text-white font-bold hover:text-red-500 transition"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
};

export default SignupPage;
