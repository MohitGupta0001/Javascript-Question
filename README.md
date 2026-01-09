# ⚡ JS Function Architect: The 4 Ways

![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow) ![License](https://img.shields.io/badge/License-MIT-blue) ![PRs](https://img.shields.io/badge/PRs-Welcome-green)

A comprehensive guide and code playground exploring the **4 distinct ways to define functions in JavaScript**. This repository serves as a reference for syntax, execution context (`this`), and hoisting rules, complete with interview-style challenges.

## 📚 Table of Contents
- [About](#about)
- [The 4 Function Types](#the-4-function-types)
- [The Challenge](#the-challenge)
- [Installation](#installation)

---

## 🧐 About
In JavaScript, not all functions are created equal. Depending on how you define them, they handle **hoisting** and the **`this` keyword** differently. This project breaks down:
1.  **Function Declarations**
2.  **Function Expressions**
3.  **Arrow Functions (ES6)**
4.  **Function Constructors**

---

## 💻 The 4 Function Types

### 1. Function Declaration
The traditional way. These are **hoisted**, meaning they can be called *before* they are defined in the file.
```javascript
console.log(greet('User')); // Works!

function greet(name) {
  return `Hello, ${name}!`;
}
