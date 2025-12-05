import { Request, Response } from "express";

import { Profile } from "../models/Profile";
import { error } from "console";

export const ProfileController = {
    // Create profile
    async CreateProfile(req: Request, res: Response){
        try {
            const profile = new Profile(req.body);
            await profile.save();
            return res.status(201).json(profile);
        } catch (err: any) {
            return res.status(400).json({ error: err.message});
        }
    },

    // Get Profile
    async GetProfile(req: Request, res: Response){
        try {
            const profile = await Profile.findOne({ user: req.params.userId});
            if(!profile){
                return res.status(404).json({ error: "Profile not found"});
            }
            return res.json(profile);
        } catch (err: any) {
            return res.status(400).json({ error: err.message});
        }
    }, 

    // Update Profile
    async UpdateProfile(req: Request, res: Response){
        try {
            const profile = await Profile.findOneAndUpdate({user: req.params.id, }, req.body, { new: true});
            if(!profile){
                return res.status(404).json({ error: "Profile not found"});
            }
            return res.json(profile);
        } catch (err: any) {
            return res.status(400).json({ error: err.message});
        }
    },
}