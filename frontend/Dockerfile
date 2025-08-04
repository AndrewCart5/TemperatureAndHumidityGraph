# Use an official Node.js image as the base
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

ENV PROXY_ENV=docker

COPY . .

EXPOSE 4200
CMD ["npm", "run", "start", "--", "--host", "0.0.0.0"]
