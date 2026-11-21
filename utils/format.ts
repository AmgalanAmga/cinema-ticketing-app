export const money = (value: number) =>
  new Intl.NumberFormat("mn-MN", {
    currency: "MNT",
    style: "currency",
    maximumFractionDigits: 0,
  }).format(value);
