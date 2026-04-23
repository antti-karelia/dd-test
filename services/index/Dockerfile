FROM node:lts
ENV NODE_ENV=production
WORKDIR /app
COPY package*.json ./
RUN npm install --omit=dev
COPY . .
EXPOSE 3003
RUN chown -R node /app
USER node
CMD ["node", "index.js"]