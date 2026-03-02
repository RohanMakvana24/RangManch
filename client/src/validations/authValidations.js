import * as Yup from "yup";

// ==========================================
// 1. LARAVEL 'UNCOMPROMISED' HELPER FUNCTION
// ==========================================
// This securely hashes the password via SHA-1 and checks the HaveIBeenPwned API
// just like Laravel does backend-side, without ever sending the plain text password.
const isUncompromised = async (password) => {
  if (!password) return true; // Let the 'required' rule handle empty states

  try {
    // Hash password using browser's native Web Crypto API (SHA-1)
    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    const hashBuffer = await crypto.subtle.digest("SHA-1", data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("")
      .toUpperCase();

    // The API requires only the first 5 characters of the hash for anonymity
    const prefix = hashHex.slice(0, 5);
    const suffix = hashHex.slice(5);

    const response = await fetch(
      `https://api.pwnedpasswords.com/range/${prefix}`,
    );
    const text = await response.text();

    // If the response contains our suffix, the password is compromised
    return !text.includes(suffix);
  } catch (error) {
    console.error("HIBP API check failed, failing open.", error);
    return true; // If the API is down, allow them to pass rather than blocking registration
  }
};

// ==========================================
// 2. THE VALIDATION SCHEMA
// ==========================================
export const signUpSchema = Yup.object({
  name: Yup.string().required("Full name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),

  // This matches: Password::min(8)->mixedCase()->letters()->numbers()->uncompromised()
  password: Yup.string()
    .required("Password is required")
    .min(8, "Password must be at least 8 characters") // min(8)
    .matches(/(?=.*[A-Z])/, "Must contain at least one uppercase letter") // mixedCase() part 1
    .matches(/(?=.*[a-z])/, "Must contain at least one lowercase letter") // mixedCase() part 2 & letters()
    .matches(/(?=.*[0-9])/, "Must contain at least one number") // numbers()
    .test(
      "is-uncompromised",
      "This password has appeared in a data leak. Please choose a different one.",
      async (value) => await isUncompromised(value), // uncompromised()
    ),

  terms: Yup.boolean()
    .oneOf([true], "You must accept the terms")
    .required("You must accept the terms"),
});

// ==========================================
// LOGIN SCHEMA
// ==========================================
export const loginSchema = Yup.object({
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),

  // Note: For login, it's best practice to keep validation simple.
  // You don't want to give hackers clues about your password rules if they are guessing.
  password: Yup.string().required("Password is required"),

  rememberMe: Yup.boolean(),
});
