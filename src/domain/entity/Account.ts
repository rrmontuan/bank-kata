import crypto from 'crypto'

export class Account {
  private constructor(
    private readonly id: string,
    private readonly holder: string
  ) {}

  static create(holder: string): Account {
    return new Account(crypto.randomUUID(), holder)
  }

  static restore(id: string, holder: string): Account {
    return new Account(id, holder)
  }

  getId(): string {
    return this.id
  }

  getName(): string {
    return this.holder
  }
}
