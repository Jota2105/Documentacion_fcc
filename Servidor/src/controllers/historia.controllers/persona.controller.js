const PersonaService = require('../../services/historia.services/persona.service');
const service = new PersonaService();

const get = async (req, res) =>{
    try{
        const response = await service.find();
        res.json(response)
    }catch (error){
        res.status(500).send({success: false, message: error.message});
    }
}

const getById = async (req, res) =>{
    try{
        const {id} = req.params;
        const response = await service.findOne(id);
        console.log(req.body)
        res.json({success: true, data: response})
    }catch (error){
        res.status(500).send({success: false, message: error.message});
    }
}

const create = async (req, res) =>{
    try{
        const body = req.body;
        const response = await service.create(body);
        res.json({success: true, data: response})
    }catch (error){
        res.status(500).send({success: false, message: error.message});
    }
}

const update = async (req, res) =>{
    try{
        const {id} = req.params;
        const body = req.body;
        const response = await service.update(id, body);
        res.json(response)
    }catch (error){
        res.status(500).send({success: false, message: error.message});
    }
}

const _delete = async (req, res) =>{
    try{
        const {id} = req.params;
        const response = await service.delete(id);
        res.json(response)
    }catch (error){
        res.status(500).send({success: false, message: error.message});
    }
}

module.exports={
    get,getById,create,update,_delete
}