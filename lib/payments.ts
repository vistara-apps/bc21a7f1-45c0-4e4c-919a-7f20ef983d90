import { useMiniKit } from '@coinbase/onchainkit/minikit';

// Payment types
export interface PaymentRequest {
  amount: number;
  currency: 'USD' | 'ETH';
  description: string;
  metadata?: Record<string, any>;
}

export interface PaymentResult {
  success: boolean;
  transactionHash?: string;
  error?: string;
  timestamp: Date;
}

export interface PaymentTransaction {
  id: string;
  amount: number;
  currency: string;
  description: string;
  status: 'pending' | 'completed' | 'failed' | 'cancelled';
  transactionHash?: string;
  timestamp: Date;
  metadata?: Record<string, any>;
}

// Payment status enum
export enum PaymentStatus {
  PENDING = 'pending',
  COMPLETED = 'completed',
  FAILED = 'failed',
  CANCELLED = 'cancelled',
}

// Payment service class
export class PaymentService {
  private transactions: Map<string, PaymentTransaction> = new Map();

  // Generate unique transaction ID
  private generateTransactionId(): string {
    return `txn_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  // Process payment using MiniKit
  async processPayment(request: PaymentRequest): Promise<PaymentResult> {
    const transactionId = this.generateTransactionId();
    
    // Create transaction record
    const transaction: PaymentTransaction = {
      id: transactionId,
      amount: request.amount,
      currency: request.currency,
      description: request.description,
      status: PaymentStatus.PENDING,
      timestamp: new Date(),
      metadata: request.metadata,
    };
    
    this.transactions.set(transactionId, transaction);

    try {
      // For now, simulate payment processing
      // In production, this would integrate with actual Base/Coinbase payment APIs
      const result = await this.simulatePayment(request);
      
      // Update transaction status
      transaction.status = result.success ? PaymentStatus.COMPLETED : PaymentStatus.FAILED;
      transaction.transactionHash = result.transactionHash;
      
      this.transactions.set(transactionId, transaction);
      
      return {
        ...result,
        timestamp: new Date(),
      };
    } catch (error) {
      // Update transaction status on error
      transaction.status = PaymentStatus.FAILED;
      this.transactions.set(transactionId, transaction);
      
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Payment processing failed',
        timestamp: new Date(),
      };
    }
  }

  // Simulate payment processing (replace with actual MiniKit integration)
  private async simulatePayment(request: PaymentRequest): Promise<PaymentResult> {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Simulate 90% success rate
        const success = Math.random() > 0.1;
        
        if (success) {
          resolve({
            success: true,
            transactionHash: `0x${Math.random().toString(16).substr(2, 64)}`,
            timestamp: new Date(),
          });
        } else {
          resolve({
            success: false,
            error: 'Payment declined by network',
            timestamp: new Date(),
          });
        }
      }, 2000 + Math.random() * 1000); // 2-3 second delay
    });
  }

  // Get transaction by ID
  getTransaction(transactionId: string): PaymentTransaction | undefined {
    return this.transactions.get(transactionId);
  }

  // Get all transactions
  getAllTransactions(): PaymentTransaction[] {
    return Array.from(this.transactions.values());
  }

  // Get transactions by status
  getTransactionsByStatus(status: PaymentStatus): PaymentTransaction[] {
    return this.getAllTransactions().filter(tx => tx.status === status);
  }

  // Cancel pending transaction
  cancelTransaction(transactionId: string): boolean {
    const transaction = this.transactions.get(transactionId);
    if (!transaction || transaction.status !== PaymentStatus.PENDING) {
      return false;
    }
    
    transaction.status = PaymentStatus.CANCELLED;
    this.transactions.set(transactionId, transaction);
    return true;
  }
}

// Global payment service instance
export const paymentService = new PaymentService();

// Utility functions for common payment operations
export const PaymentUtils = {
  // Format amount for display
  formatAmount(amount: number, currency: string = 'USD'): string {
    if (currency === 'USD') {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
      }).format(amount);
    }
    return `${amount} ${currency}`;
  },

  // Validate payment amount
  validateAmount(amount: number): boolean {
    return amount > 0 && amount <= 1000 && Number.isFinite(amount);
  },

  // Get payment fee (if applicable)
  calculateFee(amount: number): number {
    // Example: 2.9% + $0.30 fee structure
    return Math.round((amount * 0.029 + 0.30) * 100) / 100;
  },

  // Check if payment method is available
  isPaymentAvailable(): boolean {
    // Check if MiniKit is available and user is connected
    return typeof window !== 'undefined' && window.ethereum;
  },

  // Get supported currencies
  getSupportedCurrencies(): string[] {
    return ['USD', 'ETH'];
  },
};

// React hook for payment processing
export function usePayments() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [lastTransaction, setLastTransaction] = useState<PaymentTransaction | null>(null);
  const [error, setError] = useState<string | null>(null);

  const processPayment = async (request: PaymentRequest): Promise<PaymentResult> => {
    setIsProcessing(true);
    setError(null);

    try {
      const result = await paymentService.processPayment(request);
      
      if (!result.success) {
        setError(result.error || 'Payment failed');
      }
      
      // Get the transaction record
      const transactions = paymentService.getAllTransactions();
      const latestTransaction = transactions[transactions.length - 1];
      setLastTransaction(latestTransaction);
      
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Payment processing failed';
      setError(errorMessage);
      
      return {
        success: false,
        error: errorMessage,
        timestamp: new Date(),
      };
    } finally {
      setIsProcessing(false);
    }
  };

  const cancelPayment = (transactionId: string): boolean => {
    return paymentService.cancelTransaction(transactionId);
  };

  const getTransactionHistory = (): PaymentTransaction[] => {
    return paymentService.getAllTransactions();
  };

  return {
    processPayment,
    cancelPayment,
    getTransactionHistory,
    isProcessing,
    lastTransaction,
    error,
    clearError: () => setError(null),
  };
}

// Import useState for the hook
import { useState } from 'react';

// Payment constants
export const PAYMENT_CONSTANTS = {
  MIN_AMOUNT: 0.50,
  MAX_AMOUNT: 100.00,
  DEFAULT_CURRENCY: 'USD' as const,
  TIMEOUT_MS: 30000, // 30 seconds
  RETRY_ATTEMPTS: 3,
};

// Error types
export enum PaymentError {
  INSUFFICIENT_FUNDS = 'insufficient_funds',
  NETWORK_ERROR = 'network_error',
  USER_CANCELLED = 'user_cancelled',
  INVALID_AMOUNT = 'invalid_amount',
  TIMEOUT = 'timeout',
  UNKNOWN = 'unknown',
}

// Payment error messages
export const PAYMENT_ERROR_MESSAGES = {
  [PaymentError.INSUFFICIENT_FUNDS]: 'Insufficient funds in your wallet',
  [PaymentError.NETWORK_ERROR]: 'Network error occurred during payment',
  [PaymentError.USER_CANCELLED]: 'Payment was cancelled by user',
  [PaymentError.INVALID_AMOUNT]: 'Invalid payment amount',
  [PaymentError.TIMEOUT]: 'Payment request timed out',
  [PaymentError.UNKNOWN]: 'An unknown error occurred',
};
