import mongoose, { Schema, Document, Model } from 'mongoose';
import bcrypt from 'bcrypt';

export enum UserRole {
    ADMIN = 'admin',
    HR = 'hr',
    MENTOR = 'mentor',
    INTREN = 'intern',
}

export interface IUser extends Document{
    email: string;
    password?: string;
    role: UserRole;
    firstName?: string;
    lastName?: string;
    phone?: string;
    comparePassword(password: string): Promise<boolean>;
}

const UserSchema: Schema<IUser> = new Schema({
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
    },
    password: {
        type: String
    },
    role: {
        type: String,
        enum: Object.values(UserRole),
        required: true,
        default: UserRole.INTREN
    },
    firstName: {
        type: String
    },
    lastName: {
        type: String
    },
    phone: {
        type: String
    }
},
{timestamps: true}
);

UserSchema.pre('save', async function (this: IUser) {
  if (this.isModified('password') && this.password) {
    this.password = await bcrypt.hash(this.password, 10);
  }
});


UserSchema.methods.comparePassword = function( password: string): Promise<boolean> {
    if(!this.password) return Promise.resolve(false);
    return bcrypt.compare(password, this.password);
};

UserSchema.index({email:1});

export const User: Model<IUser> = mongoose.models.User || mongoose.model<IUser>('User', UserSchema);

