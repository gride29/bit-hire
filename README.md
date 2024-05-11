# BitHire

A job board application tailored for IT experts, based on Next.js and Spring Boot.

## Backend Setup

1. Navigate to the backend directory:

   `cd backend`

2. Start Docker containers

   `docker compose up`

3. Launch the Eureka Server

4. Start the Gateway

5. Run the Config Server

6. Initialize other services

Launch the following services one by one:

- auth-service
- user-service
- job-service
- notification-service
- file-storage-service

## Frontend Setup

1. Navigate to the frontend directory:

   `cd frontend`

2. Install dependencies

   `npm install`

3. Run the development server

   `npm run dev`
