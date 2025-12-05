import mongoose, { Schema, Document, Model, Types} from "mongoose";

export type ProjectStatus = 'todo' | 'in_progress' | 'review' | 'done';

export interface IProject extends Document{
    title: string;
    description?: string;
    assignedTo?: Types.ObjectId | null;
    createdBy: Types.ObjectId;
    status: ProjectStatus;
    priority?: 'low' | 'medium' | 'high' | 'critical';
    estimatedHours: number;
    attachments?: any[];
    startDate?: Date | null;
    dueDate?: Date | null;
}

const ProjectSchema: Schema<IProject> = new Schema(
    {
        title: {
            type: String,
            required: true
        },
        description: {
            type: String
        },
        assignedTo: {
            type: Schema.Types.ObjectId,
            ref: 'User'
        },
        createdBy: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },
        status: {
            type: String,
            enum: ['todo', 'in-progress', 'review', 'done'],
            default: 'todo'
        },
        priority: {
            type: String,
            enum: ['low', 'medium', 'high', 'critical'],
            default: 'medium'
        },
        estimatedHours: {
            type: Number
        },
        attachments: {
            type: [Schema.Types.Mixed],
            default: []
        },
        startDate: {
            type: Date
        },
        dueDate: {
            type: Date
        }
    },{timestamps: true}
);

ProjectSchema.index({ assignedTo: 1});

export const Project: Model<IProject> = mongoose.models.Project || mongoose.model<IProject>('Project', ProjectSchema);