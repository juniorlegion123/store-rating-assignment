export const isValidEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export const isValidPassword = (password) =>
  password.length >= 8 &&
  password.length <= 16 &&
  /[A-Z]/.test(password) &&
  /[!@#$%^&*]/.test(password);

export const isValidName = (name) =>
  name.length >= 20 && name.length <= 60;

export const isValidAddress = (address) =>
  address.length <= 400;
