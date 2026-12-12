# Taskify

A full-stack task management application built with React, TypeScript, Node.js, Express, and MySQL. Taskify allows users to securely register, log in, and manage their daily tasks with varying priorities and statuses.

<p align="center">
  <img src="./assets/demo.gif" alt="Taskify Demo" width="750" />
</p>

## Features

- **Secure User Authentication:** Registration and login functionality using hashed passwords (bcrypt) and httpOnly JSON Web Tokens (JWT).
- **Task Management:** Create, read, update, and delete (CRUD) tasks.
- **Categorization:** Track tasks by status (`Yet to Start`, `In Progress`, `Completed`).
- **Prioritization:** Assign priority levels to tasks (`Low`, `Medium`, `High`) with visual color-coding.
- **Responsive UI:** Styled cleanly using Tailwind CSS.

## Tech Stack

- **Frontend:** React, TypeScript, Tailwind CSS, Axios
- **Backend:** Node.js, Express.js
- **Database:** MySQL (`mysql2`)
- **Security:** bcryptjs (password hashing), jsonwebtoken (auth), cookie-parser
- **Deployment:** Vercel (Frontend), Render (Backend), TiDB Cloud (Database)

## Setting up on local machine

Follow these instructions to get a copy of the project up and running on your local machine.

### Prerequisites

- Node.js (v18+ recommended)
- MySQL Server (v8.0+ recommended)

### Installation

1. **Clone the repository:**

   ```bash
   git clone https://github.com/debasmita2255/Taskify-mysql-ts.git
   ```

2. **Set up the MySQL Database:**
   Open `server/schema.sql` in MySQL Workbench and execute it to create the `taskify` database and tables (or run it in PowerShell):

   ```powershell
   Get-Content server/schema.sql | mysql -u root -p
   ```

3. **Install Backend Dependencies:**
   Navigate into the server folder and install packages:

   ```bash
   cd Taskify-mysql-ts/server
   npm install
   ```

4. **Install Frontend Dependencies:**
   Open a new terminal, navigate to the client folder, and install packages:

   ```bash
   cd Taskify-mysql-ts/client
   npm install
   ```

5. **Environment Variables:**
   You will need to create two separate `.env` files, one for the backend and one for the frontend.

   **Backend (`server/.env`):**
   Create a `.env` file in your `server` folder and add your specific configuration:

   ```env
   PORT=1000
   DB_HOST=localhost
   DB_PORT=3306
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_NAME=taskify
   JWT_SECRET=your_super_secret_key
   FRONTEND_URL=http://localhost:5173
   ```

   **Frontend (`client/.env`):**
   Create a `.env` file in your `client` folder to connect to your backend API:

   ```env
   VITE_BACKEND_URL=http://localhost:1000/api/v1
   ```

6. **Run the Application:**
   Start the backend (from the `server` folder):

   ```bash
   npm run dev
   ```

   Start the frontend (from the `client` folder):

   ```bash
   npm run dev
   ```
