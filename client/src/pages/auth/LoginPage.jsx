import React from "react";
import { useFormik } from "formik";
import { loginSchema } from "../../validations/authValidations";
import { Link } from "react-router-dom";

const LoginPage = () => {
  // Formik configuration
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
    validationSchema: loginSchema,
    onSubmit: (values) => {
      // Add your authentication logic here
      console.log("Login attempt successful:", values);
      alert("Form submitted! Check console for values.");
    },
  });

  return (
    // Changed to min-h-screen and removed mt-20 to ensure true full-screen centering
    <main className="relative mt-17 min-h-screen flex items-center justify-center px-6 py-12">
      {/* Background Ambient Glow */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at top right, rgba(229, 9, 20, 0.15), transparent 40%), radial-gradient(circle at bottom left, rgba(229, 9, 20, 0.1), transparent 40%)",
        }}
      />

      {/* Main Glass Card */}
      <div className="relative z-10 w-full max-w-[1000px] bg-[#0f0f14]/80 backdrop-blur-[24px] rounded-3xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col md:flex-row">
        {/* Left Side: Cinematic Branding (Hidden on mobile) */}
        <div className="hidden md:flex md:w-1/2 relative bg-black items-end p-12">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?auto=format&fit=crop&q=80&w=800"
              className="w-full h-full object-cover opacity-60"
              alt="Cinematic Login"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#05070a] via-[#05070a]/60 to-transparent" />
          </div>
          <div className="relative z-10">
            <div className="w-12 h-1 bg-red-600 mb-6" />
            <h2 className="text-4xl font-black mb-4 uppercase tracking-tighter leading-none">
              Welcome
              <br />
              Back to the
              <br />
              <span
                className="text-transparent"
                style={{ WebkitTextStroke: "1px white" }}
              >
                Multiverse
              </span>
            </h2>
            <p className="text-sm text-gray-400 font-light max-w-sm">
              Sign in to continue your cinematic journey and pick up exactly
              where you left off.
            </p>
          </div>
        </div>

        {/* Right Side: The Form */}
        <div className="w-full md:w-1/2 p-10 md:p-16 flex flex-col justify-center bg-[#0a0d14]">
          <h1 className="text-3xl font-black mb-2 tracking-tight">Sign In</h1>
          <p className="text-xs text-gray-500 font-bold uppercase tracking-widest mb-10">
            Access your account
          </p>

          <form onSubmit={formik.handleSubmit} className="space-y-6">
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
                className={`w-full bg-white/5 border rounded-xl py-4 px-5 text-sm outline-none transition-all duration-300 focus:bg-white/10 ${
                  formik.touched.email && formik.errors.email
                    ? "border-red-500 shadow-[0_0_0_4px_rgba(229,9,20,0.1)]"
                    : "border-white/10 focus:border-red-600 focus:shadow-[0_0_0_4px_rgba(229,9,20,0.1)] placeholder-gray-600"
                }`}
                placeholder="hello@example.com"
              />
              {/* Email Error Message */}
              {formik.touched.email && formik.errors.email ? (
                <div className="text-red-500 text-[10px] mt-2 ml-1 font-bold uppercase tracking-widest">
                  {formik.errors.email}
                </div>
              ) : null}
            </div>

            {/* Password Input */}
            <div>
              <div className="flex justify-between mb-2 pl-1 pr-1">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                  Password
                </label>
                <a
                  href="#"
                  className="text-[10px] font-bold uppercase tracking-widest text-red-600 hover:text-red-500 transition"
                >
                  Forgot?
                </a>
              </div>
              <input
                type="password"
                id="password"
                name="password"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.password}
                className={`w-full bg-white/5 border rounded-xl py-4 px-5 text-sm outline-none transition-all duration-300 focus:bg-white/10 ${
                  formik.touched.password && formik.errors.password
                    ? "border-red-500 shadow-[0_0_0_4px_rgba(229,9,20,0.1)]"
                    : "border-white/10 focus:border-red-600 focus:shadow-[0_0_0_4px_rgba(229,9,20,0.1)] placeholder-gray-600"
                }`}
                placeholder="••••••••"
              />
              {/* Password Error Message */}
              {formik.touched.password && formik.errors.password ? (
                <div className="text-red-500 text-[10px] mt-2 ml-1 font-bold uppercase tracking-widest">
                  {formik.errors.password}
                </div>
              ) : null}
            </div>

            {/* Remember Me */}
            <div className="flex items-center pl-1">
              <input
                type="checkbox"
                id="rememberMe"
                name="rememberMe"
                onChange={formik.handleChange}
                checked={formik.values.rememberMe}
                className="w-4 h-4 rounded border-gray-600 bg-white/5 text-red-600 focus:ring-red-600 focus:ring-offset-gray-900 cursor-pointer accent-red-600"
              />
              <label
                htmlFor="rememberMe"
                className="ml-3 text-xs text-gray-400 cursor-pointer"
              >
                Remember me for 30 days
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-red-600 hover:bg-red-700 text-white py-4 rounded-xl font-black text-xs uppercase tracking-[0.2em] transition-all transform hover:-translate-y-0.5 shadow-lg shadow-red-600/30 mt-2"
            >
              Enter Rangmanch
            </button>
          </form>

          {/* Social Login Separator */}
          <div className="mt-8 flex items-center justify-between">
            <span className="w-1/5 border-b border-white/10" />
            <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">
              Or continue with
            </span>
            <span className="w-1/5 border-b border-white/10" />
          </div>

          {/* Social Buttons */}
          <div className="mt-6 flex gap-4">
            <button
              type="button"
              className="w-full py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl flex justify-center items-center transition"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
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
            </button>
            <button
              type="button"
              className="w-full py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl flex justify-center items-center transition"
            >
              <svg
                className="w-5 h-5 text-white"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.19 2.31-.88 3.5-.8 1.56.12 2.89.66 3.82 1.83-3.69 1.94-3.02 7 1 8.57-.86 1.05-1.74 2.03-2.6 2.57zm-1.85-15.1c.33-2.31-1.68-4.18-3.8-3.95-.36 2.28 1.8 4.24 3.8 3.95z" />
              </svg>
            </button>
          </div>

          <p className="text-center text-sm text-gray-500 mt-8">
            Don't have an account?{" "}
            <Link
              to="/auth/signup"
              className="text-white font-bold hover:text-red-500 transition"
            >
              Sign up now
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
};

export default LoginPage;
