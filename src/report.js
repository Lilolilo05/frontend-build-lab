export function summary(tasks) {
 const total=tasks.length, done=tasks.filter(t=>t.done).length;
 return `Завершено: ${done} из ${total}. Прогресс: ${total ? Math.round(done/total*100) : 0}%.`;
}
