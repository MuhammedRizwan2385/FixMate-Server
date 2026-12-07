# 🔧 FixMate Server – REST API Backend

This is the backend for **FixMate**, a Mobile Repair Service Management System. It is a lightweight REST API built with [JSON Server](https://github.com/typicode/json-server) that stores customers, technicians, repairs and payments in a `db.json` file.

🔗 **Frontend Repository:** _add your frontend repo link here_
🔗 **Live API:** _add your deployed API URL here_

---

## 🛠️ Tech Stack

- Node.js
- JSON Server `0.17.4` (Express-based REST API)
- `db.json` as the data store

---

## 📁 Project Structure

```
fixmate-server/
├── db.json           # Database (customers, technicians, repairs, payments)
├── index.js          # Custom JSON Server setup
├── package.json
└── package-lock.json
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- npm

### Installation

```bash
git clone https://github.com/<your-username>/<your-server-repo-name>.git
cd <your-server-repo-name>
npm install
```

### Run the server

```bash
npm start
```

The server starts on **http://localhost:3000** by default. To use a different port, set the `PORT` environment variable:

```bash
PORT=4000 npm start
```

On Windows (PowerShell):

```powershell
$env:PORT=4000; npm start
```

---

## 📡 API Endpoints

Each resource supports the standard REST operations:

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/customers` | Get all customers |
| GET | `/customers/:id` | Get a single customer |
| POST | `/customers` | Add a new customer |
| PUT / PATCH | `/customers/:id` | Update a customer |
| DELETE | `/customers/:id` | Delete a customer |

The same pattern applies to:

- `/technicians`
- `/repairs`
- `/payments`

### Useful query examples

```
GET /repairs?status=Completed          # filter by field
GET /customers?q=emily                 # full-text search
GET /payments?_page=1&_limit=4         # pagination
GET /repairs?_sort=id&_order=desc      # sorting
```

---

## 🗂️ Data Model

**customers**
```json
{ "id": 1, "name": "emily", "phone": "8282826464", "email": "emily@gmail.com", "address": "emily apartment" }
```

**technicians**
```json
{ "id": 1, "name": "suhail", "phone": "9544001663", "email": "suhail@gmail.com", "specialization": "Hardware Repair", "availability": "Available" }
```

**repairs**
```json
{ "id": 1, "customer": "11", "technicianId": "1", "brand": "Apple", "model": "17 pro", "description": "display damage", "cost": "15000", "status": "Completed" }
```

**payments**
```json
{ "id": 1, "repairId": "1", "amount": 35000, "paymentDate": "2026-12-07", "paymentMethod": "Card", "status": "Pending" }
```

| Field | Allowed values |
|-------|----------------|
| Repair `status` | Received, Diagnosing, Waiting for Approval, Repairing, Completed, Delivered |
| Technician `availability` | Available, Busy, Unavailable |
| Payment `paymentMethod` | Cash, UPI, Card |
| Payment `status` | Paid, Pending |

---

## ☁️ Deploying on Render

1. Push this repository to GitHub.
2. On [Render](https://render.com), create a new **Web Service** and connect the repo.
3. Use these settings:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
4. Deploy. Render sets the `PORT` variable automatically, which `index.js` already reads.
5. Copy the generated URL (for example `https://fixmate-server.onrender.com`) and use it as the API base URL in the frontend.

> ⚠️ **Note:** On Render's free tier the server sleeps after inactivity (the first request can be slow) and the filesystem is not permanent, so changes written to `db.json` may reset when the service restarts or redeploys. For permanent data, move to a real database such as MongoDB or PostgreSQL.

---

## 🔮 Future Improvements

- Migrate to a real database (MongoDB / PostgreSQL)
- Add authentication for admin access
- Input validation on the server side

---

## 👤 Author

**Rizwan**
B.Tech CSE (Honours in AI & ML), TKM Institute of Technology, Kollam, Kerala

---

## 📄 License

This project is licensed under the ISC License.
