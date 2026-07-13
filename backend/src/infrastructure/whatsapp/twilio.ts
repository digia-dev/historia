import { getEnv } from '@config/env'

export class WhatsAppService {
  private twilioAccountSid: string
  private twilioAuthToken: string
  private twilioFrom: string

  constructor() {
    const env = getEnv()
    this.twilioAccountSid = env.TWILIO_ACCOUNT_SID ?? ''
    this.twilioAuthToken = env.TWILIO_AUTH_TOKEN ?? ''
    this.twilioFrom = env.TWILIO_WHATSAPP_FROM ?? ''
  }

  async sendMessage(to: string, body: string): Promise<void> {
    if (!this.twilioAccountSid || !this.twilioAuthToken) {
      console.log('[WhatsApp Mock] Would send:', { to, body })
      return
    }

    const res = await fetch(
      `https://api.twilio.com/2010-04-01/Accounts/${this.twilioAccountSid}/Messages.json`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          Authorization: `Basic ${Buffer.from(
            `${this.twilioAccountSid}:${this.twilioAuthToken}`
          ).toString('base64')}`,
        },
        body: new URLSearchParams({
          To: `whatsapp:${to}`,
          From: this.twilioFrom,
          Body: body,
        }),
      }
    )

    if (!res.ok) {
      console.error('Twilio WhatsApp error:', await res.text())
    }
  }
}
