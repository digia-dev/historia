export class User {
  constructor(
    public readonly id: string,
    public email: string,
    public passwordHash: string,
    public name: string,
    public phone: string,
    public role: 'customer' | 'vip' | 'admin' | 'super_admin',
    public isEmailVerified: boolean = false,
    public isPhoneVerified: boolean = false,
    public consentGiven: boolean = false,
    public consentDate: Date | null = null,
    public createdAt: Date = new Date(),
    public updatedAt: Date = new Date()
  ) {}
}
