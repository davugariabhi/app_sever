# App Server - Express MVC Project

This project follows the folder arrangement in the supplied image. It uses Express.js and Pug templates.

## Folder structure

```text
app_server_project/
├── app_server/
│   ├── controllers/
│   │   ├── homeController.js
│   │   └── userController.js
│   ├── models/
│   │   └── user.js
│   ├── routes/
│   │   ├── index.js
│   │   └── users.js
│   └── views/
│       ├── error.pug
│       ├── index.pug
│       ├── layout.pug
│       ├── new-user.pug
│       ├── user-details.pug
│       └── users.pug
├── bin/
│   └── www
├── public/
│   └── stylesheets/style.css
├── .gitignore
├── app.js
└── package.json
```

## Run the project

1. Install Node.js (LTS) if it is not already installed.
2. Open a terminal in this project folder.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the server:
   ```bash
   npm start
   ```
5. Open `http://localhost:3000` in your browser.

## Pages

- `/` - Home page
- `/users` - List users
- `/users/new` - Add a user
- `/users/1` - View a user's details

The sample user model stores data in memory. New users are available while the server is running; the data resets when the server restarts.
