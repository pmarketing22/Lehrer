FROM node:18-alpine AS builder

WORKDIR /usr/src/app

COPY package*.json ./
COPY apps/web/package*.json ./apps/web/

RUN npm install

COPY . .

RUN npm run build --prefix apps/web

FROM node:18-alpine

WORKDIR /usr/src/app

COPY --from=builder /usr/src/app/apps/web/.next ./apps/web/.next
COPY --from=builder /usr/src/app/node_modules ./node_modules
COPY --from=builder /usr/src/app/apps/web/node_modules ./apps/web/node_modules
COPY --from=builder /usr/src/app/apps/web/public ./apps/web/public
COPY --from=builder /usr/src/app/apps/web/package*.json ./apps/web/

EXPOSE 3000

CMD ["npm", "run", "start", "--prefix", "apps/web"]
