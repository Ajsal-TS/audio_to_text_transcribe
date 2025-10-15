# Use official Node.js LTS image
FROM node:20-alpine

# Set working directory
WORKDIR /app

# Copy package.json and package-lock.json (if exists)
COPY package*.json ./

# Install dependencies
RUN npm install --omit=dev

# Copy all project files
COPY . .

# Expose port (Render uses $PORT env variable)
EXPOSE 3000

# Start the server
CMD ["node", "server.js"]
