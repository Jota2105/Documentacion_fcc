const {models} = require('../../lib/sequelize');

class TipoPersonaService {

    async find(){
        const res = await models.TipoPersona.findAll();
        return res;
    }

    async findOne(id){
        const res = await models.TipoPersona.findByPk(id);
        return res;
    }

    async create(data){
        const res = await models.TipoPersona.create(data);
        return res;
    }

    async update(id, data){
        const model = await this.findOne(id);
        const res = await model.update(data);
        return res;
    }

    async delete(id){
        const model = await this.findOne(id);
        await model.destroy();
        return {delete: true};
    }
}

module.exports = TipoPersonaService;