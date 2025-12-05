import { Request, Response } from "express";

import { Leave } from "../models/Leave";

export const LeaveController = {
    async createLeave(req: Request, res: Response) {
        try {
            const leave = new Leave({ ...req.body, user: req.body.user });
            await leave.save();
            return res.status(201).json(leave);
        } catch (err: any) {
            return res.status(400).json({ error: err.message });
        }
        },

    async getLeaves(req: Request, res: Response) {
        try {
            const leaves = await Leave.find();
            return res.json(leaves);
        } catch (err: any) {
            return res.status(500).json({ error: err.message });
        }
    },

    async updateLeave(req: Request, res: Response) {
        try {
            const leave = await Leave.findByIdAndUpdate(req.params.id, req.body, { new: true});
            if (!leave) {
                return res.status(404).json({ error: "Leave not found" });
            }
            return res.json(leave);
        } catch (err: any) {
            return res.status(400).json({ error: err.message });
        }
    },
};