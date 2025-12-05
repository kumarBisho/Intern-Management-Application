import mongoose, { Model, Mongoose, Schema, Types } from 'mongoose';

export interface IProfile extends Document{
    user: Types.ObjectId;
    bio: string;
    linkedinUrl?: string;
    skills?: string[];
    education?: any;
    address?: any;
    emergencyContact?: any;
}

const ProfileSchema: Schema<IProfile> = new Schema(
    {
        user: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true,
            unique: true
        },
        bio: {
            type: String
        },
        linkedinUrl: {
            type: String
        },
        skills: {
            type: [String],
            default: []
        },
        education: {
            type: Schema.Types.Mixed
        },
        address: {
            type: Schema.Types.Mixed
        },
        emergencyContact: {
            type: Schema.Types.Mixed
        },
    },{ timestamps: true}
);

ProfileSchema.index(
    { user: 1 },
    { unique: true }
);

export const Profile: Model<IProfile> = mongoose.models.Profile || mongoose.model<IProfile>('Profile', ProfileSchema);
