"use client";

import { useState } from "react";
import { Header } from "@/components/Header";
import { PaymentOptionCard } from "@/components/payment/PaymentOptionCard";
import { MiniMilestonePreview } from "@/components/payment/MiniMilestonePreview";
import { PaymentPartners } from "@/components/payment/PaymentPartners";
import { ComparisonTable } from "@/components/payment/ComparisonTable";
import { StickyActionBar } from "@/components/payment/StickyActionBar";
import { selectedPackage, fullOption, milestoneOption } from "@/data/payment";
import {FinanceSupport} from "@/components/payment/FinanceSupport";

type Choice = "full" | "milestone";

export default function PaymentPage() {
  const [choice, setChoice] = useState<Choice>("full");

  const activeOption = choice === "full" ? fullOption : milestoneOption;

  return (
    <div className="min-h-screen bg-cream pb-24">
      <Header variant="marketing" />

      <div className="mx-auto max-w-[1180px] px-4 md:px-10 pt-11">
        <div className="mb-11 text-center">
          <div className="mb-[22px] inline-flex items-center gap-2 rounded-full bg-blush px-[15px] py-1.5 text-[13px] font-semibold text-maroon-hover">
            <span className="h-1.5 w-1.5 rounded-full bg-maroon" />
            Step 2/3 — Choose payment method
          </div>
          <h1 className="mb-4 font-serif text-[36px] md:text-[48px] font-semibold leading-[1.1] tracking-[-0.4px] text-ink">
            Choose the payment method that suits you
          </h1>
          <p className="mx-auto mb-6 max-w-[600px] text-lg leading-relaxed text-text-secondary">
            Same wedding, same transparent price — you choose the payment schedule.
          </p>
          <div className="inline-flex items-center gap-3 rounded-xl border border-border bg-white px-5 py-3 text-[15px]">
            <span className="text-text-muted">Selected package:</span>
            <span className="font-semibold text-ink">
              {selectedPackage.name}
            </span>
            <span className="h-4 w-px bg-border" />
            <span className="text-text-muted">Total cost:</span>
            <span className="tnum font-bold text-maroon">
              {selectedPackage.total}
            </span>
          </div>
        </div>

        <div className="mb-10 grid grid-cols-1 md:grid-cols-2 items-stretch gap-6">
          <PaymentOptionCard
              selected={choice === "full"}
            onSelect={() => setChoice("full")}
            icon={fullOption.icon}
            title={fullOption.title}
            subtitle={fullOption.subtitle}
            price={fullOption.price}
            originalPrice={fullOption.originalPrice}
            saveLabel={fullOption.saveLabel}
            priceNote={fullOption.priceNote}
            badge="★ Most chosen"
            benefits={fullOption.benefits}
            footer={<PaymentPartners />}
          />
          <PaymentOptionCard
            selected={choice === "milestone"}
            //   selected={choice === "full"}
              onSelect={() => setChoice("milestone")}
            icon={milestoneOption.icon}
            title={milestoneOption.title}
            subtitle={milestoneOption.subtitle}
            price={milestoneOption.price}
            priceNote={milestoneOption.priceNote}
            benefits={milestoneOption.benefits}
            // footer={<MiniMilestonePreview />}
              footer={<PaymentPartners />}

          />
        </div>
        {/* Add section here for option of asking for finacy help from bank*/}
          <FinanceSupport />
        <ComparisonTable />
      </div>

      <StickyActionBar
        icon={activeOption.icon}
        label={activeOption.barLabel}
      />
    </div>
  );
}
