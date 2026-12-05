 <div align="center">

# 📰 Newsvent

### Your space to discover, write, and share stories.

A community-driven publishing platform where people can explore ideas, publish articles, and share news, blogs, and event-related updates.

<br/>

[![Live Demo](https://img.shields.io/badge/🌐_Live_Demo-Visit_Newsvent-2563EB?style=for-the-badge)](https://newsvent.netlify.app)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)

<br/>

**Explore. Create. Connect.**

</div>

---

## ✨ About Newsvent

**Newsvent** is a full-stack blogging and content-publishing platform built using the MERN stack. It provides a space where users can discover articles, express their ideas, and share content with a wider community.

Whether it's technology, lifestyle, general topics, news, or updates about upcoming events, Newsvent allows anyone to create an account and publish content.

The platform brings together content discovery and community interaction through features such as article publishing, likes, bookmarks, and personalized user profiles.

## 📸 Preview

<!-- Replace the placeholder below with your externally hosted homepage screenshot URL. -->

<div align="center">

### Homepage

![Newsvent Homepage]((https://github.com/user-attachments/assets/31f4a6ff-8645-477c-8122-d31255846634))

*Explore the latest articles and discover content from the community.*

</div>

## 🚀 Features

| Feature | Description |
|---|---|
| 🔐 User Authentication | Register and log in to your account. |
| ✍️ Article Publishing | Create and publish articles using a rich-text editor. |
| 📝 Article Management | Edit and delete your own published articles. |
| 🔎 Content Discovery | Browse articles and search by title. |
| ↕️ Sorting | Sort articles by newest, oldest, and most liked. |
| ❤️ Likes | Like and unlike articles. |
| 🔖 Bookmarks | Save articles and access them later. |
| 👤 User Profiles | Manage profile information, avatar, bio, and social links. |
| 🖼️ Image Uploads | Add images to articles and profile pictures. |
| 🌗 Theme Support | Switch between light and dark themes. |
| 📱 Responsive Interface | Access the platform across different screen sizes. |
| 📩 Contact Form | Send messages through the contact form. |

## 🖥️ Screenshots

### 1. Explore Articles

<!-- Add a screenshot showing the article feed, cards, search and sorting controls. -->

![Explore Articles](https://github.com/user-attachments/assets/3afe41d0-e45b-483e-9393-1092d2c93a54)

### 2. Read an Article

<!-- Add a screenshot of an individual article page with its content and engagement options. -->

![Article Details](https://github.com/user-attachments/assets/0940f3f4-a302-4ab7-86a2-b616f129ff25)

### 3. Create and Publish

<!-- Add a screenshot of the article creation page and rich-text editor. -->

![Article Editor](https://github.com/user-attachments/assets/edf99391-e00e-44e1-b40b-73898596673e)

### 4. User Profile

<!-- Add a screenshot showing the user profile, bio and published articles. -->

![User Profile](https://github.com/user-attachments/assets/e830af16-5d1f-4a60-a176-31a8a955862f)

### 5. Saved Articles

<!-- Add a screenshot of the bookmarks/saved articles page. -->

![Saved Articles](https://github.com/user-attachments/assets/be04a92f-3091-47c6-a22c-56b9250d6d70)

## 🛠️ Tech Stack

**Frontend**
- React.js
- JavaScript
- React Router
- Tailwind CSS
- Axios
- React Quill
- Motion
- Lucide React

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- REST APIs
- bcrypt

**Additional Tools**
- Docker
- Docker Compose
- Jest
- React Testing Library
- Multer
- Sharp
- EmailJS

## 🏗️ Project Architecture

Newsvent follows a client-server architecture.

```text
                 ┌──────────────────────┐
                 │       User           │
                 └──────────┬───────────┘
                            │
                            ▼
                 ┌──────────────────────┐
                 │   React Frontend     │
                 │                      │
                 │  React Router        │
                 │  Components & Pages  │
                 │  Axios               │
                 └──────────┬───────────┘
                            │
                       REST APIs
                            │
                            ▼
                 ┌──────────────────────┐
                 │   Express Backend    │
                 │                      │
                 │  Authentication      │
                 │  Users & Articles    │
                 │  Likes & Bookmarks   │
                 │  Image Processing    │
                 └──────────┬───────────┘
                            │
                            ▼
                 ┌──────────────────────┐
                 │      MongoDB         │
                 │                      │
                 │  Users               │
                 │  Articles            │
                 │  Categories          │
                 └──────────────────────┘
```

## 📂 Project Structure

```text
Newsvent/
│
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   └── __tests__/
│   ├── package.json
│   └── Dockerfile
│
├── api/                    # Node.js / Express backend
│   ├── models/
│   ├── routes/
│   ├── index.js
│   ├── package.json
│   └── Dockerfile
│
├── docker-compose.yml
└── README.md
```

## ⚙️ Getting Started

Follow these steps to run Newsvent locally.

### Prerequisites

Make sure you have the following installed:

- Node.js and npm
- MongoDB database
- Git

### 1. Clone the repository

```bash
git clone https://github.com/AryaShewde/EventsAndNews-web.git
```

```bash
cd EventsAndNews-web
```

### 2. Set up the backend

```bash
cd api
npm install
```

Create a `.env` file inside the `api` directory and configure your MongoDB connection:

```env
MONGO_DB=your_mongodb_connection_string
```

Start the backend:

```bash
npm start
```

The backend runs on:

```text
http://localhost:5000
```

### 3. Set up the frontend

Open another terminal:

```bash
cd client
npm install
```

Start the React development server:

```bash
npm start
```

The frontend runs on:

```text
http://localhost:3000
```

**Note:** Make sure the frontend API configuration points to your locally running backend when developing locally. The application also uses EmailJS for its contact form, which requires its own configuration.

## 🌐 Live Deployment

Explore the deployed application:

**[https://newsvent.netlify.app](https://newsvent.netlify.app)**

## 👨‍💻 Author

**Arya Shewde**

Full-Stack & Frontend Developer

- GitHub: [@AryaShewde](https://github.com/AryaShewde)
- LinkedIn: [Arya Shewde](https://www.linkedin.com/in/arya-shewde/)

---

<div align="center">

### Built with ❤️ using the MERN Stack

**Newsvent — A place for every story.**

</div>
