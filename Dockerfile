# Browser binaries in the image must match @playwright/test 1.65.1.
FROM mcr.microsoft.com/playwright:v1.65.1-noble

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

ENV CI=true
ENV BASE_URL=https://huntd.tech

CMD ["npx", "playwright", "test"]
