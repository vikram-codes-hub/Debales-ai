import mongoose, { Schema, Document, Model } from 'mongoose'

export interface IWidget {
  type: 'stats-card' | 'integration-toggle' | 'conversation-table' | 'activity-feed'
  label: string
  order: number
}

export interface ISection {
  id: string
  title: string
  widgets: IWidget[]
}

export interface IDashboardConfig extends Document {
  projectId: mongoose.Types.ObjectId
  sections: ISection[]
}

const WidgetSchema = new Schema<IWidget>({
  type: { type: String, enum: ['stats-card', 'integration-toggle', 'conversation-table', 'activity-feed'], required: true },
  label: { type: String, required: true },
  order: { type: Number, required: true }
})

const SectionSchema = new Schema<ISection>({
  id: { type: String, required: true },
  title: { type: String, required: true },
  widgets: [WidgetSchema]
})

const DashboardConfigSchema = new Schema<IDashboardConfig>({
  projectId: { type: Schema.Types.ObjectId, ref: 'Project', required: true, unique: true },
  sections: [SectionSchema]
}, { timestamps: true })

export const DashboardConfig: Model<IDashboardConfig> = mongoose.models.DashboardConfig || mongoose.model('DashboardConfig', DashboardConfigSchema)