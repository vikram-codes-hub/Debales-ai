import mongoose, { Schema, Document, Model } from 'mongoose'

export interface IProductInstance extends Document {
  projectId: mongoose.Types.ObjectId
  productType: string
  namespace: string
  integrations: {
    shopify: boolean
    crm: boolean
  }
}

const ProductInstanceSchema = new Schema<IProductInstance>({
  projectId: { type: Schema.Types.ObjectId, ref: 'Project', required: true },
  productType: { type: String, required: true, default: 'ai-sales-assistant' },
  namespace: { type: String, required: true },
  integrations: {
    shopify: { type: Boolean, default: false },
    crm: { type: Boolean, default: false }
  }
}, { timestamps: true })

export const ProductInstance: Model<IProductInstance> = mongoose.models.ProductInstance || mongoose.model('ProductInstance', ProductInstanceSchema)