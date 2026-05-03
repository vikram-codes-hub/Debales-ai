import mongoose, { Schema, Document, Model } from 'mongoose'

export interface IMessage extends Document {
  conversationId: mongoose.Types.ObjectId
  role: 'user' | 'assistant'
  content: string
  steps: string[]
}

const MessageSchema = new Schema<IMessage>({
  conversationId: { type: Schema.Types.ObjectId, ref: 'Conversation', required: true },
  role: { type: String, enum: ['user', 'assistant'], required: true },
  content: { type: String, required: true },
  steps: [{ type: String }]
}, { timestamps: true })

export const Message: Model<IMessage> = mongoose.models.Message || mongoose.model('Message', MessageSchema)