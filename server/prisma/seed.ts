import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Проверяем, есть ли уже пользователи, чтобы не дублировать при повторном запуске
  const existingUsers = await prisma.user.count();
  if (existingUsers > 0) return;

  await prisma.user.createMany({
    data: [
      { name: 'Анна Смирнова', role: 'developer', department: 'Frontend', status: 'active' },
      { name: 'Иван Петров', role: 'pm', department: 'Management', status: 'active' },
      { name: 'Елена Соколова', role: 'qa', department: 'QA', status: 'active' },
      { name: 'Дмитрий Волков', role: 'designer', department: 'Design', status: 'vacation' },
    ],
  });

  console.log('База успешно заполнена тестовыми пользователями!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
