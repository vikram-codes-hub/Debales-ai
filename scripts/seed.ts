import mongoose from 'mongoose'
import dotenv from 'dotenv'

dotenv.config({ path: '.env.local' })

const MONGODB_URI = process.env.MONGODB_URI!

// ─── Schemas (inline to avoid import issues in script) ───────────────────────

const UserSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  role: { type: String, enum: ['admin', 'member'], default: 'member' },
  projectIds: [{ type: mongoose.Schema.Types.ObjectId }]
}, { timestamps: true })

const ProjectSchema = new mongoose.Schema({
  name: String,
  slug: { type: String, unique: true },
  ownerId: mongoose.Schema.Types.ObjectId
}, { timestamps: true })

const ProductInstanceSchema = new mongoose.Schema({
  projectId: mongoose.Schema.Types.ObjectId,
  productType: { type: String, default: 'ai-sales-assistant' },
  namespace: String,
  integrations: {
    shopify: { type: Boolean, default: false },
    crm: { type: Boolean, default: false }
  }
}, { timestamps: true })

const ConversationSchema = new mongoose.Schema({
  projectId: mongoose.Schema.Types.ObjectId,
  productInstanceId: mongoose.Schema.Types.ObjectId,
  userId: mongoose.Schema.Types.ObjectId,
  title: { type: String, default: 'New Conversation' }
}, { timestamps: true })

const MessageSchema = new mongoose.Schema({
  conversationId: mongoose.Schema.Types.ObjectId,
  role: { type: String, enum: ['user', 'assistant'] },
  content: String,
  steps: [String]
}, { timestamps: true })

const WidgetSchema = new mongoose.Schema({
  widgetType: { type: String },
  label: { type: String },
  order: { type: Number }
}, { _id: false })

const SectionSchema = new mongoose.Schema({
  id: { type: String },
  title: { type: String },
  widgets: [WidgetSchema]
}, { _id: false })

const DashboardConfigSchema = new mongoose.Schema({
  projectId: { type: mongoose.Schema.Types.ObjectId, unique: true },
  sections: [SectionSchema]
}, { timestamps: true })

// ─── Models ──────────────────────────────────────────────────────────────────

const User = mongoose.models.User || mongoose.model('User', UserSchema)
const Project = mongoose.models.Project || mongoose.model('Project', ProjectSchema)
const ProductInstance = mongoose.models.ProductInstance || mongoose.model('ProductInstance', ProductInstanceSchema)
const Conversation = mongoose.models.Conversation || mongoose.model('Conversation', ConversationSchema)
const Message = mongoose.models.Message || mongoose.model('Message', MessageSchema)
const DashboardConfig = mongoose.models.DashboardConfig || mongoose.model('DashboardConfig', DashboardConfigSchema)

// ─── Seed Function ────────────────────────────────────────────────────────────

