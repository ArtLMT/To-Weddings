import { formatMoney } from "@/lib/format";

const BASE_AMOUNT = 196_000_000; // standard price (pay by milestones)
const FULL_DISCOUNT = 0.03; // 3% off for paying in full
const FULL_AMOUNT = 190_000_000; // ~3% off the standard price
const DEPOSIT_AMOUNT = Math.round(BASE_AMOUNT * 0.2); // 20% deposit to start

export const selectedPackage = {
  name: "Rustic Craft Village",
  total: formatMoney(BASE_AMOUNT),
};

export const fullOption = {
  icon: "🛡️",
  title: "Pay in full",
  subtitle: "Simple, one-time payment",
  price: formatMoney(FULL_AMOUNT),
  originalPrice: formatMoney(BASE_AMOUNT),
  saveLabel: `Save ${Math.round(FULL_DISCOUNT * 100)}%`,
  priceNote: "100% payment upon contract signing",
  benefits: [
      "Save 3% versus the standard price",
      "One payment only—no future payment reminders",
      "Project begins immediately after payment confirmation",
      "Priority scheduling with trusted partner villages",
      "Real-time tracking of every milestone and project cost",
      "Quality guarantee backed by our service agreement",
  ],
  barLabel: `Pay in full — ${formatMoney(FULL_AMOUNT)} upon contract signing`,
};

export const milestoneOption = {
  icon: "📊",
  title: "Pay by milestones",
  subtitle: "Money only moves when work is done",
  price: formatMoney(BASE_AMOUNT),
  priceNote: "divided into 6 acceptance milestones",
  benefits: [
      "Only a 20% deposit to get started",
      "Spread payments across 6 project milestones",
      "Manage your wedding budget with greater flexibility",
      "Pay each installment as your project progresses",
      "Real-time tracking of every milestone and project cost",
      "Quality guarantee backed by our service agreement",
  ],
  barLabel: `Pay by milestones — ${formatMoney(DEPOSIT_AMOUNT)} deposit`,
};

export const miniSteps = [
  { amount: "24tr", state: "done" as const },
  { amount: "12tr", state: "upcoming" as const },
  { amount: "30tr", state: "upcoming" as const },
  { amount: "36tr", state: "upcoming" as const },
  { amount: "6tr", state: "upcoming" as const },
  { amount: "12tr", state: "upcoming" as const },
];

export const compareRows = [
    { label: "Initial payment", full: "100%", milestone: "20%" },
    { label: "Discount", full: "✓", milestone: "—" },
    { label: "Split payment", full: "—", milestone: "✓" },
    { label: "Pay after acceptance", full: "—", milestone: "✓" },
    { label: "Priority scheduling", full: "✓", milestone: "—" },
    { label: "Dashboard tracking", full: "✓", milestone: "✓" },
];
//
// export const compareRows = [
//     {
//         label: "Thanh toán ban đầu",
//         full: "100%",
//         milestone: "20%",
//     },
//     {
//         label: "Tiết kiệm chi phí",
//         full: "✓ Giảm 3–5%",
//         milestone: "—",
//     },
//     {
//         label: "Áp lực tài chính",
//         full: "Cao hơn",
//         milestone: "Thấp hơn",
//     },
//     {
//         label: "Linh hoạt thanh toán",
//         full: "Một lần",
//         milestone: "Theo 6 cột mốc",
//     },
//     {
//         label: "Kiểm soát chất lượng",
//         full: "Theo dõi Dashboard",
//         milestone: "Thanh toán sau nghiệm thu",
//     },
//     {
//         label: "Phù hợp với",
//         full: "Muốn nhanh & tiết kiệm",
//         milestone: "Muốn linh hoạt dòng tiền",
//     },
// ];