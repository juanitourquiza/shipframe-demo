import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseTask, completeTask, summary } from '../src/tasks.js';

test('parses priority and due date', () => {
  assert.deepEqual(parseTask('Buy milk !high @2026-12-10'), {
    title: 'Buy milk', priority: 'high', due: '2026-12-10', done: false,
  });
});

test('defaults to medium priority', () => {
  assert.equal(parseTask('Read a book').priority, 'medium');
});

test('completes a task by index', () => {
  const tasks = [parseTask('a'), parseTask('b')];
  assert.equal(completeTask(tasks, 1)[1].done, true);
  assert.equal(summary(completeTask(tasks, 1)), '1 open, 1 done');
});
