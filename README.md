# Backend Project

A Node.js backend application built with **Express.js** and **MongoDB** using **Mongoose**.

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv
- Nodemon

## Project Structure

```text
backend/
├── public/
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   ├── main.js
│   └── server.js
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/MahboubehShoubi/backend-divar-project
cd divar-project
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the root directory based on `.env.example`.

Configure your environment variables:

```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/my_backend
```

### 4. Run the project

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

## Environment Variables

| Variable | Description |
|---|---|
| PORT | Server port |
| MONGO_URI | MongoDB connection string |

## Notes

- Make sure MongoDB is running before starting the application.
- The `.env` file is excluded from version control.
- Never commit sensitive information or database credentials.

## License

This project is currently for learning and development purposes.