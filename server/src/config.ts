export const config = {
  port: Number(process.env.PORT) || 3001,
  customerId: process.env.MOCK_CUSTOMER_ID || 'cust_thandi_nkosi',
} as const
