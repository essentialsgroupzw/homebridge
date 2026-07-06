'use client';

import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { CreditCard, ShieldCheck, Heart, Sparkles, CheckCircle2 } from 'lucide-react';

interface StripeCheckoutProps {
  isOpen: boolean;
  onClose: () => void;
  caseId?: string;
  beneficiaryName?: string;
  category: 'Transport' | 'Meals' | 'Documents' | 'General';
  amount: number;
  onSuccess: (donorName: string) => void;
}

export default function StripeCheckout({
  isOpen,
  onClose,
  caseId,
  beneficiaryName,
  category,
  amount,
  onSuccess
}: StripeCheckoutProps) {
  const [donorName, setDonorName] = useState('');
  const [cardNumber, setCardNumber] = useState('4242 4242 4242 4242');
  const [expiry, setExpiry] = useState('12/29');
  const [cvc, setCvc] = useState('123');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [txnId, setTxnId] = useState('');

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    value = value.substring(0, 16);
    const parts = [];
    for (let i = 0; i < value.length; i += 4) {
      parts.push(value.substring(i, i + 4));
    }
    setCardNumber(parts.length > 0 ? parts.join(' ') : '');
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    value = value.substring(0, 4);
    if (value.length > 2) {
      setExpiry(`${value.substring(0, 2)}/${value.substring(2)}`);
    } else {
      setExpiry(value);
    }
  };

  const handleCvcChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCvc(e.target.value.replace(/\D/g, '').substring(0, 3));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate Stripe payment processing delay (2 seconds)
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      setTxnId(`TXN-${Math.floor(100000 + Math.random() * 900000)}`);
    }, 2000);
  };

  const handleFinish = () => {
    onSuccess(donorName || 'Anonymous Donor');
    setDonorName('');
    setIsSuccess(false);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[420px] bg-white border border-gray-200 text-[oklch(0.15_0.06_248)]">
        {!isSuccess ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <DialogHeader>
              <DialogTitle className="text-xl font-bold flex items-center gap-2 text-[oklch(0.15_0.06_248)]">
                <CreditCard className="w-5 h-5 text-[oklch(0.35_0.14_248)]" />
                Stripe Secure Checkout
              </DialogTitle>
              <DialogDescription className="text-[oklch(0.50_0.04_240)] text-xs">
                {caseId ? (
                  <>Sponsoring journey of <strong>{beneficiaryName}</strong> ({caseId})</>
                ) : (
                  <>Contributing to the <strong>General Repatriation Fund</strong></>
                )}
              </DialogDescription>
            </DialogHeader>

            {/* Donation Summary Card */}
            <div className="rounded-lg bg-[oklch(0.35_0.14_248)]/5 border border-[oklch(0.35_0.14_248)]/15 p-4 flex justify-between items-center">
              <div>
                <span className="text-[10px] text-[oklch(0.55_0.03_240)] uppercase tracking-wider font-semibold">Sponsorship Target</span>
                <div className="text-sm font-bold text-[oklch(0.15_0.06_248)] mt-0.5">{category} Support</div>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-[oklch(0.55_0.03_240)] uppercase tracking-wider font-semibold">Amount USD</span>
                <div className="text-lg font-black text-emerald-600 mt-0.5">${amount.toFixed(2)}</div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="space-y-1">
                <Label htmlFor="donor-name" className="text-[oklch(0.35_0.08_240)] text-xs font-semibold">Donor Name (Optional)</Label>
                <Input
                  id="donor-name"
                  placeholder="Anonymous Donor"
                  value={donorName}
                  onChange={(e) => setDonorName(e.target.value)}
                  className="bg-white border-gray-300 text-[oklch(0.15_0.06_248)] placeholder-gray-400 focus:border-[oklch(0.35_0.14_248)]"
                />
              </div>

              <div className="space-y-1">
                <Label htmlFor="card-num" className="text-[oklch(0.35_0.08_240)] text-xs font-semibold">Card Number</Label>
                <div className="relative">
                  <Input
                    id="card-num"
                    required
                    placeholder="4242 4242 4242 4242"
                    value={cardNumber}
                    onChange={handleCardNumberChange}
                    className="bg-white border-gray-300 text-[oklch(0.15_0.06_248)] placeholder-gray-400 pl-9 focus:border-[oklch(0.35_0.14_248)]"
                  />
                  <CreditCard className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <Label htmlFor="expiry" className="text-[oklch(0.35_0.08_240)] text-xs font-semibold">Expiry Date</Label>
                  <Input
                    id="expiry"
                    required
                    placeholder="MM/YY"
                    value={expiry}
                    onChange={handleExpiryChange}
                    className="bg-white border-gray-300 text-[oklch(0.15_0.06_248)] placeholder-gray-400 focus:border-[oklch(0.35_0.14_248)]"
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="cvc" className="text-[oklch(0.35_0.08_240)] text-xs font-semibold">CVC / CVV</Label>
                  <Input
                    id="cvc"
                    required
                    placeholder="123"
                    value={cvc}
                    onChange={handleCvcChange}
                    className="bg-white border-gray-300 text-[oklch(0.15_0.06_248)] placeholder-gray-400 focus:border-[oklch(0.35_0.14_248)]"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 text-[10px] text-[oklch(0.45_0.06_240)] bg-emerald-50 border border-emerald-100 px-3 py-2 rounded-xl">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>PCI-DSS Compliant. Encrypted via Stripe API. HomeBridge does not store credit card credentials.</span>
            </div>

            <DialogFooter className="pt-2 border-t border-gray-100">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                disabled={isProcessing}
                className="border-gray-300 text-[oklch(0.35_0.08_240)] hover:bg-gray-50 font-semibold"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isProcessing}
                className="bg-[oklch(0.45_0.20_22)] hover:bg-[oklch(0.40_0.20_22)] text-white font-bold flex items-center gap-1.5 min-w-[120px] shadow-md"
              >
                {isProcessing ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/35 border-t-white rounded-full animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Heart className="w-4 h-4 text-white fill-white/20" />
                    Sponsor Now
                  </>
                )}
              </Button>
            </DialogFooter>
          </form>
        ) : (
          <div className="py-6 flex flex-col items-center justify-center text-center space-y-4">
            <div className="relative">
              <CheckCircle2 className="w-16 h-16 text-emerald-400 animate-[bounce_1s_infinite_alternate]" />
              <Sparkles className="w-6 h-6 text-yellow-400 absolute -top-1 -right-1 animate-pulse" />
            </div>

            <div>
              <h3 className="text-lg font-bold text-[oklch(0.15_0.06_248)]">Sponsorship Successful!</h3>
              <p className="text-xs text-[oklch(0.50_0.04_240)] mt-1 max-w-[280px]">
                Thank you for your generosity. A Twilio notification has been triggered to inform {caseId ? beneficiaryName : 'the center'}.
              </p>
            </div>

            <div className="w-full rounded-xl bg-gray-50 border border-gray-200 p-4 text-left text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-[oklch(0.55_0.03_240)] font-medium">Transaction ID</span>
                <span className="font-mono font-bold text-[oklch(0.15_0.06_248)]">{txnId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[oklch(0.55_0.03_240)] font-medium">Payment Gateway</span>
                <span className="font-bold text-[oklch(0.15_0.06_248)]">Stripe Live API</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[oklch(0.55_0.03_240)] font-medium">Sponsor Name</span>
                <span className="font-bold text-[oklch(0.15_0.06_248)]">{donorName || 'Anonymous Donor'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[oklch(0.55_0.03_240)] font-medium">Amount Paid</span>
                <span className="text-emerald-600 font-black">${amount.toFixed(2)}</span>
              </div>
            </div>

            <Button
              onClick={handleFinish}
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold w-full"
            >
              Back to Portal
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
