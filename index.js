#! /usr/bin/env node
import { program } from 'commander';

import add from './commands/add.js';
import list from './commands/list.js';
import markDone from './commands/markDone.js';

program.command('add <task>')
    .description('Add a new task to the todo list')
    .action((task) => {
        add(task);
    });

program.command('list')
    .description('List all tasks in the todo list')
    .action(() => {
        list();
    }); 

program.command('done <task>')
    .description('Mark a task as done')
    .action((task) => {
        markDone(task);
    });
    
program.parse();