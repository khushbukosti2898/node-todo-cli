import Conf from 'conf';
const config = new Conf({ projectName: 'todo-cli' });

export default function markDone(task) {
    let todoList = config.get("todoList") || [];

    if (!todoList) {
        todoList = [];
    }

    const taskIndex = todoList.findIndex(item => item.task === task);

    if (taskIndex === -1) {
        console.log(`Task "${task}" not found.`);
        return;
    }

    todoList[taskIndex].completed = true;

    config.set("todoList", todoList);
    
    console.log(`Marked task as done: "${task}"`);
}
