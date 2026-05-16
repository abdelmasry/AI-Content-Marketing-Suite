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
COPY backend ./backend
RUN cd backend && npm install --production

# Final runtime image
FROM node:20-slim AS release
WORKDIR /app
COPY --from=builder /app/backend ./backend
COPY --from=builder /app/frontend/dist ./backend/public
RUN test -f ./backend/server.js
RUN test -f ./backend/public/index.html

ENV NODE_ENV=production
EXPOSE 3001
CMD ["node", "backend/server.js"]
