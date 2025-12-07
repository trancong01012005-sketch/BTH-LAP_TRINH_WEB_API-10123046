import { users } from "../model/user.js";

// Lay tat ca nguooi dung
export const getAllUsers = (req, res) => {
    res.status(200).json(users)
}

// Lay nguoi dung theo ID
export const getUserById = (req, res) => {
    const id = parseInt(req.params.id);
    const user = users.find((u => u.id === id))

    if (!user) {
        res.status(404).json({status: 404,message:"user by ${id} not found"})
    }
    res.status(200).json(user);
}
