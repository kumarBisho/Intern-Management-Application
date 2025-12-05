import mongoose, { Schema, Document, Model, Types } from "mongoose";

export interface INotification extends Document{
    user: Types.ObjectId;
    type: string;
    payload: any;
    readAt?: Date | null;
}

const NotificationSchema: Schema<INotification> = new Schema(
    {
        user: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },
        type: {
            type: String,
            required: true
        },
        payload: {
            type: Schema.Types.Mixed,
            default: []
        },
        readAt: {
            type: Date
        }
    }, { timestamps: true}
);

NotificationSchema.index({user: 1, type: 1});

export const Notification: Model<INotification> = mongoose.models.Notification || mongoose.model<INotification>('Notification', NotificationSchema)