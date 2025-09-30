import { motion } from 'framer-motion';
import { useState } from 'react';
import CheckoutSteps from './CheckoutSteps';

const steps = ['Shipping', 'Payment', 'Confirmation'];

export default function CheckoutProcess() {
  const [currentStep, setCurrentStep] = useState(0);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-4xl mx-auto p-6"
    >
      <CheckoutSteps currentStep={currentStep} />
      
      <motion.div
        key={currentStep}
        initial={{ x: 20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="mt-8"
      >
        {/* Step content here */}
      </motion.div>

      <div className="mt-8 flex justify-between">
        <button
          disabled={currentStep === 0}
          onClick={() => setCurrentStep(prev => prev - 1)}
          className="px-6 py-2 bg-gray-200 rounded-lg disabled:opacity-50"
        >
          Back
        </button>
        <button
          onClick={() => setCurrentStep(prev => prev + 1)}
          className="px-6 py-2 bg-gray-900 text-white rounded-lg"
        >
          {currentStep === steps.length - 1 ? 'Complete Order' : 'Continue'}
        </button>
      </div>
    </motion.div>
  );
}