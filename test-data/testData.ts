export const users = {
  standard: 'standard_user',
  lockedOut: 'locked_out_user',
  password: 'secret_sauce',
} as const;

export const products = {
  backpack: {
    name: 'Sauce Labs Backpack',
    id: 'sauce-labs-backpack',
    price: 29.99,
  },
  bikeLight: {
    name: 'Sauce Labs Bike Light',
    id: 'sauce-labs-bike-light',
    price: 9.99,
  },
} as const;

export const customer = {
  firstName: 'John',
  lastName: 'Doe',
  postalCode: '12345',
} as const;

export const TAX_RATE = 0.08;

export const messages = {
  lockedOut: 'Epic sadface: Sorry, this user has been locked out.',
  orderComplete: 'Thank you for your order!',
} as const;