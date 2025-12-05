import { useState, useCallback } from 'react';
import { CheckoutStep, type User, type Branch, type IdentifyMethod } from '../types';
import { MOCK_USER } from '../constants';

export function useCheckout() {
  const [step, setStep] = useState<CheckoutStep>(CheckoutStep.WELCOME);
  const [selectedBranch, setSelectedBranch] = useState<Branch | null>(null);
  const [serviceNumberInput, setServiceNumberInput] = useState('');
  const [identifyMethod, setIdentifyMethod] = useState<IdentifyMethod>('SERVICE');
  const [otpInput, setOtpInput] = useState('');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isZigamaProcessing, setIsZigamaProcessing] = useState(false);
  const [isPrinting, setIsPrinting] = useState(false);

  const handleKeypadPress = useCallback(
    (key: string) => {
      if (step === CheckoutStep.IDENTIFY) {
        const maxLength = identifyMethod === 'ID' ? 16 : 8;
        if (serviceNumberInput.length < maxLength) {
          setServiceNumberInput((prev) => prev + key);
        }
      } else if (step === CheckoutStep.OTP_VERIFICATION) {
        if (otpInput.length < 4) {
          setOtpInput((prev) => prev + key);
        }
      }
    },
    [step, identifyMethod, serviceNumberInput.length, otpInput.length]
  );

  const handleKeypadDelete = useCallback(() => {
    if (step === CheckoutStep.IDENTIFY) {
      setServiceNumberInput((prev) => prev.slice(0, -1));
    } else if (step === CheckoutStep.OTP_VERIFICATION) {
      setOtpInput((prev) => prev.slice(0, -1));
    }
  }, [step]);

  const handleKeypadClear = useCallback(() => {
    if (step === CheckoutStep.IDENTIFY) {
      setServiceNumberInput('');
    } else if (step === CheckoutStep.OTP_VERIFICATION) {
      setOtpInput('');
    }
  }, [step]);

  const requestOtp = useCallback(() => {
    if (identifyMethod === 'ID' && serviceNumberInput.length !== 16) return;
    if (identifyMethod === 'SERVICE' && serviceNumberInput.length < 4) return;
    setStep(CheckoutStep.OTP_VERIFICATION);
  }, [identifyMethod, serviceNumberInput.length]);

  const verifyOtp = useCallback(() => {
    if (otpInput.length === 4) {
      setCurrentUser(MOCK_USER);
      setStep(CheckoutStep.CONFIRM_IDENTITY);
    }
  }, [otpInput.length]);

  const startZigamaPayment = useCallback((onSuccess: () => void) => {
    setIsZigamaProcessing(true);
    setTimeout(() => {
      setIsZigamaProcessing(false);
      onSuccess();
    }, 8000);
  }, []);

  const handlePrintReceipt = useCallback(() => {
    setIsPrinting(true);
    setTimeout(() => {
      setIsPrinting(false);
    }, 3000);
  }, []);

  const resetCheckout = useCallback(() => {
    setStep(CheckoutStep.WELCOME);
    setSelectedBranch(null);
    setServiceNumberInput('');
    setOtpInput('');
    setIdentifyMethod('SERVICE');
    setCurrentUser(null);
    setIsZigamaProcessing(false);
    setIsPrinting(false);
  }, []);

  return {
    // State
    step,
    selectedBranch,
    serviceNumberInput,
    identifyMethod,
    otpInput,
    currentUser,
    isZigamaProcessing,
    isPrinting,
    // Setters
    setStep,
    setSelectedBranch,
    setIdentifyMethod,
    // Actions
    handleKeypadPress,
    handleKeypadDelete,
    handleKeypadClear,
    requestOtp,
    verifyOtp,
    startZigamaPayment,
    handlePrintReceipt,
    resetCheckout,
  };
}
