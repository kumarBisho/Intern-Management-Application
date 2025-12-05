import { Request, Response } from "express";

import { Notification } from "../models/Notification";

export const NotificationController = {
    async CreateNotification(req: Request, res: Response){
        try {
            const notification = new Notification(req.body);
            await notification.save();
            return res.status(201).json(notification);
        } catch (err: any) {
            return res.status(400).json({error: err.message});
        }
    },

    async GetNotification(req: Request, res: Response){
        try {
            const notification = await Notification.findById({user: req.params.id});
            return res.json(notification);
        } catch (err: any) {
            return res.status(500).json({error: err.message});
        }
    },

    async MarkAsRead(req: Request, res: Response){
        try {
            const notification = await Notification.findByIdAndUpdate(
                req.params.id,
                { readAt: new Date()},
                { new: true }
            );
            if(!notification){
                return res.status(404).json({message: "Notification not found"});
            }
            return res.json(notification);
        } catch (err: any) {
            return res.status(500).json({error: err.message});
        }
    }
};