import React from 'react';
import { Check, Truck, CreditCard } from 'lucide-react';

interface CheckoutStepsProps {
  currentStep: number;
}

const steps = [
  { id: 1, name: 'Dirección', icon: Truck },
  { id: 2, name: 'Pago', icon: CreditCard },
  { id: 3, name: 'Confirmación', icon: Check },
];

export default function CheckoutSteps({ currentStep }: CheckoutStepsProps) {
  return (
    <div className="py-8">
      <div className="max-w-7xl mx-auto px-4">
        <nav aria-label="Progress">
          <ol className="flex items-center justify-center">
            {steps.map((step, stepIdx) => (
              <li
                key={step.name}
                className={`${
                  stepIdx !== steps.length - 1 ? 'pr-8 sm:pr-20' : ''
                } relative`}
              >
                <div className="flex items-center">
                  <div
                    className={`${
                      step.id <= currentStep
                        ? 'bg-gray-900 text-white'
                        : 'bg-gray-100 text-gray-500'
                    } rounded-full transition-colors p-3`}
                  >
                    <step.icon className="h-6 w-6" />
                  </div>
                  <div
                    className={`hidden sm:block absolute top-0 right-0 h-full w-5`}
                  >
                    {stepIdx !== steps.length - 1 ? (
                      <div
                        className={`h-0.5 relative top-7 ${
                          step.id < currentStep ? 'bg-gray-900' : 'bg-gray-200'
                        }`}
                      />
                    ) : null}
                  </div>
                </div>
                <div className="mt-2">
                  <span
                    className={`text-sm font-medium ${
                      step.id <= currentStep
                        ? 'text-gray-900'
                        : 'text-gray-500'
                    }`}
                  >
                    {step.name}
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </div>
  );
}