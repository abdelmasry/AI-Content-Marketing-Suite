# Multi-stage Dockerfile for full-stack deployment of AI Content Marketing Suite

# Build frontend and backend dependencies in one builder stage
FROM node:20-slim AS builder
WORKDIR /app

# Copy package manifests
COPY frontend/package.json frontend/package-lock.json ./frontend/
COPY backend/package.json backend/package-lock.json ./backend/

# Install frontend dependencies and build frontend
RUN cd frontend && npm install
COPY frontend ./frontend
RUN cd frontend && npm run build

# Install backend production dependencies
RUN cd backend && npm install --production

# Final runtime image
FROM node:20-slim AS release
WORKDIR /app/backend
COPY --from=builder /app/backend/node_modules ./node_modules
COPY --from=builder /app/backend ./
COPY --from=builder /app/frontend/dist ./public
RUN test -f ./public/index.html

ENV NODE_ENV=production
EXPOSE 3001
CMD ["node", "server.js"]
