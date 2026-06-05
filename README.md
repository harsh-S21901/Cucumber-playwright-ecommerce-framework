# 🛒 Cucumber Playwright E-Commerce Automation Framework

A robust End-to-End Test Automation Framework built using **Playwright**, **Cucumber BDD**, and **JavaScript** for testing e-commerce web applications.

This framework follows industry-standard automation practices including:

- Behavior Driven Development (BDD)
- Page Object Model (POM)
- Reusable Utilities
- Test Data Parameterization
---

## 🚀 Tech Stack

- Playwright
- Cucumber (BDD)
- JavaScript (Node.js)
- Page Object Model (POM)
- Git & GitHub

---

## 🎯 Features Automated

### User Authentication

- Login with valid credentials
- Login validation

### Product Management

- Search products
- Add products to cart
- Verify selected products

### Cart Validation

- Verify products added to cart
- Validate cart contents

### Checkout Process

- Proceed to checkout
- Fill shipping details
- Place order successfully

### Order Verification

- Verify order creation
- Validate order history

---

## 🧪 Sample BDD Scenario

```gherkin
Feature: E-Commerce Application

Scenario: Placing an Order

Given a login to Ecommerce application with "user@example.com" and "password"
When Add "Zara Coat 3" to Cart
Then Verify "Zara Coat 3" is displayed in the Cart
And Complete Checkout Process
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/harsh-S21901/Cucumber-playwright-ecommerce-framework.git
```

### Navigate to Project

```bash
cd Cucumber-playwright-ecommerce-framework
```

### Install Dependencies

```bash
npm install
```

### Install Playwright Browsers

```bash
npx playwright install
```

---

## ▶️ Execute Tests

Run all tests:

```bash
npx cucumber-js
```

Run specific feature:

```bash
npx cucumber-js features/auth.feature
```

Run with tags:

```bash
npx cucumber-js --tags "@validation"
```

---

## 🏗️ Framework Design Patterns

### Page Object Model (POM)

- Better maintainability
- Reusable page actions
- Separation of test logic and UI locators

### BDD with Cucumber

- Human-readable test scenarios
- Collaboration between QA, Developers, and Business teams
- Improved test documentation

---

## 📈 Future Enhancements

- CI/CD Integration with Jenkins/GitHub Actions
- Parallel Execution
- Allure Reporting
- API Testing Integration
- Docker Support

---

## 👨‍💻 Author

**Harsh Patel**

QA Automation Engineer

GitHub:
https://github.com/harsh-S21901

LinkedIn:
[(Add your LinkedIn profile URL here)
](https://www.linkedin.com/in/harsh-patel-9562bb220/)
---

## ⭐ Why This Project?

This framework demonstrates practical automation testing skills frequently used in industry:

- Playwright Automation
- Cucumber BDD
- JavaScript
- Gherkin
- Framework Design
- End-to-End Testing
- Automation Best Practices

If you found this project useful, feel free to ⭐ the repository.
