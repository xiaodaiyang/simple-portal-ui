// simple-portal-ui — sample data shared by the generated demo pages.

export const ORDERS = [
  { id: '#ORD-7841', customer: 'Jessica Smith', product: 'Men Grey Hoodie', date: '24.05.2026', amount: '$124.97', status: 'Paid', tone: 'success' },
  { id: '#ORD-7840', customer: 'Andrew Brown', product: 'Women Striped T-Shirt', date: '23.05.2026', amount: '$55.42', status: 'Pending', tone: 'neutral' },
  { id: '#ORD-7839', customer: 'Kevin Miller', product: 'Women White T-Shirt', date: '23.05.2026', amount: '$89.90', status: 'Paid', tone: 'success' },
  { id: '#ORD-7838', customer: 'Jack Wilson', product: 'Men White T-Shirt', date: '22.05.2026', amount: '$144.94', status: 'Pending', tone: 'neutral' },
  { id: '#ORD-7837', customer: 'Arthur Clark', product: 'Women Red T-Shirt', date: '22.05.2026', amount: '$70.52', status: 'Paid', tone: 'success' },
  { id: '#ORD-7836', customer: 'Sophia Davis', product: 'Men Grey Hoodie', date: '21.05.2026', amount: '$118.30', status: 'Shipped', tone: '' },
  { id: '#ORD-7835', customer: 'Olivia Martinez', product: 'Women Striped T-Shirt', date: '21.05.2026', amount: '$64.00', status: 'Paid', tone: 'success' },
  { id: '#ORD-7834', customer: 'Liam Anderson', product: 'Men White T-Shirt', date: '20.05.2026', amount: '$92.15', status: 'Failed', tone: 'danger' },
  { id: '#ORD-7833', customer: 'Emma Thompson', product: 'Women White T-Shirt', date: '20.05.2026', amount: '$79.99', status: 'Paid', tone: 'success' },
  { id: '#ORD-7832', customer: 'Noah Garcia', product: 'Women Red T-Shirt', date: '19.05.2026', amount: '$54.80', status: 'Pending', tone: 'neutral' },
  { id: '#ORD-7831', customer: 'Ava Robinson', product: 'Men Grey Hoodie', date: '19.05.2026', amount: '$109.99', status: 'Shipped', tone: '' },
  { id: '#ORD-7830', customer: 'Mark Lewis', product: 'Women Striped T-Shirt', date: '18.05.2026', amount: '$61.25', status: 'Paid', tone: 'success' },
  { id: '#ORD-7829', customer: 'Ella Walker', product: 'Men White T-Shirt', date: '18.05.2026', amount: '$85.40', status: 'Paid', tone: 'success' }
];

export const PRODUCTS = [
  { name: 'Men Grey Hoodie', sku: 'SP-HD-001', category: 'Men Clothes', price: '$49.90', stock: 204, units: 204, status: 'In Stock', tone: 'success', thumb: 0 },
  { name: 'Women Striped T-Shirt', sku: 'SP-TS-014', category: 'Women Clothes', price: '$34.90', stock: 155, units: 155, status: 'In Stock', tone: 'success', thumb: 1 },
  { name: 'Women White T-Shirt', sku: 'SP-TS-015', category: 'Women Clothes', price: '$40.90', stock: 120, units: 120, status: 'In Stock', tone: 'success', thumb: 2 },
  { name: 'Men White T-Shirt', sku: 'SP-TS-022', category: 'Men Clothes', price: '$49.90', stock: 86, units: 204, status: 'In Stock', tone: 'success', thumb: 3 },
  { name: 'Women Red T-Shirt', sku: 'SP-TS-031', category: 'Women Clothes', price: '$34.90', stock: 0, units: 155, status: 'Out of Stock', tone: 'danger', thumb: 4 },
  { name: 'Classic Blue Hoodie', sku: 'SP-HD-008', category: 'Men Clothes', price: '$59.90', stock: 42, units: 132, status: 'Low Stock', tone: 'warning', thumb: 5 },
  { name: 'Everyday Green Tee', sku: 'SP-TS-040', category: 'Unisex', price: '$29.90', stock: 178, units: 98, status: 'In Stock', tone: 'success', thumb: 6 },
  { name: 'Mustard Hoodie', sku: 'SP-HD-012', category: 'Women Clothes', price: '$54.90', stock: 64, units: 87, status: 'In Stock', tone: 'success', thumb: 7 },
  { name: 'Violet Graphic Tee', sku: 'SP-TS-047', category: 'Unisex', price: '$32.90', stock: 15, units: 76, status: 'Low Stock', tone: 'warning', thumb: 8 },
  { name: 'Charcoal Basic Tee', sku: 'SP-TS-052', category: 'Men Clothes', price: '$27.90', stock: 230, units: 70, status: 'In Stock', tone: 'success', thumb: 9 }
];

