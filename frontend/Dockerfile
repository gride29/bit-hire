# Use a base image with Node to build the application
FROM node:20-alpine AS builder

# Set the working directory
WORKDIR /app

# Copy the package files for installing dependencies
COPY package*.json ./

# Download the project dependencies
RUN npm ci

# Copy the application source code
COPY . .

# Build the application
RUN npm run build

# Use a lightweight Node image for the final image
FROM node:20-alpine AS runner

# Set the working directory
WORKDIR /app

ENV NODE_ENV=production

# Copy the standalone build
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

# Expose the application port
EXPOSE 3000

# Set the command to run the Next.js application
CMD ["node", "server.js"]
