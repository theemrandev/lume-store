"use client";

import { useState } from "react";
import CheckoutHeader from "@/components/CheckoutHeader";
import CheckoutContent from "@/components/CheckoutContent";

export default function CheckoutPage() {
  const [currentStep, setCurrentStep] = useState(4);

  return (
    <>
      <CheckoutHeader
        currentStep={currentStep}
        onStepClick={setCurrentStep}
      />
      <CheckoutContent onOrderComplete={() => setCurrentStep(5)} />
    </>
  );
}