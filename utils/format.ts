export const money = (value: number) =>
  new Intl.NumberFormat("en-US", {
    currency: "USD",
    style: "currency",
    maximumFractionDigits: 0,
  }).format(value);

export const maskPhone = (phone: string) => `•••• ••${phone.slice(-2)}`;
