# Задает базовую операционную систему и среду, на основе которых строится контейнер. легкий образ Node.js на базе Alpine Linux
FROM node:20-alpine

# Задаем рабочую папку внутри контейнера
WORKDIR /app

# Сначала копируем только package.json, чтобы закэшировать установку зависимостей
COPY package*.json ./
RUN npm install

# Копируем остальной исходный код сервера
COPY . .

#Генерация типов Prisma перед запуском
RUN DATABASE_URL="postgresql://dummy:dummy@localhost:5432/dummy" npx prisma generate

# Открываем порт 5001
EXPOSE 5001

# Команда запуска сервера
CMD ["npm", "start"]
