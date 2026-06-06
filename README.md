# Blog App

A full-stack Blog Application built with React, Redux Toolkit, Appwrite, TinyMCE, and Tailwind CSS. Users can create accounts, log in, create blog posts, upload featured images, edit posts, and manage their content through a clean and responsive interface.

## Features

* User Authentication (Sign Up, Login, Logout)
* Protected Routes
* Create, Read, Update, Delete (CRUD) Blog Posts
* Rich Text Editor using TinyMCE
* Image Upload and Storage with Appwrite
* State Management using Redux Toolkit
* Responsive UI with Tailwind CSS
* React Router for Navigation
* Appwrite Backend Integration

## Tech Stack

### Frontend

* React.js
* React Router DOM
* Redux Toolkit
* React Hook Form
* Tailwind CSS
* TinyMCE Editor

### Backend & Services

* Appwrite Authentication
* Appwrite Database
* Appwrite Storage

## Project Structure

```bash
src/
├── appwrite/
│   ├── auth.js
│   └── config.js
│
├── components/
│   ├── Header/
│   ├── Footer/
│   ├── post-form/
│   ├── Button.jsx
│   ├── Input.jsx
│   ├── Login.jsx
│   ├── Signup.jsx
│   ├── PostCard.jsx
│   ├── RTE.jsx
│   └── index.js
│
├── pages/
│   ├── Home.jsx
│   ├── Login.jsx
│   ├── Signup.jsx
│   ├── AddPost.jsx
│   ├── EditPost.jsx
│   ├── Post.jsx
│   └── AllPosts.jsx
│
├── store/
│   ├── authSlice.js
│   └── store.js
│
├── conf/
│   └── conf.js
│
├── App.jsx
└── main.jsx
```

## Environment Variables

Create a `.env` file in the root directory and add:

```env
VITE_APPWRITE_URL=APPWRITE_ENDPOINT
VITE_APPWRITE_PROJECT_ID=PROJECT_ID
VITE_APPWRITE_DATABASE_ID=DATABASE_ID
VITE_APPWRITE_COLLECTION_ID=COLLECTION_ID
VITE_APPWRITE_BUCKET_ID=BUCKET_ID
VITE_TINYMCE_API_KEY=TINYMCE_API_KEY
```

## Installation

Clone the repository:

```bash
git clone https://github.com/tawhidtasin77/blog-app.git
```

Navigate to the project directory:

```bash
cd blog-app
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## Future Improvements

* Comments System
* User Profiles
* Search Functionality
* Categories & Tags
* Dark Mode
* Pagination
* Rich Media Support

## Learning Outcomes

This project demonstrates:

* Authentication Flow
* Redux Toolkit State Management
* Protected Routing
* Backend Integration with Appwrite
* File Upload Handling
* Form Validation
* Rich Text Editing
* CRUD Operations in React

## Author

Tawhid Islam Tasin

GitHub: https://github.com/tawhidtasin77
