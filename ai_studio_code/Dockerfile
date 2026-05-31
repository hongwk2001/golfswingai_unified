# Use the official Node.js lightweight image
FROM node:22-slim

# Set working directory
WORKDIR /app

# Copy package files and install production dependencies
COPY package*.json ./
RUN npm ci --only=production

# Copy pre-built static assets and production server
COPY dist ./dist
COPY server.js ./

# Expose the port (Cloud Run will inject PORT env var, Express server listens to it)
EXPOSE 3000

# Start the Express server
CMD ["node", "server.js"]
