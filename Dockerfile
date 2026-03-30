# 1. Build stage
FROM node:20-alpine AS builder

WORKDIR /app

# package.json, package-lock.json copy
COPY package*.json ./

# dependencies install
RUN npm install

# app copy
COPY . .

# build app
RUN npm run build

# 2. Production stage
FROM node:20-alpine

WORKDIR /app

COPY --from=builder /app/package*.json ./
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/node_modules ./node_modules

EXPOSE 3000

CMD ["npm", "start"]