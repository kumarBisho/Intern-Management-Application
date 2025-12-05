import { Request, Response } from "express";

import { User } from "../models/User";

export const UserController = {
    // Create new user
    async CreateUser(req: Request, res: Response){
        try {
            const user= new User(req.body);
            await user.save();
            return res.status(201).json(user);
        } catch (err: any) {
            return res.status(400).json({ error: err.message });
        }
    },

    // Get all Users
    async GetUsers(req: Request, res: Response){
        try {
            const users = await User.find();
            return res.json(users);
        } catch (err: any) {
            return res.status(500).json({error: err.message});
        }
    },

    // Get single User
    async GetUser(req: Request, res: Response){
        try {
            const user = await User.findById(req.params.id);
            if(!user) return res.status(404).json({error: "User not found"});
            return res.json(user);
        } catch (err: any) {
            return res.status(500).json({error: err.message});
        }
    },

    // Update User
    async UpdateUser(req: Request, res: Response){
        try {
            const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
            if(!user){
                return res.status(404).json({error: "User not found"});
            }
            return res.json(user);
        } catch (err: any) {
            return res.status(400).json({error: err.message});
        }
    },

    // Delete User
    async DeleteUser(req: Request, res: Response){
        try {
            const user = await User.findByIdAndDelete(req.params.id);
            if(!user){
                return res.status(404).json({error: "User not found"});
            }
            return res.json({ message: "User Deleted" });
        } catch (err: any) {
            return res.status(500).json({error: err.message});
        }
    }
};