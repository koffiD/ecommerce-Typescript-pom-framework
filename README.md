# 🛒 E-Commerce Playwright POM Framework (TypeScript)

## 📌 Overview
This project is a **UI test automation framework** built using:

- :contentReference[oaicite:1]{index=1}
- :contentReference[oaicite:2]{index=2}
- Page Object Model (POM) Design Pattern

It automates end-to-end test scenarios for an e-commerce web application including:

- User login
- Product browsing
- Add to cart
- Wishlist functionality
- Checkout flow
- Affiliate account workflows

---

## 🏗️ Framework Architecture

This framework follows the **Page Object Model (POM)** design pattern to improve:

- Maintainability
- Reusability
- Scalability
- Clean separation of test logic and page objects

### 📁 Project Structure
```
ecommerce-playwright-pom-framework-typescript/
│
├── pages/              # Page Object classes
├── tests/              # Test specs
├── utils/              # Helper utilities
├── playwright.config.ts
├── package.json
└── README.md
```

---

## 🚀 Installation

### 1. Clone the repository
```bash
git clone https://github.com/your-username/ecommerce-playwright-pom-framework-typescript.git
cd ecommerce-playwright-pom-framework-typescript
```

### 2. Install dependencies
```bash
npm install
```

### 3. Install Playwright browsers
```bash
npx playwright install
```

---

## ▶️ Running Tests

### Run all tests
```bash
npx playwright test
```

### Run tests in headed mode
```bash
npx playwright test --headed
```

### Run a specific test
```bash
npx playwright test tests/TC03_AddToCart.spec.ts
```

### Run by tags
```bash
npx playwright test --grep @regression
npx playwright test --grep @sanity
```

---

## 📊 Test Reports

Generate and view HTML report:
```bash
npx playwright show-report
```

---

## 🧪 Features

- Page Object Model architecture
- Cross-browser testing (Chromium, Firefox, WebKit)
- Reusable components
- Data-driven test capability
- Built-in assertions with Playwright
- Tagged test execution (@sanity, @regression)
- HTML reporting

---

## 📌 Example Test Scenarios

- User login validation
- Add product to cart
- Wishlist functionality
- Checkout flow completion
- Affiliate account creation

---

## 🔧 Future Improvements

- CI/CD integration with Jenkins / GitHub Actions
- API testing integration
- Parallel execution optimization
- Docker support for test execution
- Test data externalization (JSON/Excel)

---

## 👨‍💻 Author
Koffi Assiehuie  
QA Automation Engineer | Playwright | TypeScript

