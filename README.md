# Reno Assissment


### This is a full-stack web application built with Next.js for both frontend and backend, using MySQL as the database and Prisma as the ORM.

## Table of Contents

Technologies Used

Features

Setup and Installation

Database Configuration

Running the Application

Folder Structure

Contributing

License

Technologies Used

Frontend & Backend: Next.js

Database: MySQL

ORM: Prisma

Other Libraries: multer, lucide-react, React-router-form

## Features

Full-stack Next.js application

CRUD operations with MySQL using Prisma

API routes handled in Next.js backend

Responsive UI 


### Setup and Installation

Clone the repository

git clone (https://github.com/kaushalji451/renoassiss.git)
cd renoassissments


### Install dependencies

pnpm install


### Setup environment variables

Create a .env file in the root directory:

DATABASE_URL="mysql://USER:PASSWORD@HOST:PORT/DATABASE_NAME"


Replace USER, PASSWORD, HOST, PORT, and DATABASE_NAME with your MySQL credentials.

###Database Configuration

Initialize Prisma

npx prisma generate


Run migrations

npx prisma migrate dev --name init


This will create the necessary tables in your MySQL database based on your Prisma schema.

Optional: Seed database

If you have a prisma/seed.js or seed.ts, run:

npm run seed

Running the Application

Start the development server:

npm run dev


### The app will be available at: http://localhost:3000

### Folder Structure
/prisma
  schema.prisma        # Prisma schema
/pages
  api/                 # API routes
  index.js             # Homepage
/components            # React components
/styles                # CSS / Tailwind files

### Contributing

Fork the repository

Create a new branch: git checkout -b feature-name

Make your changes

Commit your changes: git commit -m 'Add new feature'

Push to the branch: git push origin feature-name

Open a Pull Request

### License

This project is licensed under the MIT License - see the LICENSE
 file for details.