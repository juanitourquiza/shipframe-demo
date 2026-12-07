// In-memory task list with a JSON file store. Intentionally small and a little buggy:
// the open issues in this repo are real bugs and features to work on with ShipFrame.

export function parseTask(input) {
  // "Buy milk !high @2026-12-10" -> { title, priority, due }
  const priorityMatch = input.match(/!(low|medium|high)/);
  const dueMatch = input.match(/@(\d{4}-\d{2}-\d{2})/);
  const title = input.replace(/!\w+/, '').replace(/@\S+/, '').trim();
  return {
    title,
    priority: priorityMatch ? priorityMatch[1] : 'medium',
    due: dueMatch ? dueMatch[1] : null,
    done: false,
  };
}

const ORDER = { high: 0, medium: 1, low: 2 };

export function sortTasks(tasks) {
  return [...tasks].sort((a, b) => ORDER[b.priority] - ORDER[a.priority]);
}

export function completeTask(tasks, index) {
  return tasks.map((task, i) => (i === index ? { ...task, done: true } : task));
}

export function summary(tasks) {
  const open = tasks.filter((t) => !t.done).length;
  return `${open} open, ${tasks.length - open} done`;
}
