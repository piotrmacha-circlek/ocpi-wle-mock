FROM node:24-alpine
WORKDIR /app
COPY package*.json ./
COPY tsconfig*.json ./
COPY src ./src
COPY public ./public
RUN npm install
EXPOSE 3000
CMD ["npm", "start"]
