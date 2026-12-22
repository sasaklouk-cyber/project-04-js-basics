const studentName = 'Иван Иванов';
const courseName = 'Основы веб-разработки';
let completedTasks = 4;
const totalTasks = 10;

const remainingTasks = totalTasks - completedTasks;

const progress = Math.round((completedTasks / totalTasks) * 100);

console.log('Студент:', studentName);
console.log('Курс:', courseName);
console.log('Осталось заданий:', remainingTasks);
console.log('Процент выполнения:', progress + '%');

if (completedTasks === totalTasks) {
    console.log('Спринт завершён');
} else {
    console.log('Продолжайте работу');
}
