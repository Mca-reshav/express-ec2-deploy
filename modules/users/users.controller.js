import { userService } from "./users.service.js";

export const getUsers = async (req, res) => {
    const users = await userService.getUsers();
    res.json({ success: true, data: users, message: 'Users fetched successfully'})
}

export const addUsers = async (req, res) => {
    const users = await userService.addUsers(req.body);
    res.status(201).json({ success: true, data: users, message: 'User added successfully'})
}