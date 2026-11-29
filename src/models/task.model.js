import { readFile, writeFile} from 'node:fs/promises'; 
import { config } from '../config/index.js';
import { write } from 'node:fs';


async function readTasks() { 
    const content = await readFile(config.dataFile, 'utf8'); 
    return JSON.parse(content); 
} 
async function writeTasks(tasks){
    await writeFile(config.dataFile , JSON.stringify(tasks,null,2));
}
export async function findAll({status}) {
    const tasks = await readTasks() ;
    if (status !== undefined){
        return tasks.filter(t => t.status === status );
    }
    return tasks ;

}
export async function findById(id){
    const tasks = await readTasks();
    return tasks.find(t => Number(t.id) === Number(id)) ?? null;
    
}
export async function findByTitle(title){
    return (await readTasks()).find(t => t.title === title) ?? null ; 
}

export async function create (data){
    const tasks = await readTasks() ;   
    const newtask = {
        id : tasks.length + 1 , 
        title : data.title ,
        description : data.description ?? null ,
        status : data.status || "todo",
        due_date : data.due_date ?? null , 
        created_at : new Date().toISOString(),  
        updated_at : new Date().toISOString(),  
    };
    tasks.push(newtask);
    await writeTasks(tasks);
    return newtask;
}

export async function replace(id,data){
    const tasks = await readTasks();
    const index = tasks.findIndex(t => t.id === id);
    if (index === -1) return null ; 
    tasks[index]= {
        id, 
        title: data.title, 
        description: data.description ?? null, 
        status: data.status ?? 'todo', 
        due_date: data.due_date ?? null, 
        created_at: tasks[index].created_at, 
        updated_at: new Date().toISOString()
    } ;
    await writeTasks(tasks);
    return tasks[index];
}

export async function update(id, data){
    const tasks = await readTasks(); 
    const task = tasks.find(t => t.id === id); 
    if (!task) return null; 
    for (const field of ['title', 'description', 'status', 'due_date']) { 
        if (data[field] !== undefined) task[field] = data[field];
     } 
    task.updated_at = new Date().toISOString();
    await writeTasks(tasks); 
    return task; 
}
export async function remove(id) {
    const tasks = await readTasks();
    const index = tasks.findIndex(t => t.id === id );
    if(index === -1) return false ;
    tasks.splice(index ,1);
    await writeTasks(tasks);
    return true; 
}


