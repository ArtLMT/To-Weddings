export const selectedPackage = {
  name: "Rustic Craft Village",
  total: "120,000,000 VND",
};

export const fullOption = {
  icon: "🛡️",
  title: "Pay in full",
  subtitle: "Simple, one-time payment",
  price: "120,000,000 VND",
  priceNote: "100% payment upon contract signing",
    benefits: [
        "Save 3-5% on total cost",
        "Only one single payment",
        "Deploy immediately after payment confirmation",
        "Priority scheduling with partner villages",
        "Full tracking of progress and transparent costs",
    ],
  barLabel: "Pay in full — 120,000,000 VND upon contract signing",
};

export const milestoneOption = {
  icon: "📊",
  title: "Pay by milestones",
  subtitle: "Money only moves when work is done",
  price: "120,000,000 VND",
  priceNote: "divided into 6 acceptance milestones",
    benefits: [
        "20% deposit upon contract signing",
        "Only pay after each acceptance",
        "Reduce financial pressure by splitting costs",
        "Retain 10% until final handover",
        "Transparent cost and progress tracking",
    ],
  barLabel: "Pay by milestones — 24,000,000 VND deposit",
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