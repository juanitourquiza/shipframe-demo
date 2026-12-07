#!/usr/bin/env node
import fs from 'node:fs';
import { parseTask, sortTasks, completeTask, summary } from './tasks.js';

const file = process.env.TASKS_FILE || 'tasks.json';
const load = () => (fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : []);
const save = (tasks) => fs.writeFileSync(file, JSON.stringify(tasks, null, 2) + '\n');

const [command, ...rest] = process.argv.slice(2);
let tasks = load();

switch (command) {
  case 'add':
    tasks.push(parseTask(rest.join(' ')));
    save(tasks);
    break;
  case 'done':
    tasks = completeTask(tasks, Number(rest[0]) - 1);
    save(tasks);
    break;
  case 'list':
    sortTasks(tasks).forEach((t, i) => console.log(`${i + 1}. [${t.done ? 'x' : ' '}] ${t.title} (${t.priority}${t.due ? `, due ${t.due}` : ''})`));
    console.log(summary(tasks));
    break;
  default:
    console.log('Usage: tasks add "<title> [!low|!medium|!high] [@YYYY-MM-DD]" | tasks list | tasks done <n>');
}