async function seed() {
  await mongoose.connect(MONGODB_URI)
  console.log('✅ Connected to MongoDB')

  // Clear existing data
  await Promise.all([
    User.deleteMany({}),
    Project.deleteMany({}),
    ProductInstance.deleteMany({}),
    Conversation.deleteMany({}),
    Message.deleteMany({}),
    DashboardConfig.deleteMany({})
  ])
  console.log('🗑️  Cleared existing data')

  // ─── Create Users ───────────────────────────────────────────────────────────
  const adminUser = await User.create({
    name: 'Alice Admin',
    email: 'alice@debales.ai',
    role: 'admin',
    projectIds: []
  })

  const memberUser = await User.create({
    name: 'Bob Member',
    email: 'bob@debales.ai',
    role: 'member',
    projectIds: []
  })

  console.log('👤 Users created')

  // ─── Create Projects ────────────────────────────────────────────────────────
  const project1 = await Project.create({
    name: 'Acme Store',
    slug: 'acme-store',
    ownerId: adminUser._id
  })

  const project2 = await Project.create({
    name: 'Beta Corp',
    slug: 'beta-corp',
    ownerId: adminUser._id
  })

  console.log('📁 Projects created')

  // ─── Link users to projects ─────────────────────────────────────────────────
  await User.findByIdAndUpdate(adminUser._id, {
    projectIds: [project1._id, project2._id]
  })

  await User.findByIdAndUpdate(memberUser._id, {
    projectIds: [project1._id]
  })

  console.log('🔗 Users linked to projects')

  // ─── Create Product Instances ───────────────────────────────────────────────
  const productInstance1 = await ProductInstance.create({
    projectId: project1._id,
    productType: 'ai-sales-assistant',
    namespace: 'acme-sales',
    integrations: {
      shopify: true,
      crm: false
    }
  })

  const productInstance2 = await ProductInstance.create({
    projectId: project2._id,
    productType: 'ai-sales-assistant',
    namespace: 'beta-sales',
    integrations: {
      shopify: false,
      crm: true
    }
  })

  console.log('🤖 Product instances created')

  // ─── Create Conversations ───────────────────────────────────────────────────
  const conv1 = await Conversation.create({
    projectId: project1._id,
    productInstanceId: productInstance1._id,
    userId: adminUser._id,
    title: 'How do I check my orders?'
  })

  const conv2 = await Conversation.create({
    projectId: project1._id,
    productInstanceId: productInstance1._id,
    userId: memberUser._id,
    title: 'What is my sales pipeline?'
  })

  console.log('💬 Conversations created')

  // ─── Create Messages ────────────────────────────────────────────────────────
  await Message.create({
    conversationId: conv1._id,
    role: 'user',
    content: 'How do I check my recent orders?',
    steps: []
  })

  await Message.create({
    conversationId: conv1._id,
    role: 'assistant',
    content: 'I found 3 recent orders in your Shopify store. Order #1001 is shipped, #1002 is processing, and #1003 is delivered.',
    steps: ['Analyzing request...', 'Fetching Shopify orders...', 'Generating response...']
  })

  await Message.create({
    conversationId: conv2._id,
    role: 'user',
    content: 'Show me my top leads this week',
    steps: []
  })

  await Message.create({
    conversationId: conv2._id,
    role: 'assistant',
    content: 'From your CRM, your top 3 leads this week are: John Doe ($12,000), Jane Smith ($8,500), and Acme Ltd ($6,200).',
    steps: ['Analyzing request...', 'Fetching CRM data...', 'Generating response...']
  })

  console.log('✉️  Messages created')

  // ─── Create Dashboard Config (THE KEY DOCUMENT) ─────────────────────────────
  // This is the document that drives the admin dashboard UI.
  // Edit this in MongoDB Atlas → admin dashboard changes instantly.

  await DashboardConfig.create({
    projectId: project1._id,
    sections: [
      {
        id: 'overview',
        title: 'Overview',
        widgets: [
          { widgetType: 'stats-card', label: 'Total Conversations', order: 1 },
          { widgetType: 'stats-card', label: 'Total Messages', order: 2 },
          { widgetType: 'stats-card', label: 'Active Users', order: 3 }
        ]
      },
      {
        id: 'integrations',
        title: 'Integration Settings',
        widgets: [
          { widgetType: 'integration-toggle', label: 'Shopify Integration', order: 1 },
          { widgetType: 'integration-toggle', label: 'CRM Integration', order: 2 }
        ]
      },
      {
        id: 'activity',
        title: 'Recent Activity',
        widgets: [
          { widgetType: 'conversation-table', label: 'Recent Conversations', order: 1 },
          { widgetType: 'activity-feed', label: 'Activity Feed', order: 2 }
        ]
      }
    ]
  })

  await DashboardConfig.create({
    projectId: project2._id,
    sections: [
      {
        id: 'overview',
        title: 'Overview',
        widgets: [
          { widgetType: 'stats-card', label: 'Total Conversations', order: 1 },
          { widgetType: 'stats-card', label: 'Active Users', order: 2 }
        ]
      },
      {
        id: 'integrations',
        title: 'Integration Settings',
        widgets: [
          { widgetType: 'integration-toggle', label: 'CRM Integration', order: 1 }
        ]
      }
    ]
  })

  console.log('🎛️  Dashboard configs created')

  //Summary 
  console.log('\n✅ Seed complete!\n')
  console.log('👤 Users:')
  console.log('   Admin  → alice@debales.ai  (has access to acme-store + beta-corp)')
  console.log('   Member → bob@debales.ai    (has access to acme-store only)')
  console.log('\n📁 Projects:')
  console.log('   acme-store  → Shopify ON,  CRM OFF')
  console.log('   beta-corp   → Shopify OFF, CRM ON')
  console.log('\n🎛️  Dashboard Config:')
  console.log('   Collection: dashboardconfigs')
  console.log('   Edit "sections" array in MongoDB Atlas → UI changes instantly')
  console.log('\n🔑 Login stub: use email to login (no password required)')

  await mongoose.disconnect()
}

seed().catch(err => {
  console.error('❌ Seed failed:', err)
  process.exit(1)
})