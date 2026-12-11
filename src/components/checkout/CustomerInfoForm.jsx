import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { customerSchema } from "../../schemas/checkoutSchema";
import FormField from "../ui/FormField";

function CustomerInfoForm({ defaultValues, onSubmit }) {
  // L1 => Data
  const fields = [
    { id: "fullName", label: "Full name", type: "text", autoComplete: "name" },
    { id: "email", label: "Email", type: "email", autoComplete: "email" },
    { id: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
    { id: "city", label: "City", type: "text", autoComplete: "address-level2" },
    { id: "address", label: "Address", type: "text", autoComplete: "street-address" },
  ];
  const paymentMethods = [
    { id: "cash", title: "Cash on delivery" },
    { id: "card", title: "Card" },
  ];
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(customerSchema), defaultValues });

  // L4 => View
  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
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
      <fieldset className="flex flex-col gap-2">
        <legend className="mb-1 text-sm font-bold text-gray-800">Payment method</legend>
        {paymentMethods.map((method) => (
          <label key={method.id} className="flex items-center gap-2 text-sm text-gray-600">
            <input type="radio" value={method.id} {...register("paymentMethod")} />
            {method.title}
          </label>
        ))}
        {errors.paymentMethod && (
          <p className="text-xs text-red-off">{errors.paymentMethod.message}</p>
        )}
      </fieldset>
      <button
        type="submit"
        className="rounded-md bg-gray-800 py-3 text-sm font-bold text-white hover:bg-black cursor-pointer"
      >
        Continue to review
      </button>
    </form>
  );
}

export default CustomerInfoForm;
