// Mock integration data — simulates Shopify + CRM responses

export interface ShopifyOrder {
  id: string
  customer: string
  amount: number
  status: 'shipped' | 'processing' | 'delivered' | 'cancelled'
  date: string
}

export interface CRMContact {
  id: string
  name: string
  company: string
  dealValue: number
  stage: 'lead' | 'qualified' | 'proposal' | 'closed'
}

export function getMockShopifyOrders(): ShopifyOrder[] {
  return [
    { id: '#1001', customer: 'John Doe', amount: 299, status: 'shipped', date: '2024-01-15' },
    { id: '#1002', customer: 'Jane Smith', amount: 149, status: 'processing', date: '2024-01-16' },
    { id: '#1003', customer: 'Bob Wilson', amount: 599, status: 'delivered', date: '2024-01-14' },
    { id: '#1004', customer: 'Alice Brown', amount: 89, status: 'cancelled', date: '2024-01-13' }
  ]
}

export function getMockCRMContacts(): CRMContact[] {
  return [
    { id: 'c1', name: 'John Doe', company: 'Acme Corp', dealValue: 12000, stage: 'proposal' },
    { id: 'c2', name: 'Jane Smith', company: 'Beta Inc', dealValue: 8500, stage: 'qualified' },
    { id: 'c3', name: 'Acme Ltd', company: 'Gamma LLC', dealValue: 6200, stage: 'lead' },
    { id: 'c4', name: 'Delta Corp', company: 'Delta Corp', dealValue: 15000, stage: 'closed' }
  ]
}

export function getIntegrationContext(integrations: {
  shopify: boolean
  crm: boolean
}): string {
  const parts: string[] = []

  if (integrations.shopify) {
    const orders = getMockShopifyOrders()
    parts.push(`SHOPIFY ORDERS DATA:\n${orders
      .map(o => `- Order ${o.id}: ${o.customer}, $${o.amount}, Status: ${o.status}, Date: ${o.date}`)
      .join('\n')}`)
  }

  if (integrations.crm) {
    const contacts = getMockCRMContacts()
    parts.push(`CRM CONTACTS DATA:\n${contacts
      .map(c => `- ${c.name} (${c.company}): Deal $${c.dealValue}, Stage: ${c.stage}`)
      .join('\n')}`)
  }

  if (parts.length === 0) {
    return 'No integrations are currently enabled for this project.'
  }

  return parts.join('\n\n')
}