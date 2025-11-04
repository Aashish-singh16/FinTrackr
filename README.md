# Smart Personal Finance Advisor (FinIntel)

A comprehensive full-stack web application designed to help users take control of their personal finances through intelligent tracking, budget management, and data visualization. This project was built as a Minor Project for the BCA curriculum.

![Dashboard Screenshot](httpsAsssignment-1-FinIntel/client/dashboard.html)
*(Optional: Replace the URL above with a link to a screenshot of your dashboard after you upload your project.)*

---

## ✨ Core Features

This application is a complete, end-to-end system that includes:

* **Secure User Authentication:** Full user registration and login system using secure password hashing (`bcrypt.js`) and JSON Web Tokens (JWT) for session management.
* **Personalized Dashboard:** A dynamic dashboard that greets the user by name (e.g., "Welcome, Aashish Kumar!") and serves as the central hub for all financial data.
* **Full Transaction Management (CRUD):**
    * **Create:** Users can add new transactions (description, amount, category).
    * **Read:** All transactions are displayed in a clean, real-time list, sorted by date.
    * **Update:** Users can edit existing transactions, which repopulates the main form.
    * **Delete:** Users can securely delete transactions with a confirmation prompt.
* **Intelligent Budget Management:**
    * Users can set a monthly budget.
    * A dynamic progress bar provides an immediate visual of spending against the budget.
    * The budget status (e.g., "$250 spent of $1000") updates in real-time as transactions are added or deleted.
* **Data Visualization:**
    * A dynamic **pie chart** (using Chart.js) displays a summary of spending by category for the current month.
    * The chart automatically updates whenever a transaction is modified, added, or deleted.
* **Automated Timestamping:** All transactions are automatically and accurately timestamped by the database upon creation.
* **Automated Email Alerts:** A backend cron job runs daily. If a user's spending exceeds 80% of their set budget, the system automatically sends a warning email using `Nodemailer`.

---

## 🛠️ Technology Stack

This project is built using a modern, robust, and scalable technology stack.

### **Frontend (Client)**
* **HTML5** (Semantic Structure)
* **Tailwind CSS** (for modern, utility-first styling)
* **Vanilla JavaScript (ES6+)** (for DOM manipulation and API calls)
* **Chart.js** (for data visualization)

### **Backend (Server)**
* **Node.js** (Runtime environment)
* **Express.js** (Web framework for building robust APIs)
* **PostgreSQL** (Relational database)
* **`pg` (node-postgres)** (PostgreSQL client for Node.js)
* **`jsonwebtoken` (JWT)** (For secure user authentication)
* **`bcrypt.js`** (For hashing user passwords)
* **`node-cron`** (For scheduling automated tasks like email alerts)
* **`nodemailer`** (For sending emails from the server)
* **`dotenv`** (For managing environment variables)

---

## 🚀 Setup and Installation

To run this project on your local machine, follow these steps:

### **Prerequisites**
* [Node.js](https://nodejs.org/en/) (which includes `npm`)
* [PostgreSQL](https://www.postgresql.org/download/) (and a database management tool like pgAdmin)

### **1. Database Setup**
1.  Open `psql` or your database GUI.
2.  Create a new database for the project.
    ```sql
    CREATE DATABASE finance_app;
    ```
3.  Connect to your new database and run the SQL script located in `database/schema.sql` to create the `users` and `transactions` tables.

### **2. Backend Setup**
1.  Navigate to the `server` directory:
    ```bash
    cd server
    ```
2.  Install all required dependencies:
    ```bash
    npm install
    ```
3.  Create a `.env` file in the `server` directory. This file stores your secret keys. Copy the contents of `.env.example` into it and fill in your details:
    ```.env
    # PostgreSQL Database Configuration
    DB_USER=your_postgres_user
    DB_HOST=localhost
    DB_DATABASE=finance_app
    DB_PASSWORD=your_postgres_password
    DB_PORT=5432
    
    # JSON Web Token Secret
    JWT_SECRET=a_very_long_and_random_secret_string
    
    # Email Configuration (for budget alerts)
    EMAIL_USER=your-gmail-address@gmail.com
    EMAIL_PASS=your-16-character-google-app-password
    ```
4.  Start the backend server:
    ```bash
    npm start
    ```
    The server will be running on `http://localhost:5000`.

### **3. Frontend Setup**
1.  Open a **new terminal** and navigate to the `client` directory:
    ```bash
    cd client
    ```
2.  There are no build steps. Simply open the `index.html` file in your favorite browser.
    * **Note:** You can also use a simple live-server extension in VS Code to serve the `client` folder.

You can now register a new user, log in, and use the application!

---

## 📄 License
This project is licensed under the MIT License.