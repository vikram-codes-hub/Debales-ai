import mongoose, { Schema, Document, Model } from 'mongoose'

export interface IProject extends Document {
  name: string
  slug: string
  ownerId: mongoose.Types.ObjectId
}

const ProjectSchema = new Schema<IProject>({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  ownerId: { type: Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true })

export const Project: Model<IProject> = mongoose.models.Project || mongoose.model('Project', ProjectSchema)