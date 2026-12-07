import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseTask, sortTasks, completeTask, summary } from '../src/tasks.js';

test('parses priority and due date', () => {
  assert.deepEqual(parseTask('Buy milk !high @2026-12-10'), {
    title: 'Buy milk', priority: 'high', due: '2026-12-10', done: false,
  });
});

test('defaults to medium priority', () => {
  assert.equal(parseTask('Read a book').priority, 'medium');
});

test('sorts tasks by priority from high to low', () => {
  const tasks = [parseTask('a !low'), parseTask('b !high'), parseTask('c !medium')];
  assert.deepEqual(sortTasks(tasks).map(task => task.priority), ['high', 'medium', 'low']);
});

test('completes a task by index', () => {
  const tasks = [parseTask('a'), parseTask('b')];
  assert.equal(completeTask(tasks, 1)[1].done, true);
  assert.equal(summary(completeTask(tasks, 1)), '1 open, 1 done');
});
