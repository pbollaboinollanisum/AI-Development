FROM node:22-alpine

WORKDIR /app

COPY --from=ghcr.io/astral-sh/uv:0.8.3 /uv /uvx /bin/

COPY package.json package-lock.json* ./
RUN npm ci

COPY . .

ENV HOST=0.0.0.0

CMD ["npm", "run", "dev", "--", "--host"]
