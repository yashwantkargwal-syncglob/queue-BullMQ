# 🚀 Project Setup & Run Instructions

Follow the steps below to run this project successfully.

---

## 📦 Prerequisites

Make sure you have the following installed and running:

* **Node.js**
* **Docker**
* **Redis (via Docker)**

---

## ⚙️ Setup

1. Install dependencies:

```bash
npm install
```

---

## 🧱 Start Redis (Docker)

Ensure Redis is running in Docker on port **6379** in detached mode:

```bash
docker run -itd -p 6379:6379 redis
```

👉 Make sure:

* Redis container is running
* Port **6379** is available

---

## ▶️ Run the Application

You need to open **2 separate terminals** and run the following commands:

### Terminal 1 (Producer)

```bash
node producer.js
```

### Terminal 2 (Worker)

```bash
node worker.js
```

---

## ✅ Notes

* Ensure Redis is running before starting the application
* Both `producer.js` and `worker.js` must run simultaneously
* If Redis is not running, the app may fail to process jobs

---

## 🎯 You're Ready!

Now your producer will push jobs and the worker will process them 🚀
