"use client";

import { useState } from "react";
import type { Milestone, User } from "@/data/progress";
import { formatMoney } from "@/lib/format";
import { QrCode } from "./QrCode";

type Step = "review" | "qr";

type PaymentModalProps = {
  milestone: Milestone;
  user: User;
  transactionId: string;
  onCancel: () => void;
  onConfirm: () => void;
};

const buttonBase =
  "flex-1 rounded-[11px] px-5 py-3 text-sm font-semibold transition-colors";

export function PaymentModal({
  milestone: m,
  user,
  transactionId,
  onCancel,
  onConfirm,
}: PaymentModalProps) {
  const [step, setStep] = useState<Step>("review");
  const { materials, operations, agencyFee } = m.breakdown;
  const qrValue = `TOWEDDINGS|${transactionId}|${m.amount}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/50 px-4 py-8"
    >
      <div className="w-full max-w-[460px] rounded-2xl bg-white p-5 md:p-7 shadow-[0_30px_80px_-20px_rgba(43,31,27,0.45)]">
        {step === "review" ? (
          <>
            <h3 className="mb-1 font-serif text-2xl font-semibold text-ink">
              Confirm Payment
            </h3>
            <p className="mb-5 text-sm text-text-muted">{m.name}</p>

            <div className="mb-5 rounded-xl border border-border bg-cream px-5 py-4">
              <div className="tnum font-serif text-3xl font-bold text-maroon">
                {formatMoney(m.amount)}
              </div>
            </div>

            <div className="mb-5 flex flex-col gap-2 text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-text-muted">Payer</span>
                <span className="text-right font-medium text-ink">
                  {user.name}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-text-muted">Beneficiary</span>
                <span className="text-right font-medium text-ink">
                  ToWeddings JSC — allocating to {materials.payee}
                </span>
              </div>
            </div>

            <div className="mb-6 rounded-xl border border-border bg-neutral-bg px-5 py-4">
              <div className="mb-2.5 text-xs font-semibold uppercase tracking-[0.5px] text-text-muted">
                This amount will be allocated
              </div>
              <ul className="flex flex-col gap-1.5 text-sm text-text-secondary">
                <li>
                  {formatMoney(materials.amount)} → {materials.payee}
                </li>
                <li>{formatMoney(operations.amount)} → operations</li>
                <li>{formatMoney(agencyFee.amount)} → agency fee</li>
              </ul>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={onCancel}
                className={`${buttonBase} border border-border bg-white text-text-secondary`}
              >
                Cancel
              </button>
              <button
                onClick={() => setStep("qr")}
                className={`${buttonBase} bg-maroon text-white`}
              >
                Continue
              </button>
            </div>
          </>
        ) : (
          <>
            <h3 className="mb-4 text-center font-serif text-2xl font-semibold text-ink">
              Scan QR to pay
            </h3>

            <div className="mb-4 flex justify-center">
              <QrCode value={qrValue} />
            </div>

            <div className="mb-4 text-center">
              <div className="tnum font-serif text-3xl font-bold text-maroon">
                {formatMoney(m.amount)}
              </div>
              <div className="mt-1 text-sm text-text-secondary">
                {user.name}
              </div>
              <div className="mt-2 text-xs text-text-muted">
                Transfer content: {user.weddingId} Milestone{m.id}
              </div>
            </div>

            {/*<div className="mb-6 flex items-center justify-center gap-2.5 rounded-xl border border-vnpay-border bg-vnpay-bg px-4 py-3">*/}
            {/*  <span className="rounded-[7px] bg-white px-2.5 py-1 text-xs font-bold tracking-[0.5px] text-vnpay-blue">*/}
            {/*    VNPAY*/}
            {/*  </span>*/}
            {/*  <span className="text-xs text-text-secondary">*/}
            {/*    Môi trường giả lập — không phát sinh giao dịch thật*/}
            {/*  </span>*/}
            {/*</div>*/}

            <div className="flex flex-col gap-2.5">
              <button
                onClick={onConfirm}
                className="rounded-[11px] bg-maroon px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(89,23,7,0.32)]"
              >
                I have paid
              </button>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setStep("review")}
                  className={`${buttonBase} border border-border bg-white text-text-secondary`}
                >
                  Back
                </button>
                <button
                  onClick={onCancel}
                  className={`${buttonBase} border border-border bg-white text-text-secondary`}
                >
                  Cancel
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
