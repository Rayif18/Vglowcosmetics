const inr = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

/** 1499 -> "₹1,499" */
export const formatINR = (amount: number) => `₹${inr.format(amount)}`;
