# 🧪 SauceDemo Playwright Automation Project

## 📌 Project Overview
This is an end-to-end UI automation testing project using **Playwright with JavaScript**.  
It automates real-world e-commerce workflows on the SauceDemo application.

---

## 🚀 Tech Stack
- Playwright
- JavaScript (Node.js)
- Page Object Model (POM)
- HTML Reporter

---

## 📂 Project Structure
pages/ → Page Object classes  
tests/ → Test cases  
playwright.config.js → Configuration file  

---

## 🧪 Test Scenarios

### Q1 - Locked User Login
- Validate locked user cannot login
- Verify error message

### Q2 - Standard User Flow
- Login
- Add products to cart
- Checkout process
- Verify order success message

### Q3 - Performance User Flow
- Login with performance user
- Sort products (Z to A)
- Select product dynamically
- Complete checkout flow

---

## ▶️ How to Run Project

```bash
npm install
npx playwright test
npx playwright show-report