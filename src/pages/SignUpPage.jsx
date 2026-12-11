import { useState } from "react";
import { Link } from "react-router";
import CheckEmailModal from "../components/auth/CheckEmailModal";
import SignUpForm from "../components/auth/SignUpForm";

function SignUpPage() {
  // L1 => Data
  const [email, setEmail] = useState("");

  // L4 => View
  return (
    <div className="mx-auto flex w-full max-w-sm flex-col gap-6 px-4 py-12">
      <h1 className="text-center text-3xl font-medium text-black">Create account</h1>
      <SignUpForm onSuccess={(data) => setEmail(data.email)} />
      <p className="text-center text-sm text-gray-600">
        Already have an account?{" "}
        <Link to="/login" className="font-bold text-red-off hover:underline">
          Log in
        </Link>
      </p>
      {email && <CheckEmailModal email={email} onClose={() => setEmail("")} />}
    </div>
  );
}

export default SignUpPage;
