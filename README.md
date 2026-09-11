# 💬 MERN Stack Chat Application

A real-time chat application built using the **MERN Stack** with **Socket.IO** for instant, bidirectional communication between users.

The application allows users to create accounts, log in securely, find other users, and communicate through real-time messaging. Socket.IO is used to provide instant message delivery and real-time online/offline user status.

## 🚀 Features

* 🔐 User Registration & Login
* 💬 Real-time one-to-one messaging
* ⚡ Instant message delivery using Socket.IO
* 🟢 Online/Offline user status
* 👤 User search and chat selection
* 🔑 Authentication and protected routes
* 🖼️ Profile image support
* ☁️ Cloudinary integration for image uploads
* 📱 Responsive user interface
* 🗄️ MongoDB database for storing users and messages

## 🛠️ Technologies Used

### Frontend

* React.js
* JavaScript
* HTML5
* CSS / Tailwind CSS

### Backend

* Node.js
* Express.js
* Socket.IO

### Database & Services

* MongoDB
* Mongoose
* Cloudinary

## 🏗️ Project Architecture

The application follows a client-server architecture:

**React Client → Express/Node.js Server → MongoDB**

Socket.IO establishes a real-time connection between the client and server to enable instant communication and online user tracking.

## ⚙️ How to Run

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd <project-folder>
```

### 2. Install dependencies

For the client:

```bash
cd client
npm install
```

For the server:

```bash
cd server
npm install
```

### 3. Configure environment variables

Create a `.env` file in the server directory and add the required environment variables such as:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

### 4. Start the application

Start the backend:

```bash
npm run dev
```

Start the frontend:

```bash
npm run dev
```

## 🎯 Learning Outcomes

Through this project, I gained practical experience in:

* Building a full-stack application using MERN
* Implementing real-time communication with Socket.IO
* Managing authentication and user sessions
* Working with MongoDB and Mongoose
* Building REST APIs with Express.js
* Managing React state and context
* Integrating third-party services such as Cloudinary
* Handling client-server communication in real-time

## 📌 Future Improvements

* Group chat functionality
* Message read receipts
* Typing indicators
* Message notifications
* Message deletion and editing
* Voice and video calling
* Message reactions

## 👨‍💻 Author

**Zaheer Ahmed**

Built as a full-stack project to strengthen my skills in **MERN Stack development, real-time communication, and backend development**.