export const CUSTOMERS = [
  { name: 'Jessica Smith', email: 'jessica.smith@example.com', phone: '+1 (555) 014-2280', location: 'New York, USA', orders: 24, spent: '$2,480.50', tone: 'blue', joined: '12.01.2025' },
  { name: 'Andrew Brown', email: 'andrew.brown@example.com', phone: '+44 20 7946 0958', location: 'London, UK', orders: 18, spent: '$1,920.00', tone: 'green', joined: '03.02.2025' },
  { name: 'Kevin Miller', email: 'kevin.miller@example.com', phone: '+1 (555) 017-9032', location: 'Toronto, Canada', orders: 31, spent: '$3,145.20', tone: 'purple', joined: '21.11.2024' },
  { name: 'Jack Wilson', email: 'jack.wilson@example.com', phone: '+61 2 5550 1428', location: 'Sydney, Australia', orders: 9, spent: '$884.90', tone: 'yellow', joined: '09.03.2025' },
  { name: 'Arthur Clark', email: 'arthur.clark@example.com', phone: '+49 30 5550 1284', location: 'Berlin, Germany', orders: 14, spent: '$1,302.10', tone: 'red', joined: '17.04.2025' },
  { name: 'Sophia Davis', email: 'sophia.davis@example.com', phone: '+1 (555) 012-6640', location: 'Austin, USA', orders: 27, spent: '$2,760.00', tone: 'cyan', joined: '28.12.2024' },
  { name: 'Olivia Martinez', email: 'olivia.martinez@example.com', phone: '+34 91 555 0147', location: 'Madrid, Spain', orders: 11, spent: '$980.45', tone: 'green', joined: '06.05.2025' },
  { name: 'Liam Anderson', email: 'liam.anderson@example.com', phone: '+47 21 555 016', location: 'Oslo, Norway', orders: 6, spent: '$512.30', tone: 'blue', joined: '19.05.2025' },
  { name: 'Emma Thompson', email: 'emma.thompson@example.com', phone: '+1 (555) 011-3384', location: 'Seattle, USA', orders: 21, spent: '$2,044.80', tone: 'purple', joined: '02.09.2024' },
  { name: 'Noah Garcia', email: 'noah.garcia@example.com', phone: '+52 55 5550 1492', location: 'Mexico City, Mexico', orders: 8, spent: '$734.60', tone: 'yellow', joined: '25.02.2025' }
];

export const COUPONS = [
  { code: 'SUMMER25', desc: 'Summer sale — 25% off all clothing', type: 'Percentage', value: '25%', min: '$50.00', used: '412 / 1000', expires: '31.08.2026', status: 'Active', tone: 'success' },
  { code: 'WELCOME10', desc: 'First order discount for new customers', type: 'Percentage', value: '10%', min: '$20.00', used: '1284 / 2000', expires: '31.12.2026', status: 'Active', tone: 'success' },
  { code: 'FREESHIP', desc: 'Free standard shipping on any order', type: 'Free Shipping', value: 'Free', min: '$30.00', used: '640 / 1500', expires: '30.09.2026', status: 'Active', tone: 'success' },
  { code: 'FLAT15', desc: 'Flat $15 off orders over $100', type: 'Price Discount', value: '$15.00', min: '$100.00', used: '98 / 500', expires: '15.07.2026', status: 'Scheduled', tone: '' },
  { code: 'BLACKFRIDAY', desc: 'Black Friday doorbuster — 40% off', type: 'Percentage', value: '40%', min: '$80.00', used: '0 / 3000', expires: '27.11.2026', status: 'Scheduled', tone: '' },
  { code: 'SPRING20', desc: 'Spring collection promotion', type: 'Percentage', value: '20%', min: '$40.00', used: '860 / 1000', expires: '30.04.2026', status: 'Expired', tone: 'danger' },
  { code: 'VIP50', desc: 'Exclusive reward for VIP members', type: 'Price Discount', value: '$50.00', min: '$250.00', used: '64 / 200', expires: '31.10.2026', status: 'Active', tone: 'success' },
  { code: 'FREESHIP2', desc: 'Weekend shipping promotion', type: 'Free Shipping', value: 'Free', min: '$0.00', used: '300 / 300', expires: '01.06.2026', status: 'Expired', tone: 'danger' },
  { code: 'NEWYEAR', desc: 'New year clearance offer', type: 'Percentage', value: '15%', min: '$60.00', used: '512 / 800', expires: '31.01.2026', status: 'Expired', tone: 'danger' },
  { code: 'BUNDLE5', desc: 'Buy 3+ items and save $5', type: 'Price Discount', value: '$5.00', min: '$75.00', used: '205 / 600', expires: '31.12.2026', status: 'Active', tone: 'success' }
];

export const TRANSACTIONS = [
  { name: 'Jessica S.', date: '24.05.2026', amount: '$124.97', status: 'Paid', tone: 'success' },
  { name: 'Andrew S.', date: '23.05.2026', amount: '$55.42', status: 'Pending', tone: 'neutral' },
  { name: 'Kevin S.', date: '23.05.2026', amount: '$89.90', status: 'Paid', tone: 'success' },
  { name: 'Jack S.', date: '22.05.2026', amount: '$144.94', status: 'Pending', tone: 'neutral' },
  { name: 'Arthur S.', date: '22.05.2026', amount: '$70.52', status: 'Paid', tone: 'success' }
];

export const CATEGORIES = [
  { name: 'Women Clothes', count: 146, iconName: 'shirt' },
  { name: 'Men Clothes', count: 112, iconName: 'shirt' },
  { name: 'Accessories', count: 64, iconName: 'watch' },
  { name: 'Shoes', count: 58, iconName: 'shoe' },
  { name: 'Bags', count: 37, iconName: 'shopping-bag' },
  { name: 'Kids & Baby', count: 41, iconName: 'gift' },
  { name: 'Sportswear', count: 28, iconName: 'zap' },
  { name: 'Winter Wear', count: 22, iconName: 'cloud' },
  { name: 'Home & Living', count: 19, iconName: 'home' }
];
