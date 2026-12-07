FROM node:22-bookworm-slim

WORKDIR /app

RUN npm install -g npm@11.21.3

COPY package.json package-lock.json ./

RUN npm ci

COPY . .

EXPOSE 4200

CMD ["npm", "start", "--", "--host", "0.0.0.0"]