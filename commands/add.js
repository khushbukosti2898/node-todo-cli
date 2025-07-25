import Conf from 'conf';
const config = new Conf({ projectName: 'todo-cli' });

export default function add(task) {
    let todoList = config.get("todoList") || [];

    if(!todoList){
        todoList = []
    }

    todoList.push({
        task: task,
        completed: false
    })

    config.set("todoList", todoList);
    
    console.log(`Added task: "${task}"`);
}