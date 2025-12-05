import { useCart, useCheckout } from './hooks';
import { CheckoutStep } from './types';
import {
  KioskContainer,
  Header,
  WelcomeStep,
  BranchSelectStep,
  IdentifyStep,
  OtpStep,
  ConfirmIdentityStep,
  ScanStep,
  PaymentStep,
  SuccessStep,
} from './components';

function App() {
  const {
    step,
    selectedBranch,
    serviceNumberInput,
    identifyMethod,
    otpInput,
    currentUser,
    isZigamaProcessing,
    isPrinting,
    setStep,
    setSelectedBranch,
    setIdentifyMethod,
    handleKeypadPress,
    handleKeypadDelete,
    handleKeypadClear,
    requestOtp,
    verifyOtp,
    startZigamaPayment,
    handlePrintReceipt,
    resetCheckout,
  } = useCheckout();

  const { cart, addToCart, updateQuantity, removeFromCart, clearCart, itemCount } = useCart();

  const handleReset = () => {
    resetCheckout();
    clearCart();
  };

  const handlePaymentSuccess = () => {
    setStep(CheckoutStep.SUCCESS);
  };

  return (
    <KioskContainer>
      <Header
        step={step}
        selectedBranch={selectedBranch}
        currentUser={currentUser}
        onCancel={handleReset}
      />

      <div className="flex-1 overflow-hidden relative">
        {step === CheckoutStep.WELCOME && (
          <WelcomeStep onStart={() => setStep(CheckoutStep.SELECT_BRANCH)} />
        )}

        {step === CheckoutStep.SELECT_BRANCH && (
          <BranchSelectStep
            onSelect={(branch) => {
              setSelectedBranch(branch);
              setStep(CheckoutStep.IDENTIFY);
            }}
            onBack={() => setStep(CheckoutStep.WELCOME)}
          />
        )}

        {step === CheckoutStep.IDENTIFY && (
          <IdentifyStep
            method={identifyMethod}
            input={serviceNumberInput}
            onMethodChange={(method) => {
              setIdentifyMethod(method);
              handleKeypadClear();
            }}
            onKeyPress={handleKeypadPress}
            onDelete={handleKeypadDelete}
            onClear={handleKeypadClear}
            onSubmit={requestOtp}
            onBack={() => setStep(CheckoutStep.SELECT_BRANCH)}
          />
        )}

        {step === CheckoutStep.OTP_VERIFICATION && (
          <OtpStep
            otp={otpInput}
            onKeyPress={handleKeypadPress}
            onDelete={handleKeypadDelete}
            onClear={handleKeypadClear}
            onSubmit={verifyOtp}
            onBack={() => setStep(CheckoutStep.IDENTIFY)}
          />
        )}

        {step === CheckoutStep.CONFIRM_IDENTITY && currentUser && (
          <ConfirmIdentityStep
            user={currentUser}
            branch={selectedBranch}
            onConfirm={() => setStep(CheckoutStep.SCAN)}
            onCancel={() => setStep(CheckoutStep.IDENTIFY)}
          />
        )}

        {step === CheckoutStep.SCAN && (
          <ScanStep
            cart={cart}
            itemCount={itemCount}
            onAddToCart={addToCart}
            onUpdateQuantity={updateQuantity}
            onRemoveFromCart={removeFromCart}
            onProceedToPayment={() => setStep(CheckoutStep.PAYMENT_METHOD)}
          />
        )}

        {step === CheckoutStep.PAYMENT_METHOD && (
          <PaymentStep
            cart={cart}
            isProcessing={isZigamaProcessing}
            onPay={() => startZigamaPayment(handlePaymentSuccess)}
            onBack={() => setStep(CheckoutStep.SCAN)}
          />
        )}

        {step === CheckoutStep.SUCCESS && (
          <SuccessStep
            cart={cart}
            user={currentUser}
            branch={selectedBranch}
            isPrinting={isPrinting}
            onPrint={handlePrintReceipt}
          />
        )}
      </div>
    </KioskContainer>
  );
}

export default App;
