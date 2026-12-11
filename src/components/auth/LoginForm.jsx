import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { loginSchema } from "../../schemas/authSchemas";
import FormField from "../ui/FormField";

function LoginForm({ onSuccess }) {
  // L1 => Data
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(loginSchema) });

  // L3 => Logic
  // Static login: no backend yet
  const handleLogin = async (data) => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    onSuccess(data);
  };

  // L4 => View
  return (
    <form noValidate onSubmit={handleSubmit(handleLogin)} className="flex flex-col gap-4">
      <FormField
        id="email"
        label="Email"
        type="email"
        autoComplete="email"
        error={errors.email}
        {...register("email")}
      />
      <FormField
        id="password"
        label="Password"
        type="password"
        autoComplete="current-password"
        error={errors.password}
        {...register("password")}
      />
      <button
        type="submit"
        disabled={isSubmitting}
        className="rounded-md bg-gray-800 py-3 text-sm font-bold text-white hover:bg-black cursor-pointer disabled:cursor-wait disabled:opacity-60"
      >
        {isSubmitting ? "Logging in..." : "Log in"}
      </button>
    </form>
  );
}

export default LoginForm;
