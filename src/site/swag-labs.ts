/**
 * Stable selectors for https://www.saucedemo.com/ (Swag Labs).
 */
export const SwagLabs = {
  login: {
    username: '[data-test="username"]',
    password: '[data-test="password"]',
    submit: '[data-test="login-button"]',
    error: '[data-test="error"]',
  },
  inventory: {
    container: '[data-test="inventory-container"]',
    title: '.title',
    itemName: (name: string) => `.inventory_item_name:has-text("${name}")`,
    addToCartForItem: (name: string) =>
      `.inventory_item:has(.inventory_item_name:has-text("${name}")) button[data-test^="add-to-cart"]`,
    removeForItem: (name: string) =>
      `.inventory_item:has(.inventory_item_name:has-text("${name}")) button[data-test^="remove"]`,
  },
  header: {
    cartLink: '[data-test="shopping-cart-link"]',
    cartBadge: '[data-test="shopping-cart-badge"]',
    menuButton: '#react-burger-menu-btn',
    logoutLink: '#logout_sidebar_link',
  },
  cart: {
    container: '[data-test="cart-contents-container"]',
    item: (name: string) => `.cart_item:has(.inventory_item_name:has-text("${name}"))`,
    remove: (name: string) =>
      `.cart_item:has(.inventory_item_name:has-text("${name}")) button[data-test^="remove"]`,
    checkout: '[data-test="checkout"]',
  },
  checkout: {
    firstName: '[data-test="firstName"]',
    lastName: '[data-test="lastName"]',
    postalCode: '[data-test="postalCode"]',
    continue: '[data-test="continue"]',
    finish: '[data-test="finish"]',
    completeHeader: '[data-test="complete-header"]',
  },
} as const;

export const StandardUser = {
  username: 'standard_user',
  password: 'secret_sauce',
} as const;
