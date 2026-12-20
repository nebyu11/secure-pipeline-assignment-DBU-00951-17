# Multi-stage hardened production image (removes npm/tar build tools from runtime)
FROM node:22-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev

FROM node:22-alpine AS runtime
RUN apk upgrade --no-cache && \
    rm -rf /usr/local/lib/node_modules/npm /usr/local/bin/npm /usr/local/bin/npx /opt/yarn*
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY app.js config.js package.json ./
USER node
EXPOSE 3000
CMD ["node", "app.js"]
