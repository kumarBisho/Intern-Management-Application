import { Request, Response } from "express";

import { Project } from "../models/Project";
import { error } from "console";

export const ProjectController = {
    // Create Project
    async CreateProject(req: Request, res: Response){
        try {
            const project = new Project(req.body);
            await project.save();
            return res.status(201).json(project);
        } catch (err: any) {
            return res.status(400).json({error: err.message});
        }
    },

    // Get all Projects
    async GetProjects(req: Request, res: Response){
        try {
            const projects = await Project.find();
            return res.json(projects);
        } catch (err: any) {
            return res.status(400).json({ error: err.message });
        }
    },

    // Get Single Project
    async GetProject(req: Request, res: Response){
        try {
            const project = await Project.findById(req.params.id);
            if(!project){
                return res.status(404).json({ error: "Project not found"});
            }
            return res.json(project);
        } catch (err: any) {
            return res.status(400).json({ error: err.message });
        }
    },

    // Update Project
    async UpdateProject(req: Request, res: Response){
        try {
            const project = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true });
            if(!project){
                return res.status(404).json({ error: "Project not found"});
            }
            return res.json(project);
        } catch (err: any) {
            return res.status(400).json({ error: err.message });
        }
    },

    // Delete Project
    async DeleteProject(req: Request, res: Response){
        try {
           const project = await Project.findByIdAndDelete(req.params.id);
            if(!project){
                return res.status(404).json({ error: "Project not found"});
            }
            return res.json({message: "Project Deleted!"}); 
        } catch (err: any) {
           return res.status(400).json({ error: err.message }); 
        }
    }
};