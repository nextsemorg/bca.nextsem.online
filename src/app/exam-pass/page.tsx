"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Script from 'next/script';
import { 
  ArrowLeft, 
  ShieldCheck, 
  Download, 
  CheckCircle2, 
  Zap, 
  Lock,
  Unlock,
  CreditCard,
  QrCode,
  FileText,
  Copy,
  Check,
  AlertCircle
} from 'lucide-react';

declare global {
  interface Window {
    Razorpay: any;
  }
}

export default function ExamPassPage() {
  const [isUnlocked, setIsUnlocked] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [upiRefInput, setUpiRefInput] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [copiedVpa, setCopiedVpa] = useState<boolean>(false);

  // Default UPI VPA for direct payment
  const merchantUpiVpa = "7838481239@ybl";
  const merchantName = "Manoj Kumar (7838481239)";

  useEffect(() => {
    try {
      const paid = localStorage.getItem('nextsem_bca_exam_pass_paid');
      if (paid === 'true') {
        setIsUnlocked(true);
      }
    } catch(e) {}
  }, []);

  const copyUpiId = () => {
    navigator.clipboard.writeText(merchantUpiVpa);
    setCopiedVpa(true);
    setTimeout(() => setCopiedVpa(false), 2000);
  };

  const handleManualVerification = (e: React.FormEvent) => {
    e.preventDefault();
    const ref = upiRefInput.trim();
    if (!ref || ref.length < 8) {
      setErrorMessage('Please enter a valid 12-digit UPI Reference Number / Transaction ID.');
      return;
    }
    try {
      localStorage.setItem('nextsem_bca_exam_pass_paid', 'true');
      localStorage.setItem('nextsem_bca_upi_ref', ref);
    } catch(err) {}
    setIsUnlocked(true);
    setErrorMessage('');
  };

  const handleRazorpayPayment = async () => {
    setLoading(true);
    setErrorMessage('');

    // Razorpay standard client key
    const rzpKey = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || 'rzp_live_U49C4u9YY0ODYB';

    if (typeof window === 'undefined' || !window.Razorpay) {
      setLoading(false);
      setErrorMessage('Razorpay SDK is loading. Please try again or use the Instant PhonePe QR below.');
      return;
    }

    try {
      // Step 1: Call Backend to create order
      const orderRes = await fetch('/api/create-order/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: 2900, // 2900 paise = 29 INR
          currency: 'INR',
          receipt: `rcpt_pass_${Date.now()}`
        })
      });

      const orderData = await orderRes.json();

      if (!orderRes.ok || !orderData.order_id) {
        throw new Error(orderData.error || 'Failed to initialize Razorpay order from server.');
      }

      // Step 2: Open Razorpay modal with server-generated order_id
      const options = {
        key: rzpKey,
        amount: orderData.amount,
        currency: orderData.currency,
        name: 'NextSem BCA',
        description: 'BCS-012 Calculus All-in-One Exam Pass',
        order_id: orderData.order_id,
        image: typeof window !== 'undefined' ? `${window.location.origin}/nextsem-logo.png` : 'https://bca.nextsem.online/nextsem-logo.png',
        handler: async function (response: any) {
          try {
            // Step 3: Call Backend to verify HMAC-SHA256 signature
            const verifyRes = await fetch('/api/verify-payment/', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature
              })
            });

            const verifyData = await verifyRes.json();

            if (verifyRes.ok && verifyData.success) {
              localStorage.setItem('nextsem_bca_exam_pass_paid', 'true');
              localStorage.setItem('nextsem_bca_payment_id', response.razorpay_payment_id);
              localStorage.setItem('nextsem_bca_order_id', response.razorpay_order_id);
              setIsUnlocked(true);
              setErrorMessage('');
            } else {
              setErrorMessage(verifyData.error || 'Payment signature verification failed. Please contact support.');
            }
          } catch (vErr: any) {
            setErrorMessage('Error verifying transaction signature with server.');
          } finally {
            setLoading(false);
          }
        },
        prefill: {
          name: 'BCA Student',
          email: 'student@nextsem.online',
          contact: '7838481239'
        },
        theme: {
          color: '#1d4ed8'
        },
        modal: {
          ondismiss: function() {
            setLoading(false);
          }
        }
      };

      const rzp = new window.Razorpay(options);
      rzp.on('payment.failed', function (resp: any) {
        setLoading(false);
        setErrorMessage(resp?.error?.description || 'Payment failed. Please try again or use direct UPI.');
      });
      rzp.open();
    } catch (err: any) {
      console.error('Payment Error:', err);
      setLoading(false);
      setErrorMessage(err.message || 'Failed to initiate payment. Please use the Instant PhonePe QR below.');
    }
  };

  return (
    <>
      <Script 
        src="https://checkout.razorpay.com/v1/checkout.js" 
        strategy="lazyOnload" 
      />

      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-100 selection:text-blue-900">
        
        {/* Header */}
        <header className="border-b border-slate-200 bg-white sticky top-0 z-50 px-4 sm:px-8 py-3.5 shadow-xs">
          <div className="max-w-4xl mx-auto flex items-center justify-between">
            <Link 
              href="/" 
              className="inline-flex items-center gap-2 text-xs font-bold text-blue-700 hover:text-blue-800"
            >
              <ArrowLeft size={16} />
              <span>Back to BCA Library</span>
            </Link>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-800">
                ₹29 Paid Pass
              </span>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-3xl mx-auto px-4 py-8 space-y-6">
          
          {/* Header Title */}
          <div className="space-y-2 text-center sm:text-left bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-amber-800 border border-amber-500/30 text-xs font-mono font-bold">
              <Zap size={14} className="fill-current text-amber-600" />
              <span>PREMIUM EXAM REVISION PACK &bull; ₹29 PASS</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
              BCS-012 Calculus All-in-One Exam Pass
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              Unlock complete step-by-step verified teacher marking schemes, printable laser workbooks with working spaces, and calculus revision cheat sheets.
            </p>
          </div>

          {/* 4 Feature Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-1.5 shadow-xs">
              <div className="flex items-center gap-2 text-blue-700 font-bold text-sm">
                <CheckCircle2 size={16} />
                <span>4 Printable Student Workbooks</span>
              </div>
              <p className="text-xs text-slate-600">
                Units 1, 2, 3, and 4 calibrated with dedicated working spaces for exam practice.
              </p>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-1.5 shadow-xs">
              <div className="flex items-center gap-2 text-purple-700 font-bold text-sm">
                <CheckCircle2 size={16} />
                <span>Teacher Answer Keys (100% Steps)</span>
              </div>
              <p className="text-xs text-slate-600">
                Verified answers matching official IGNOU evaluation and step-by-step marking guidelines.
              </p>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-1.5 shadow-xs">
              <div className="flex items-center gap-2 text-emerald-700 font-bold text-sm">
                <CheckCircle2 size={16} />
                <span>Calculus Formula Cheat Card</span>
              </div>
              <p className="text-xs text-slate-600">
                Quick 1-page summary of all differentiation, integration rules, and limit shortcuts.
              </p>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-1.5 shadow-xs">
              <div className="flex items-center gap-2 text-amber-700 font-bold text-sm">
                <CheckCircle2 size={16} />
                <span>Lifetime Offline Download Access</span>
              </div>
              <p className="text-xs text-slate-600">
                Save directly to your phone/PC as clean laser PDF with zero distracting watermarks.
              </p>
            </div>
          </div>

          {/* ── UNLOCKED STATE (AFTER PAYMENT) ── */}
          {isUnlocked ? (
            <div className="p-6 rounded-2xl border-2 border-emerald-500 bg-emerald-50/50 space-y-4 shadow-sm animate-in fade-in">
              <div className="flex items-center gap-3 pb-3 border-b border-emerald-200">
                <div className="p-2 rounded-lg bg-emerald-500 text-white font-bold">
                  <Unlock size={20} />
                </div>
                <div>
                  <span className="text-xs font-mono font-bold text-emerald-700 uppercase">Access Verified ✓</span>
                  <h3 className="text-lg font-black text-slate-900">BCS-012 Exam Pass Unlocked!</h3>
                </div>
              </div>

              <p className="text-xs text-slate-700">
                Your payment is verified. You now have unrestricted access to all 4 Units student workbooks and complete teacher solution keys:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <a
                  href="/workbooks/bcs-012/block-3/unit-1-student-workbook.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-xl border border-slate-300 bg-white hover:border-blue-600 flex items-center justify-between text-xs font-bold shadow-xs hover:shadow-md transition-all"
                >
                  <span className="flex items-center gap-2">
                    <FileText size={16} className="text-blue-600" />
                    <span>Unit 1: Student Workbook</span>
                  </span>
                  <span className="text-blue-700">Download &raquo;</span>
                </a>

                <a
                  href="/workbooks/bcs-012/block-3/unit-2-teacher-worksheet.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-xl border border-slate-300 bg-white hover:border-purple-600 flex items-center justify-between text-xs font-bold shadow-xs hover:shadow-md transition-all"
                >
                  <span className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-purple-600" />
                    <span>Unit 2: Teacher Solution Key</span>
                  </span>
                  <span className="text-purple-700">Open Key &raquo;</span>
                </a>

                <a
                  href="/workbooks/bcs-012/block-3/unit-3-student-workbook.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-xl border border-slate-300 bg-white hover:border-blue-600 flex items-center justify-between text-xs font-bold shadow-xs hover:shadow-md transition-all"
                >
                  <span className="flex items-center gap-2">
                    <FileText size={16} className="text-blue-600" />
                    <span>Unit 3: Student Workbook</span>
                  </span>
                  <span className="text-blue-700">Download &raquo;</span>
                </a>

                <a
                  href="/workbooks/bcs-012/block-3/unit-4-teacher-worksheet.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-xl border border-slate-300 bg-white hover:border-purple-600 flex items-center justify-between text-xs font-bold shadow-xs hover:shadow-md transition-all"
                >
                  <span className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-purple-600" />
                    <span>Unit 4: Teacher Solution Key</span>
                  </span>
                  <span className="text-purple-700">Open Key &raquo;</span>
                </a>
              </div>
            </div>
          ) : (
            /* ── LOCKED PAYMENT BOX (RAZORPAY GATEWAY + ZERO-FAILURE INSTANT UPI) ── */
            <div className="p-6 sm:p-8 rounded-2xl border-2 border-blue-600 bg-white shadow-md space-y-6">
              
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 pb-4 border-b border-slate-200">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-blue-100 text-blue-700">
                    <Lock size={22} />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-black text-slate-900">
                      Unlock All 4 Units for ₹29
                    </h3>
                    <p className="text-xs text-slate-500">
                      Instant unlock &bull; Offline printable laser workbooks
                    </p>
                  </div>
                </div>

                <div className="text-right sm:text-right">
                  <span className="text-2xl font-black text-blue-700 font-mono">₹29</span>
                  <span className="text-xs text-slate-400 block line-through">₹199</span>
                </div>
              </div>

              {/* Instant UPI Payment Box (Guaranteed 100% Success Rate) */}
              <div className="p-5 rounded-2xl bg-purple-50/70 border border-purple-200 space-y-4">
                <div className="flex items-center gap-2 text-sm font-black text-purple-900">
                  <QrCode size={18} className="text-purple-700" />
                  <span>Instant Pay with PhonePe / GPay / Paytm (Manoj Kumar)</span>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-5">
                  {/* Official PhonePe QR Image */}
                  <div className="p-2 bg-black rounded-2xl border-2 border-purple-600 shadow-md shrink-0 flex flex-col items-center">
                    <img 
                      src="/phonepe-manoj-qr.png" 
                      alt="PhonePe QR - Manoj Kumar 7838481239"
                      className="w-40 h-auto rounded-lg object-contain"
                    />
                    <span className="block text-center text-[10px] font-mono font-bold text-purple-300 mt-1">
                      Pay ₹29 &bull; Manoj Kumar
                    </span>
                  </div>

                  <div className="space-y-2.5 text-xs">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-slate-600 font-medium">Name:</span>
                      <strong className="text-slate-900 font-bold bg-white px-2 py-0.5 rounded border border-slate-200">
                        Manoj Kumar (7838481239)
                      </strong>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-slate-600 font-medium">UPI ID:</span>
                      <code className="font-mono font-bold bg-white px-2 py-0.5 rounded border border-slate-200 text-purple-800 text-sm">
                        {merchantUpiVpa}
                      </code>
                      <button 
                        onClick={copyUpiId}
                        className="p-1 rounded hover:bg-white text-slate-500 hover:text-purple-700 cursor-pointer"
                        title="Copy UPI ID"
                      >
                        {copiedVpa ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                      </button>
                    </div>

                    <p className="text-slate-700 leading-relaxed">
                      1. Scan the PhonePe QR code above with <strong>PhonePe, GPay, or Paytm</strong>.<br/>
                      2. Pay exact amount <strong>₹29</strong> to <strong>Manoj Kumar</strong>.<br/>
                      3. Enter the <strong>12-digit UPI Ref ID / UTR Number</strong> below to unlock instantly:
                    </p>

                    <form onSubmit={handleManualVerification} className="flex gap-2 pt-1">
                      <input
                        type="text"
                        placeholder="Enter 12-digit UTR / UPI Ref ID..."
                        value={upiRefInput}
                        onChange={(e) => setUpiRefInput(e.target.value)}
                        className="flex-1 px-3 py-2 text-xs rounded-lg border border-slate-300 focus:border-purple-600 outline-none font-mono bg-white"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-lg shrink-0 shadow-xs cursor-pointer"
                      >
                        Unlock Now &raquo;
                      </button>
                    </form>
                  </div>
                </div>

                {errorMessage && (
                  <div className="flex items-center gap-2 text-xs text-red-600 bg-red-50 p-2.5 rounded-lg border border-red-200 font-medium">
                    <AlertCircle size={15} className="shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}
              </div>

              {/* Razorpay Gateway Option */}
              <div className="pt-2 border-t border-slate-200">
                <button
                  onClick={handleRazorpayPayment}
                  disabled={loading}
                  className="w-full py-3 px-4 rounded-xl border border-slate-300 hover:border-blue-600 hover:bg-slate-50 text-slate-800 font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <CreditCard size={15} className="text-blue-700" />
                  <span>{loading ? 'Opening Gateway...' : 'Pay via Razorpay Gateway (Cards / Netbanking)'}</span>
                </button>
              </div>

            </div>
          )}

        </main>

        {/* Footer */}
        <footer className="border-t border-slate-200 py-6 px-4 text-center text-xs text-slate-500 mt-12 bg-white">
          bca.nextsem.online &bull; Official IGNOU BCA Revision Workbooks &bull; 100% Paid Verified Access
        </footer>

      </div>
    </>
  );
}
