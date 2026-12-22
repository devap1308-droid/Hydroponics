FROM node:26-alpine

WORKDIR /app

# Pre-create node_modules owned by 'node' so volumes inherit non-root ownership
RUN mkdir -p /app/node_modules && chown -R node:node /app

USER node

COPY --chown=node:node package*.json ./
RUN npm install

COPY --chown=node:node . .

EXPOSE 3000

CMD ["npm", "run", "dev"]
