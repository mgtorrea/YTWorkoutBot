FROM node:22-alpine
RUN mkdir -p /home/node/app/node_modules
WORKDIR /home/node/app
COPY package*.json ./
RUN npm install
COPY ./src/ ./src
EXPOSE 8080
CMD [ "npm", "start" ]
