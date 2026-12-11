import { Link, useNavigate } from "react-router";
import LoginForm from "../components/auth/LoginForm";

function LoginPage() {
  // L1 => Data
  const navigate = useNavigate();

  // L4 => View
  return (
    <div className="mx-auto flex w-full max-w-sm flex-col gap-6 px-4 py-12">
      <h1 className="text-center text-3xl font-medium text-black">Log in</h1>
      <LoginForm onSuccess={() => navigate("/")} />
      <p className="text-center text-sm text-gray-600">
        New to Luminae?{" "}
        <Link to="/signup" className="font-bold text-red-off hover:underline">
          Create an account
        </Link>
      </p>
    </div>
  );
}

export default LoginPage;
