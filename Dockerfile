# syntax=docker/dockerfile:1

FROM node:24.18.0-alpine3.23 AS dependencies

ENV PNPM_HOME=/pnpm
ENV PATH=$PNPM_HOME/bin:$PATH

RUN npm install --global pnpm@11.13.0

WORKDIR /app

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

FROM dependencies AS development

COPY . .

EXPOSE 3000

CMD ["sh", "-c", "pnpm install --frozen-lockfile && pnpm db:migrate && pnpm dev --hostname 0.0.0.0"]

FROM mcr.microsoft.com/playwright:v1.61.1-noble AS e2e

ENV PNPM_HOME=/pnpm
ENV PATH=$PNPM_HOME/bin:$PATH

RUN npm install --global pnpm@11.13.0

WORKDIR /app

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .

CMD ["pnpm", "test:e2e"]
