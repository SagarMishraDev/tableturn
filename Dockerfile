FROM node:22-alpine
WORKDIR /app
COPY api/package*.json ./
RUN npm install --ignore-scripts
COPY api/ ./
RUN npm run build
EXPOSE 4000
CMD ["node", "dist/index.js"]