import { useState } from "react";
import { Navigate } from "react-router";
import CheckoutStepper from "../components/checkout/CheckoutStepper";
import CustomerInfoForm from "../components/checkout/CustomerInfoForm";
import OrderSummary from "../components/checkout/OrderSummary";
import ProductConfirmation from "../components/checkout/ProductConfirmation";
import useCart from "../hooks/useCart";

function CheckoutPage() {
  // L1 => Data
  const { items, clearCart } = useCart();
  const [step, setStep] = useState(1);
  const [customer, setCustomer] = useState(undefined);
  const [orderNumber, setOrderNumber] = useState("");

  // L3 => Logic
  const goToStep = (number) => {
    setStep(number);
    window.scrollTo(0, 0);
  };
  const handleCustomer = (data) => {
    setCustomer(data);
    goToStep(2);
  };
  const handlePlaceOrder = () => {
    setOrderNumber(`LUM-${Date.now()}`);
    clearCart();
    goToStep(3);
  };

  // L4 => View
  if (items.length === 0 && step !== 3) {
    return <Navigate to="/cart" replace />;
  }
  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-8 px-4 py-8">
      <h1 className="text-center text-3xl font-medium text-black">Checkout</h1>
      <CheckoutStepper step={step} />
      {step === 1 && <CustomerInfoForm defaultValues={customer} onSubmit={handleCustomer} />}
      {step === 2 && (
        <OrderSummary
          customer={customer}
          onBack={() => goToStep(1)}
          onPlaceOrder={handlePlaceOrder}
        />
      )}
      {step === 3 && <ProductConfirmation orderNumber={orderNumber} />}
    </div>
  );
}

export default CheckoutPage;
