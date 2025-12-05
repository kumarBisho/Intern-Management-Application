import mongoose, { Schema, Document, Model, Types} from "mongoose";

export type LeaveType = 'sick' | 'personal' | 'vacation' | 'other';
export type LeaveStatus = 'pending' | 'approved' | 'denied' | 'cancelled';

export interface ILeave extends Document{
    user: Types.ObjectId;
    startDate: Date;
    endDate: Date;
    type: LeaveType;
    reason?: string;
    status: LeaveStatus;
    requestedAt: Date;
    respondedBy?: Types.ObjectId | null;
    respondedAt?: Date | null; 
}

const LeaveSchema: Schema<ILeave> = new Schema(
    {
        user: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },
        startDate: {
            type: Date,
            required: true
        },
        endDate: {
            type: Date,
            required: true
        },
        type: {
            type: String,
            enum: ['sick', 'personal', 'vacation', 'other'],
            default: 'personal'
        },
        reason: {
            type: String
        },
        status: {
            type: String,
            enum: ['pending', 'approved', 'denied', 'cancelled'],
            default: 'pending'
        },
        requestedAt: {
            type: Date,
            default: ()=>new Date()
        },
        respondedBy: {
            type: Schema.Types.ObjectId,
            ref: 'User'
        },
        respondedAt: {
            type: Date
        }
    },{ timestamps: true}
);

LeaveSchema.index({user: 1, startDate: 1, endDate: 1});

export const Leave: Model<ILeave> = mongoose.models.Leave || mongoose.model<ILeave>('Leave', LeaveSchema);