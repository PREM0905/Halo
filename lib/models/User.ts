import mongoose, { Schema, Model } from 'mongoose';

export interface IUser {
    username: string;
    email: string;
    avatar?: string;
    lastLocation?: {
        type: 'Point';
        coordinates: number[];
    };
    isGhostMode?: boolean;
    badges?: string[];
    savedCircles?: mongoose.Types.ObjectId[];
}

const UserSchema = new Schema<IUser>({
    username: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    avatar: { type: String },
    lastLocation: {
        type: { type: String, enum: ['Point'], default: 'Point' },
        coordinates: { type: [Number], index: '2dsphere' }
    },
    isGhostMode: { type: Boolean, default: false },
    badges: { type: [String], default: [] },
    savedCircles: { type: [Schema.Types.ObjectId], ref: 'Circle', default: [] }
}, { timestamps: true });

export const User: Model<IUser> = mongoose.models.User || mongoose.model<IUser>('User', UserSchema);
