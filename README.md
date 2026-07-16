# Error Handling Template for Node.js + JavaScript

A clean and scalable error handling architecture for Express applications using JavaScript.

---

## Features

- Custom error classes
- Centralized error middleware
- Inheritance-based architecture
- HTTP status code handling
- Production-ready backend structure

---

## Project Structure

```txt
.
│
├── errors/
│   ├── custom-api.js
│   ├── bad-request.js
│   ├── not-found.js
│   ├── unauthenticated.js
│   ├── unauthorized.js
│   └── index.js
│
├── middlewares/
│   └── error-handler.js
│
└── index.js
```

---

## Architecture Overview

```txt
Default Error Class (Built-in JS Error)
                ↓
         CustomAPIError
                ↓
 ┌──────────────┬──────────────┬──────────────┬──────────────┐
 │              │              │              │
BadRequest   NotFound   Unauthenticated   Unauthorized
```

All custom application errors inherit from `CustomAPIError`.

This allows the global middleware to identify and handle all operational errors in one place.

## Visual Architecture

![Error Architecture](./assets/error-architecture.png)

---

## Credits

Big thanks to John Smilga for these concepts I learned in his Node.js course:
https://www.udemy.com/course/nodejs-tutorial-and-projects-course/
