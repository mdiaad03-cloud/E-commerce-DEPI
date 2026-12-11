import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { signUpSchema } from "../../schemas/authSchemas";
import FormField from "../ui/FormField";

function SignUpForm({ onSuccess }) {
  // L1 => Data
  const fields = [
    { id: "name", label: "Name", type: "text", autoComplete: "name" },
    { id: "email", label: "Email", type: "email", autoComplete: "email" },
    { id: "password", label: "Password", type: "password", autoComplete: "new-password" },
    {
      id: "confirmPassword",
      label: "Confirm password",
      type: "password",
      autoComplete: "new-password",
    },
  ];
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(signUpSchema) });

  // L3 => Logic
  // Static sign up: no backend yet
  const handleSignUp = async (data) => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    reset();
    onSuccess(data);
  };

  // L4 => View
  return (
    <form noValidate onSubmit={handleSubmit(handleSignUp)} className="flex flex-col gap-4">
      {fields.map((field) => (
        <FormField
          key={field.id}
          id={field.id}
          label={field.label}
          type={field.type}
          autoComplete={field.autoComplete}
          error={errors[field.id]}
          {...register(field.id)}
        />
      ))}
      <button
        type="submit"
        disabled={isSubmitting}
        className="rounded-md bg-gray-800 py-3 text-sm font-bold text-white hover:bg-black cursor-pointer disabled:cursor-wait disabled:opacity-60"
      >
        {isSubmitting ? "Creating account..." : "Sign up"}
      </button>
    </form>
  );
}

export default SignUpForm;
