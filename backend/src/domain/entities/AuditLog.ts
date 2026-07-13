export class AuditLog {
  constructor(
    public readonly id: string,
    public readonly userId: string,
    public readonly action: string,
    public readonly resource: string,
    public readonly resourceId: string,
    public readonly details: Record<string, unknown>,
    public readonly ipAddress: string,
    public readonly userAgent: string,
    public readonly createdAt: Date = new Date()
  ) {}
}
