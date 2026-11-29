import * as service from '../services/task.service.js'; 
export const list = async (req, res) => res.json(await service.list(req.query));

const toId = (req) => Number(req.params.id); 
export const getOne = async (req, res) => res.json(await service.getById(toId(req)));

export const create = async (req, res) => { 
    const task = await service.create(req.body); 
    res.status(201).location(`/api/v1/tasks/${task.id}`).json(task);
 };

export const replace = async (req ,res) => {
     res.json(await service.replace(toId(req),req.body));
    }
export const update = async (req ,res) => {
    res.json(await service.update(toId(req),req.body));
}
export const remove = async (req,res)=> {
    await service.remove(toId(req));
    res.sendStatus(204);
};

