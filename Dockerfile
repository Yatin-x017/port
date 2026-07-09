FROM node:21-alpine
WORKDIR /usr/src/app
COPY . .
RUN npm install && npm run build
EXPOSE 80
ENV PORT=80
CMD [ "npm", "start" ]
