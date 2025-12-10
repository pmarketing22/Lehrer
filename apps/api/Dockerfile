# Base Image
FROM node:18-alpine AS builder

WORKDIR /app

# Install dependencies (only what's needed for build)
COPY package*.json ./
COPY apps/api/package*.json ./apps/api/
COPY apps/web/package*.json ./apps/web/
# Copy other workspace package.jsons if exist

# Install everything
RUN npm install

# Copy source
COPY . .

# Generate Prisma
RUN npx prisma generate

# Build API
RUN npm run build -w apps/api

# Production Image
FROM node:18-alpine AS runner

WORKDIR /app

COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/apps/api/dist ./dist
COPY --from=builder /app/package.json ./
COPY --from=builder /app/apps/api/package.json ./apps/api/
COPY --from=builder /app/prisma ./prisma

# Install only production deps
# Note: In a monorepo this can be tricky, usually we copy node_modules from builder or prune
# For simplicity in MVP, we keep the builder node_modules or run install --prod

EXPOSE 3000

CMD ["node", "dist/main"]
