// simple-portal-ui — page registry (all generated pages under /pages)
import { dashboardPages } from './dashboards.mjs';
import {
  ordersPage, productsPage, addProductPage, categoriesPage, createCategoryPage,
  customersPage, addCustomerPage, customerInfoPage, couponsPage, createCouponPage, emptyPages
} from './commerce.mjs';
import { inboxPage, knowledgeBasePage, articlePage } from './content.mjs';
import { settingsPage, settingsNotificationsPage, pricingPage } from './settings.mjs';
import { reportsPage } from './reports.mjs';
import { loginPage, registerPage, passwordResetPage, emailConfirmationPage, registrationCompletePage } from './auth.mjs';
import { modalsPage, uiCardsPage } from './showcase.mjs';
import { variationPages } from './variations.mjs';

export const pages = {
  ...dashboardPages,
  ...variationPages,
  'pages/orders.html': ordersPage(),
  'pages/products.html': productsPage(),
  'pages/add-product.html': addProductPage(),
  'pages/categories.html': categoriesPage(),
  'pages/create-category.html': createCategoryPage(),
  'pages/customers.html': customersPage(),
  'pages/add-customer.html': addCustomerPage(),
  'pages/customer-info.html': customerInfoPage(),
  'pages/coupons.html': couponsPage(),
  'pages/create-coupon.html': createCouponPage(),
  ...emptyPages(),
  'pages/inbox.html': inboxPage(),
  'pages/knowledge-base.html': knowledgeBasePage(),
  'pages/article.html': articlePage(),
  'pages/settings.html': settingsPage(),
  'pages/settings-notifications.html': settingsNotificationsPage(),
  'pages/pricing.html': pricingPage(),
  'pages/reports.html': reportsPage(),
  'pages/modals.html': modalsPage(),
  'pages/ui-cards.html': uiCardsPage(),
  'pages/auth/login.html': loginPage(),
  'pages/auth/register.html': registerPage(),
  'pages/auth/password-reset.html': passwordResetPage(),
  'pages/auth/email-confirmation.html': emailConfirmationPage(),
  'pages/auth/registration-complete.html': registrationCompletePage()
};
