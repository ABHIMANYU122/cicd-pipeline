FROM node:24-alpine
RUN apk upgrade --no-cache && rm -rf /usr/local/lib/node_modules /usr/local/bin/npm /usr/local/bin/npx
WORKDIR /app
COPY package.json ./
COPY src ./src
USER 1000
EXPOSE 3000
CMD ["node", "src/server.js"]
