# Student Result System

A modern, responsive, and secure full-stack web application built using the MERN stack (MongoDB, Express.js, React, Node.js). This system allows administrators to manage student records and results through a comprehensive Admin Panel with full CRUD functionality, presented in a sleek, dark-themed UI powered by Tailwind CSS and Framer Motion.

## Features

*   **Modern UI/UX:** A visually appealing dark-themed interface built with Tailwind CSS.
*   **Smooth Animations:** Fluid state transitions and micro-animations implemented using Framer Motion.
*   **Admin Dashboard:** Complete CRUD (Create, Read, Update, Delete) capabilities to manage student records efficiently.
*   **Interactive Data Visualization:** Charts and graphs for visualizing student performance metrics (Chart.js).
*   **Robust Backend:** Built with Express.js and Node.js, utilizing Mongoose for flexible and schema-based interactions with MongoDB.
*   **Dynamic Database Connection:** Configured to easily switch between local development databases and cloud-hosted production databases (like MongoDB Atlas) via environment variables.

## Tech Stack

### Frontend
*   React.js
*   Tailwind CSS (Styling)
*   Framer Motion (Animations)
*   Lucide React (Icons)
*   Chart.js & react-chartjs-2 (Data Visualization)
*   Axios (HTTP requests)
*   React Router DOM (Routing)

### Backend
*   Node.js
*   Express.js
*   MongoDB & Mongoose
*   JSON Web Tokens (JWT) & bcryptjs (Authentication/Security)
*   dotenv (Environment variable management)

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

Ensure you have the following installed on your machine:
*   [Node.js](https://nodejs.org/) (v14 or higher recommended)
*   [MongoDB](https://www.mongodb.com/) (Local instance or a MongoDB Atlas account)

### Installation & Setup

1.  **Clone the repository** (if applicable):
    ```bash
    git clone <your-repository-url>
    cd student_result_system
    ```

2.  **Setup Backend:**
    *   Navigate to the backend directory:
        ```bash
        cd backend
        ```
    *   Install dependencies:
        ```bash
        npm install
        ```
    *   Create a `.env` file in the `backend` directory and add your MongoDB connection string (and any other necessary secrets like JWT secret):
        ```env
        MONGO_URI=mongodb://localhost:27017/student_result_system
        PORT=5000
        ```
    *   Start the backend server:
        ```bash
        node server.js
        ```
        *(The server should now be running on port 5000)*

3.  **Setup Frontend:**
    *   Open a new terminal window/tab and navigate to the frontend directory from the project root:
        ```bash
        cd frontend
        ```
    *   Install dependencies:
        ```bash
        npm install
        ```
    *   Start the React development server:
        ```bash
        npm start
        ```
        *(The frontend application should now be accessible at http://localhost:3000)*

## Project Structure

```
student_result_system/
├── backend/            # Express.js backend API
│   ├── routes/         # API routes definition
│   ├── package.json
│   └── server.js       # Entry point for backend
└── frontend/           # React frontend application
    ├── public/
    ├── src/            # React components, pages, and assets
    └── package.json
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
