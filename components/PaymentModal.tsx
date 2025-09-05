'use client';

import { useState } from 'react';
import { X, CreditCard, Loader2, CheckCircle, XCircle } from 'lucide-react';
import { PaymentUtils, usePayments, PaymentRequest } from '@/lib/payments';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  amount: number;
  description: string;
  onSuccess?: (transactionHash: string) => void;
  onError?: (error: string) => void;
}

export function PaymentModal({
  isOpen,
  onClose,
  amount,
  description,
  onSuccess,
  onError,
}: PaymentModalProps) {
  const { processPayment, isProcessing, error, clearError } = usePayments();
  const [paymentStep, setPaymentStep] = useState<'confirm' | 'processing' | 'success' | 'error'>('confirm');
  const [transactionHash, setTransactionHash] = useState<string>('');

  if (!isOpen) return null;

  const handlePayment = async () => {
    if (!PaymentUtils.validateAmount(amount)) {
      onError?.('Invalid payment amount');
      return;
    }

    setPaymentStep('processing');
    clearError();

    const request: PaymentRequest = {
      amount,
      currency: 'USD',
      description,
      metadata: {
        timestamp: new Date().toISOString(),
        source: 'knowyourrights_app',
      },
    };

    try {
      const result = await processPayment(request);
      
      if (result.success && result.transactionHash) {
        setTransactionHash(result.transactionHash);
        setPaymentStep('success');
        onSuccess?.(result.transactionHash);
      } else {
        setPaymentStep('error');
        onError?.(result.error || 'Payment failed');
      }
    } catch (err) {
      setPaymentStep('error');
      onError?.(err instanceof Error ? err.message : 'Payment processing failed');
    }
  };

  const handleClose = () => {
    setPaymentStep('confirm');
    setTransactionHash('');
    clearError();
    onClose();
  };

  const renderConfirmStep = () => (
    <div className="space-y-6">
      <div className="text-center">
        <div className="w-16 h-16 mx-auto bg-gradient-to-r from-orange-400 to-orange-500 rounded-full flex items-center justify-center mb-4">
          <CreditCard className="w-8 h-8 text-white" />
        </div>
        <h3 className="text-xl font-bold text-white mb-2">Confirm Payment</h3>
        <p className="text-white text-opacity-70">{description}</p>
      </div>

      <div className="glass-card p-6">
        <div className="flex justify-between items-center mb-4">
          <span className="text-white text-opacity-70">Amount:</span>
          <span className="text-2xl font-bold text-white">
            {PaymentUtils.formatAmount(amount)}
          </span>
        </div>
        
        <div className="flex justify-between items-center mb-4">
          <span className="text-white text-opacity-70">Processing Fee:</span>
          <span className="text-white">
            {PaymentUtils.formatAmount(PaymentUtils.calculateFee(amount))}
          </span>
        </div>
        
        <div className="border-t border-white border-opacity-20 pt-4">
          <div className="flex justify-between items-center">
            <span className="text-white font-medium">Total:</span>
            <span className="text-xl font-bold text-white">
              {PaymentUtils.formatAmount(amount + PaymentUtils.calculateFee(amount))}
            </span>
          </div>
        </div>
      </div>

      <div className="flex space-x-3">
        <button
          onClick={handleClose}
          className="flex-1 glass-button py-3"
        >
          Cancel
        </button>
        <button
          onClick={handlePayment}
          className="flex-1 primary-button py-3"
          disabled={!PaymentUtils.isPaymentAvailable()}
        >
          Pay Now
        </button>
      </div>

      {!PaymentUtils.isPaymentAvailable() && (
        <div className="text-center">
          <p className="text-yellow-400 text-sm">
            ⚠️ Wallet not connected. Please connect your Base wallet to continue.
          </p>
        </div>
      )}
    </div>
  );

  const renderProcessingStep = () => (
    <div className="space-y-6 text-center">
      <div className="w-16 h-16 mx-auto bg-gradient-to-r from-blue-400 to-blue-500 rounded-full flex items-center justify-center mb-4">
        <Loader2 className="w-8 h-8 text-white animate-spin" />
      </div>
      
      <div>
        <h3 className="text-xl font-bold text-white mb-2">Processing Payment</h3>
        <p className="text-white text-opacity-70 mb-4">
          Please wait while we process your payment...
        </p>
        <div className="glass-card p-4">
          <p className="text-white text-opacity-60 text-sm">
            This may take a few moments. Do not close this window.
          </p>
        </div>
      </div>

      <div className="animate-pulse">
        <div className="h-2 bg-white bg-opacity-20 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-blue-400 to-blue-500 rounded-full animate-pulse"></div>
        </div>
      </div>
    </div>
  );

  const renderSuccessStep = () => (
    <div className="space-y-6 text-center">
      <div className="w-16 h-16 mx-auto bg-gradient-to-r from-green-400 to-green-500 rounded-full flex items-center justify-center mb-4">
        <CheckCircle className="w-8 h-8 text-white" />
      </div>
      
      <div>
        <h3 className="text-xl font-bold text-white mb-2">Payment Successful!</h3>
        <p className="text-white text-opacity-70 mb-4">
          Your payment has been processed successfully.
        </p>
        
        <div className="glass-card p-4 text-left">
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-white text-opacity-70 text-sm">Amount:</span>
              <span className="text-white text-sm font-medium">
                {PaymentUtils.formatAmount(amount)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-white text-opacity-70 text-sm">Transaction:</span>
              <span className="text-white text-sm font-mono">
                {transactionHash.slice(0, 10)}...{transactionHash.slice(-8)}
              </span>
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={handleClose}
        className="w-full primary-button py-3"
      >
        Continue
      </button>
    </div>
  );

  const renderErrorStep = () => (
    <div className="space-y-6 text-center">
      <div className="w-16 h-16 mx-auto bg-gradient-to-r from-red-400 to-red-500 rounded-full flex items-center justify-center mb-4">
        <XCircle className="w-8 h-8 text-white" />
      </div>
      
      <div>
        <h3 className="text-xl font-bold text-white mb-2">Payment Failed</h3>
        <p className="text-white text-opacity-70 mb-4">
          We couldn't process your payment. Please try again.
        </p>
        
        {error && (
          <div className="glass-card p-4 bg-red-500 bg-opacity-20 border-red-400 border-opacity-30">
            <p className="text-red-200 text-sm">{error}</p>
          </div>
        )}
      </div>

      <div className="flex space-x-3">
        <button
          onClick={handleClose}
          className="flex-1 glass-button py-3"
        >
          Cancel
        </button>
        <button
          onClick={() => setPaymentStep('confirm')}
          className="flex-1 primary-button py-3"
        >
          Try Again
        </button>
      </div>
    </div>
  );

  const renderCurrentStep = () => {
    switch (paymentStep) {
      case 'confirm':
        return renderConfirmStep();
      case 'processing':
        return renderProcessingStep();
      case 'success':
        return renderSuccessStep();
      case 'error':
        return renderErrorStep();
      default:
        return renderConfirmStep();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black bg-opacity-50 backdrop-blur-sm"
        onClick={paymentStep === 'processing' ? undefined : handleClose}
      />
      
      {/* Modal */}
      <div className="relative w-full max-w-md">
        <div className="glass-card p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-white">Payment</h2>
            {paymentStep !== 'processing' && (
              <button
                onClick={handleClose}
                className="glass-button p-2"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Content */}
          {renderCurrentStep()}
        </div>
      </div>
    </div>
  );
}
