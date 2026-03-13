const userRepository = require('../repositories/userRepository');

class UserUseCase{
    async getAllUsers(){
        return await userRepository.findAll();
    }

    async getUserId(id){
        return await userRepository.findById(id);
    }

    async createUser(name){
        if(!name) throw new Error('Nhap dung ten');
        return await userRepository.create(name);
    }

    async updateUser(id,name){
        if(!name) throw new Error('Nhap dung ten');
        const user = await userRepository.findById(id);
        if(!user) throw new Error('Khong tim thay User');
        return await userRepository.update(id,name);
    }

    async deleteUser(id){
        const user = await userRepository.findById(id);
        if(!user) throw new Error('Khong tim thay User');
        return await userRepository.delete(id);
    }
}
module.exports = new UserUseCase();