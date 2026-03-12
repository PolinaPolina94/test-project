export const formatPhoneNumber = (value: string) => {
  let digits = value.replace(/\D/g, "");

  digits = digits.substring(0, 10);

  if (digits.length > 7) {
    return `${digits.slice(0, 4)} ${digits.slice(4, 7)} ${digits.slice(7, 10)}`;
  } else if (digits.length > 4) {
    return `${digits.slice(0, 4)} ${digits.slice(4, 7)}`;
  }
  return digits;
};
