// Receipts are local demo entries. Never put provider credentials in a Vite client.
export const APP_CONFIG = {
  formatUpiTxnRef: (prefix: string = 'NP') => `${prefix}-DEMO-${crypto.randomUUID()}`,
};
