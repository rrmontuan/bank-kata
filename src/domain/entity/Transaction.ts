export class Transaction {
  constructor(
    private readonly accountId: string,
    private readonly amount: number,
    private readonly createdAt: Date = new Date()
  ) {}

  getAccountId(): string {
    return this.accountId;
  }

  getAmount(): number {
    return this.amount;
  }

  getCreatedAt(): Date {
    return this.createdAt;
  }
} 
