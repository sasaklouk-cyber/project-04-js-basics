const studentName = 'Иван Иванов';
const courseName = 'Основы веб-разработки';

let completedTasks = 10;
const totalTasks = 10;

let hoursSpent = 15;

const remainingTasks = totalTasks - completedTasks;

const progress = Math.round((completedTasks / totalTasks) * 100);

const averageHoursPerTask = completedTasks > 0 ? (hoursSpent / completedTasks).toFixed(1) : 0;

console.log('Студент:', studentName);
console.log('Курс:', courseName);
console.log('Осталось заданий:', remainingTasks);
console.log('Процент выполнения:', progress + '%');
console.log('Среднее время на одно задание (ч):', averageHoursPerTask);

if (completedTasks === totalTasks) {
    console.log('Спринт завершён');
} else if (progress >= 80) {
    console.log('Финиш близко');
} else {
    console.log('Продолжайте работу');
}
