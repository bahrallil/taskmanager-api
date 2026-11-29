import * as model from '../models/task.model.js'; 
import { HttpError } from '../utils/HttpError.js'

export async function list(query) { 
    return { data: await model.findAll({status : query.status}) }; 
}
export async function getById(id) { 
    const data = await model.findById(id);
    if(data === null ){
        throw new HttpError(404,"Tache introuvable");
    }
    return data ;
}
const found = (task) => { 
    if (!task) throw new HttpError(404, 'Tâche introuvable');
     return task; };

async function assertTitleAvailable(title, exceptId) { 
    const task = await model.findByTitle(title);
    if(task && task.id !== exceptId){
        throw new HttpError(409 , "une tache avec ce titre existe deja");
    }}

export async function create(data){
    await assertTitleAvailable(data.title);
    return model.create(data);
}    

export async function replace(id,data){
    await assertTitleAvailable(data.title , id);
    return found(await model.replace(id,data));
}

export async function update(id,data){
    if (data.title !== undefined ) await assertTitleAvailable(data.title , id);
    return found(await model.update(id,data));
}

export async function remove(id){
    if(!(await model.remove(id))) throw new HttpError(404 , "tache introuvable");
}