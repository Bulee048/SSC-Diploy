# Use Node 20 LTS lightweight image
FROM node:20-alpine

# Set working directory
WORKDIR /app

# Copy root package files
COPY package*.json ./
COPY backend/package*.json ./backend/
COPY frontend/package*.json ./frontend/

# Install dependencies for both frontend & backend
RUN npm install --prefix backend
RUN npm install --prefix frontend

# Copy all source files
COPY . .

# Build frontend static bundle
RUN npm run build --prefix frontend

# Expose backend port
EXPOSE 5000 5001 8080 10000

# Set environment to production
ENV NODE_ENV=production

# Start application
CMD ["npm", "start", "--prefix", "backend"]
