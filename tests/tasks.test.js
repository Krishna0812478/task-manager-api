const taskService = require('../src/services/taskService');

describe('Task Service & API Logic Tests', () => {
  beforeEach(() => {
    taskService._reset(); 
  });

  test('Should create a new task successfully', () => {
    const task = taskService.create({ title: 'Test Task', priority: 'high' });
    expect(task).toHaveProperty('id');
    expect(task.title).toBe('Test Task');
  });

  test('Should fix the Pagination Bug (Page 1 Fix)', () => {
    taskService.create({ title: 'Task 1' });
    taskService.create({ title: 'Task 2' });
    // Pehle page 1 par Task 1 milna chahiye
    const paginated = taskService.getPaginated(1, 1);
    expect(paginated.length).toBe(1);
    expect(paginated[0].title).toBe('Task 1');
  });

  test('Should implement New Feature: Assign Task with Assignee Name', () => {
    const task = taskService.create({ title: 'Assign Me' });
    const updatedTask = taskService.assignTask(task.id, 'Krishna Gupta');
    expect(updatedTask.assignee).toBe('Krishna Gupta');
  });

  test('Should validate status correctly (Exact match fix)', () => {
    taskService.create({ title: 'Todo Task', status: 'todo' });
    const todoTasks = taskService.getByStatus('todo');
    expect(todoTasks.length).toBe(1);
  });
});