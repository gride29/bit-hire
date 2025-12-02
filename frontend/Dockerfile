# Use a base image with Node to build the application
FROM node:20-alpine AS builder

# Set the working directory
WORKDIR /app

# Copy the package files for installing dependencies
COPY package*.json ./

# Download the project dependencies
RUN npm ci

# Set the environment variables for the Rapid API
ARG NEXT_PUBLIC_RAPID_API_URL
ENV NEXT_PUBLIC_RAPID_API_URL=$NEXT_PUBLIC_RAPID_API_URL

ARG NEXT_PUBLIC_RAPID_API_HOST
ENV NEXT_PUBLIC_RAPID_API_HOST=$NEXT_PUBLIC_RAPID_API_HOST

ARG NEXT_PUBLIC_RAPID_API_KEY
ENV NEXT_PUBLIC_RAPID_API_KEY=$NEXT_PUBLIC_RAPID_API_KEY

# Copy the application source code
COPY . .

# Build the application
RUN npm run build

# Use a lightweight Node image for the final image
FROM node:20-alpine AS runner

# Set the working directory
WORKDIR /app

# Copy the runtime files from the build stage
COPY --from=builder /app/next.config.js ./
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json

# Expose the application port
EXPOSE 3000

# Set the command to run the Next.js application
CMD ["npm", "start"]