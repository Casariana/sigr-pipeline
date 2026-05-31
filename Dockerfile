# Pipeline CI/CD — SIGR Restaurante
# Sistema Integral de Gestión de Restaurante
# Unidad 3 AA2 — Gestión del Software

FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --omit=dev

COPY dist/ ./dist/
COPY src/index.js ./src/

EXPOSE 3000

CMD ["node", "src/index.js"]
