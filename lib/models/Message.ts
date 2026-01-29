import mongoose, { Schema, Model } from 'mongoose';

export interface IMessage {
    circleId: mongoose.Schema.Types.ObjectId;
    sender: mongoose.Schema.Types.ObjectId; // simplified to just ID or String for MVP
    content: string;
    visibility: 'public' | 'inner_circle';
    type: string;
    metadata?: mongoose.Schema.Types.Mixed;
}

const MessageSchema = new Schema<IMessage>({
    circleId: { type: Schema.Types.ObjectId, ref: 'Circle', required: true },
    sender: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    content: { type: String, required: true },
    visibility: {
        type: String,
        enum: ['public', 'inner_circle'],
        default: 'public'
    },
    type: {
        type: String,
        enum: ['text', 'image', 'vibe_card', 'poll'],
        default: 'text'
    },
    metadata: { type: Schema.Types.Mixed }
}, { timestamps: true });

export const Message: Model<IMessage> = mongoose.models.Message || mongoose.model<IMessage>('Message', MessageSchema);
