import mongoose, { Schema, Model } from 'mongoose';

export interface ICircle {
    name: string;
    description: string;
    creator: mongoose.Schema.Types.ObjectId;
    location: {
        type: 'Point';
        coordinates: number[];
    };
    expiresAt: Date;
    category: 'Study' | 'Event' | 'Chill' | 'Food';
    template?: string;
    vibeTags?: string[];
}

const CircleSchema = new Schema<ICircle>({
    name: { type: String, required: true },
    description: { type: String },
    creator: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    location: {
        type: { type: String, enum: ['Point'], default: 'Point' },
        coordinates: { type: [Number], index: '2dsphere' }
    },
    expiresAt: { type: Date, required: true },
    category: {
        type: String,
        enum: ['Study', 'Event', 'Chill', 'Food'],
        default: 'Chill'
    },
    template: { type: String },
    vibeTags: { type: [String], default: [] }
}, { timestamps: true });

// TTL Index to auto-delete circles after they expire
// expireAfterSeconds: 0 means MongoDB deletes it at the specific 'expiresAt' time
CircleSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export const Circle: Model<ICircle> = mongoose.models.Circle || mongoose.model<ICircle>('Circle', CircleSchema);
