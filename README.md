# 🚀 BitHire

A scalable job board application tailored for IT experts, with automated LeetCode style recruitment tasks, built using Next.js and Spring Boot.

<img src="./demo/landing_page.png" alt="Landing Page" style="border-radius: 10px;">

## 🏛️ Architecture

<img src="./demo/architecture_diagram_fixed.svg" alt="Architecture Diagram" style="border-radius: 10px;">

## ✨ Features

- **Browse Job Offers**: View available job listings.
- **Job Search and Sorting**: Search for jobs and sort results based on different criteria.
- **Employer Profiles**: View profiles of employers and companies.
- **Job Applications**: Apply for job offers directly through the platform.
- **User Profile Panel**: Manage your profile with sections for favorite job offers and submitted applications.
- **Recruiter Panel**: Manage published job offers and view candidate applications.
- **Recruitment Tasks**: Assign coding tasks (like LeetCode) to applicants, powered by Judge0 for remote code compilation and execution.
- **Salary Analysis**: Analyze salaries for similar job positions.
- **Job Posting**: Recruiters can publish job offers directly from their accounts.
- **Dark Mode / Light Mode**: Switch between dark and light themes for better user experience.

## 🛠 Technologies

- **Eureka Server**: Service discovery for microservices
- **Config Server**: Centralized configuration management
- **API Gateway**: Unified entry point for API requests
- **Kafka**: Message broker for asynchronous communication
- **Kubernetes**: Container orchestration for deployment and scaling
- **JWT**: JSON Web Tokens for secure authentication
- **OpenApi**: API documentation and client generation
- **Docker**: Containerization for consistent environments
- **OpenFeign**: Declarative REST client
- **Lombok**: Simplify Java code with annotations
- **Log4j2**: Logging framework for Java applications

## 🌟 Additional Features

- **Redis Cache**: Hosted on Upstash, used for fetching used time in recruitment task.
- **Judge0**: Handles remote code compilation and execution for recruitment tasks. Batch submissions against multiple test cases.
- **File Storage**: Separate microservice deployed in a container with persistent storage.
- **Kafka-UI**: Containerized Kafka UI for browsing Kafka contents.

## 🚢 Deployment

- **GKE Deployment**: The application is deployed on Google Kubernetes Engine (GKE) using `cloud-run.yml` and `kubernetes_deployment.yml`. This setup ensures high scalability, availability, and automated management of containerized applications.
- **Persistent Storage**: Ensures that data remains intact even if the container restarts or scales up/down.
- **Load Balancing**: Distributes incoming network traffic across multiple servers to ensure no single server bears too much load.
- **Automated Scaling**: Automatically adjusts the number of running containers based on the current load and performance metrics.
- **Monitoring & Logging**: Integrated solutions for tracking application performance, resource usage, and logging errors for quick troubleshooting.

# 🌐 Project Setup

## 📦 Backend Setup

1. Navigate to the backend directory:

   ```sh
   cd backend
   ```

2. Create the `.env` file and set the database password:

   ```sh
   cp .env.example .env
   ```

3. Start Docker containers:

   ```sh
   docker compose up
   ```

4. Set the environment variables for the services:

   ```sh
   export POSTGRES_PASSWORD=<your password>
   export JWT_SECRET=$(openssl rand -hex 32)
   ```

5. Start the services using IntelliJ IDEA in the following order:

- **eureka-server**
- **config-server**
- **gateway**

6. Start the remaining services:

- **auth-service**
- **user-service**
- **job-service**
- **notification-service**
- **file-storage**

## 🖥 Frontend Setup

1. Navigate to the frontend directory:

   ```sh
   cd frontend
   ```

2. Install dependencies:

   ```sh
   npm install
   ```

3. Run the development server:

   ```sh
   npm run dev
   ```

## 📸 Screenshots

<details>
  <summary style="margin-bottom: 10px;">Click to expand</summary>
  
  <img src="./demo/screenshot_bithire_1.png" alt="Screenshot of BitHire application" style="border-radius: 10px;">

  <hr>

  <img src="./demo/screenshot_bithire_2.png" alt="Screenshot of BitHire application" style="border-radius: 10px;">

  <hr>

  <img src="./demo/screenshot_bithire_3.png" alt="Screenshot of BitHire application" style="border-radius: 10px;">

  <hr>

  <img src="./demo/screenshot_bithire_4.png" alt="Screenshot of BitHire application" style="border-radius: 10px;">

  <hr>

  <img src="./demo/screenshot_bithire_5.png" alt="Screenshot of BitHire application" style="border-radius: 10px;">

  <hr>

  <img src="./demo/screenshot_bithire_6.png" alt="Screenshot of BitHire application" style="border-radius: 10px;">

  <hr>

  <img src="./demo/screenshot_bithire_7.png" alt="Screenshot of BitHire application" style="border-radius: 10px;">

  <hr>

  <img src="./demo/screenshot_bithire_8.png" alt="Screenshot of BitHire application" style="border-radius: 10px;">

  <hr>

  <img src="./demo/screenshot_bithire_9.png" alt="Screenshot of BitHire application" style="border-radius: 10px;">

  <hr>

  <img src="./demo/screenshot_bithire_10.png" alt="Screenshot of BitHire application" style="border-radius: 10px;">

  <hr>

  <img src="./demo/screenshot_bithire_11.png" alt="Screenshot of BitHire application" style="border-radius: 10px;">

  <hr>

  <img src="./demo/screenshot_bithire_12.png" alt="Screenshot of BitHire application" style="border-radius: 10px;">

  <hr>

  <img src="./demo/screenshot_bithire_13.png" alt="Screenshot of BitHire application" style="border-radius: 10px;">

  <hr>

  <img src="./demo/screenshot_bithire_14.png" alt="Screenshot of BitHire application" style="border-radius: 10px;">

  <hr>

  <img src="./demo/screenshot_bithire_15.png" alt="Screenshot of BitHire application" style="border-radius: 10px;">

  <hr>

  <img src="./demo/screenshot_bithire_16.png" alt="Screenshot of BitHire application" style="border-radius: 10px;">

  <hr>

  <img src="./demo/screenshot_bithire_17.png" alt="Screenshot of BitHire application" style="border-radius: 10px;">

</details>
