const amountFormat = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });

export const money = (value: number) => `₮\u00a0${amountFormat.format(value)}`;
