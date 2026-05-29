# NexFard

```text
 _  _             ___              _ 
| \| | ___ __ __| __|__ _ _ _  __| |
| .` |/ -_)\ \ /| _|/ _` | '_|/ _` |
|_|\_|\___|/_\_\|_| \__,_|_|  \__,_|

─────────────────────────────────────────
🚀 Engine Status: ONLINE
🌐 Gateway Port : 9999
📂 Drop-zone     : ./db/
─────────────────────────────────────────
```

NexFard is a lightweight, isolated development gateway designed to manage dynamic multi-tenant mock data streams.

Built on top of Express and TypeScript, it allows frontend engineers to prototype complex multi-tenant workflows locally without setting up heavy databases or managing backend boilerplate.

Simply drop your data structures into the localized storage layer, and NexFard provisions instantly hot-reloaded REST API endpoints matching your folder architecture.

---

# The Core Concept

When building enterprise applications (like multi-tenant dashboards or progressive tracking tools), hardcoding static mock data directly inside frontend components degrades code architecture.

NexFard acts as a localized proxy engine that separates your frontend business logic from mock data persistence.

* **Parent Router** → Serves as the central engine core.
* **Drop-zone Storage (`/db`)** → Individual JSON profile structures dynamically mounted and hot-reloaded by the gateway proxy on launch.

---

# Stack Architecture

| Layer                 | Technology          |
| --------------------- | ------------------- |
| Runtime & Compiler    | TypeScript, ts-node |
| Server Framework      | Express, Node.js    |
| Mock Core Engine      | json-server         |
| Real-time Engine Logs | picocolors          |

---

# Local Setup

## Prerequisites

Ensure you have the following installed:

* Node.js
* npm

---

## Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/FardinCodezzi1/nexfard.git
cd nexfard
npm install
```

---

# Running the Gateway

Boot up the local engine core:

```bash
npm start
```

---

# Working with the Engine

The gateway builds API endpoints automatically based on the filenames inside your database folder.

---

## Step 1: Add a Database Profile

Navigate to the root `./db/` directory and create a new JSON file.

Example:

```text
./db/test.json
```

---

# ⚠️ Critical Precautions & JSON Formatting Rules

To prevent the TypeScript routing engine or `json-server` from throwing unhandled compilation exceptions, your data files must follow these rules.

---

## 1. Root Must Be a JSON Object (NOT an Array)

The database engine expects a top-level object containing named keys representing resource collections.

### ❌ Incorrect

```json
[
  { "id": 1, "name": "Mechanical Keyboard" }
]
```

### ✅ Correct

```json
{
  "products": [
    {
      "id": 1,
      "name": "Mechanical Keyboard",
      "price": 89.99
    }
  ]
}
```

---

## 2. Double Quotes Only

Raw JSON strictly requires double quotes (`"`):

* Keys must use double quotes
* String values must use double quotes

Single quotes will break parsing.

---

# Step 2: Accessing Your API

Once your JSON file is saved inside the `./db/` directory, NexFard instantly mounts it under the global `/api/` routing proxy.

---

## Route Convention

```text
http://localhost:9999/api/{filename}/{collectionName}
```

---

## Example Endpoint

Using the `test.json` example above:

```http
GET http://localhost:9999/api/test/products
```

---

## Example Frontend Fetch Call

```javascript
fetch('http://localhost:9999/api/test/products')
  .then(response => response.json())
  .then(data => console.log('NexFard Live Payload:', data))
  .catch(err => console.error('Gateway Connection Error:', err));
```

---

# Real-time Terminal Tracking

Whenever your frontend app dispatches requests, NexFard prints live HTTP execution signatures directly in the terminal with dynamic color-coded logs.

Example:

```text
🔄 [Hot-Reload] Mounted profile: /api/test
[12:15:34 PM] GET /api/test/products ➔ Status: 200
```

---

# Features

* ⚡ Instant hot-reloaded mock APIs
* 🧩 Dynamic multi-tenant route mounting
* 📂 File-based JSON storage
* 🚀 Zero database setup
* 🔥 Lightweight local development engine
* 🧠 Frontend-first workflow support
* 🎯 Automatic REST endpoint generation
* 📡 Real-time request logging

---

# Project Structure

```text
nexfard/
│
├── db/
│   ├── .gitkeep
│   └── test.json
│
├── node_modules/
│
├── src/
│   ├── config/
│   │   └── environment.ts
│   │
│   ├── middleware/
│   │   └── cors.ts
│   │
│   ├── routes/
│   │   └── gateway.ts
│   │
│   ├── services/
│   │   ├── databaseEngine.ts
│   │   └── logger.ts
│   │
│   ├── app.ts
│   └── declarations.d.ts
│
├── .gitignore
├── package-lock.json
├── package.json
├── README.md
└── tsconfig.json
```

---

# Future Vision

NexFard is designed as a universal frontend development gateway capable of evolving into:

* Multi-project mock orchestration
* Shared mock environments
* Live schema generation
* Role-based mock profiles
* Dynamic response simulation
* Artificial latency injection
* WebSocket event mocking

---

# Status

NexFard is currently under active development and evolving as a universal frontend mock gateway for rapid enterprise prototyping workflows.
