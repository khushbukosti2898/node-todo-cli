import Conf from 'conf';
const config = new Conf({ projectName: 'todo-cli' });

export default function list(){
    let todoList = config.get("todoList") || [];

    if (!todoList || todoList.length === 0) {
        console.log("No tasks found.");
        return;
    }

    console.log("Todo List:");
    todoList.forEach((item, index) => {
        const status = item.completed ? "✓" : "✗";
        console.log(`${index + 1}. [${status}] ${item.task}`);
    });
}