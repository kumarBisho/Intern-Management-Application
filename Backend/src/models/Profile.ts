import { Types } from 'mongoose';

export interface IProfile extends Document{
    user: Types.ObjectId;
    bio: string;
    linkedinUrl?: string;
    skills?: string[];
    education?: any;
    address?: any;
    emergencyContact?: any;
}
