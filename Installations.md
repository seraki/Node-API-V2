# NODEJS SERVER

## Install nodejs

## Instal json Packages/node_modules

- npm intall -y

## Install Express

- npmjs.com express
- npm i express
- It instals node modules

## How to run the project

- node server.js/npm run serve

## Use PostMan or Insomnia to test your URLS

## Link your project to github

- create file in project .gitignore,to ignore node modules to not be commited to github

## Install Nodemon

- Nodemon helps the project to hot reload when changes happen without you running the project again
- npm i nodemon -D
- nodemon is used to run the node server js
- "dev": "nodemon server.js">in package.json

## Install Mongoose

- npm.com/mongoose
- npm i mongoose
- mongoose is used to connect to the mongoDB
- create cluster
- choose a nodejs driver
- connect IP address

## MongoDB connection string

- npm i dotenv
- Store this in a `.env` file (never commit it), not in source code:
  - MONGODB_URI=mongodb+srv://Mmabatho:<password>@cluster0.c6xcbks.mongodb.net/react_crud1?retryWrites=true&w=majority
- replace `<password>` with the real password (check/reset it in Atlas under Database Access)
- `react_crud1` is the database name and goes in the path before the `?`, not as a query parameter

## Refactor and Deployment-MVC in Node.js

- start from productController,productRoutes, then to the server.js
- 1,for logic.2,for routes.3,for connecting to database

## Install express-async-handler for the API logic

## Install Cors(cross-side origin),allows frontend and backend to connect

- set up cors policy at the backend to allow front end to connect

## Deployment of the Project

- from computer,Github,to render.com

## Adding code to a Github repository

- git init
- git add .
- git commit -m "finish node api version 2"
- git remote add origin https://github.com/seraki/Node-API-V2.git
