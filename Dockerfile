# 1. 
FROM node:20-alpine

# 2. 
WORKDIR /app

# 3.
COPY package*.json ./

# 4. 
RUN npm install

# 5. 
COPY . .

# 6. 
EXPOSE 3000

# 7.
CMD ["node", "index.js"]