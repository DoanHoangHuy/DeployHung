const userUseCase = require('../use_cases/userUseCase');

class UserController {
    async getAll(req, res) {
        try {
            const users = await userUseCase.getAllUsers();
            res.status(200).json(users);
        }
        catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    async getById(req, res) {
        try {
            const user = await userUseCase.getUserId(req.params.id);
            if (!user) return res.status(404).json({ message: 'Khong tim thay User' });
            res.status(200).json(user);
        }
        catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    async create(req, res) {
        try {
            const { name } = req.body;
            const newUser = await userUseCase.createUser(name);
            res.status(201).json(newUser);
        }
        catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    async update(req, res) {
        try {
            const { name } = req.body;
            const updateUser = await userUseCase.updateUser(req.params.id, name);
            res.status(200).json(updateUser);
        }
        catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    async delete(req, res) {
        try {
            await userUseCase.deleteUser(req.params.id);
            res.status(200).json({ message: 'Xoa User thanh cong!' });
        }
        catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
}
module.exports = new UserController();