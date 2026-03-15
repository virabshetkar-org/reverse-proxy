FROM node:24-alpine AS base

WORKDIR /app

COPY package.json .
COPY package-lock.json .

RUN --mount=type=cache,target=/root/.npm/ npm ci

COPY . .

RUN npm run build

FROM nginx:stable-alpine AS deploy

ARG APP_NAME

COPY --from=base "/app/dist/${APP_NAME}/browser/*" "/usr/share/nginx/html/${APP_NAME}/"

ENTRYPOINT ["nginx", "-g", "daemon off;"]
