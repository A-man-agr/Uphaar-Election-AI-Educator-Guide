# Stage 1: Build the React application
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies securely and cleanly
RUN npm install --legacy-peer-deps

# Copy the rest of the source files
COPY . .

# Accept API Key as a build argument
ARG VITE_GEMINI_API_KEY
# Set it as an environment variable for the build process
ENV VITE_GEMINI_API_KEY=$VITE_GEMINI_API_KEY

# Build the application for production
RUN npm run build

# Stage 2: Serve the app with Nginx
FROM nginx:alpine

# Remove default nginx static assets
RUN rm -rf /usr/share/nginx/html/*

# Copy the built assets from the builder stage
COPY --from=builder /app/dist /usr/share/nginx/html

# Copy custom Nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Cloud Run requirement: expose port 8080
EXPOSE 8080

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]
