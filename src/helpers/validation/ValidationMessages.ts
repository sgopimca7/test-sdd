export const ValidationMessages = {
  required: "This field is required",

  unique: "This value already exists",

  invalidEmail: "Invalid email format",
  invalidPhone: "Enter a valid phone No",

  invalidGST: "Invalid GST No",
  invalidPAN: "Invalid PAN No",
  invalidTAN: "Invalid TAN No",

  financialYearRange: "Date should be within the selected Financial Year",

  invalidDate: "Invalid date",
  futureDateNotAllowed: "Future dates are not allowed",
  pastDateNotAllowed: "Past dates are not allowed",

  alphabetsOnly: "Only alphabets are allowed",
  numbersOnly: "Only numbers are allowed",
  alphaNumericOnly: "Only alphanumeric characters are allowed",

  maxMenu: "Select at least one menu",

  minLength: (length: number) => `Minimum ${length} characters required`,

  maxLength: (length: number) => `Maximum ${length} characters allowed`,

  exactLength: (length: number) => `Must be exactly ${length} characters`,

  minValue: (value: number) => `Minimum value should be ${value}`,

  maxValue: (value: number) => `Maximum value should be ${value}`,

  exactDate: (startDate: any, endDate: any) =>
    `Select a date between ${startDate} and ${endDate}`,

  minDate: (date: any) => `Date must be on or after ${date}`,

  maxDate: (date: any) => `Date must be on or before ${date}`,
};
