import { Account } from "../../domain/entity/Account";
import { InMemoryAccountRepository } from "./InMemoryAccountRepository";

describe('InMemoryAccountRepository', () => {
  it('should persist and retrieve an account', async () => {
    const repository = new InMemoryAccountRepository()
    const account = Account.create('John Doe')
    await await repository.save(account)

    const retrievedAccount = await repository.findById(account.getId())
    expect(retrievedAccount).not.toBeNull()
    expect(retrievedAccount?.getName()).toEqual(account.getName())
  })

  it('should return null if the account is not found', async () => {
    const repository = new InMemoryAccountRepository()
    const retrievedAccount = await repository.findById('non-existent-id')

    expect(retrievedAccount).toBeNull()
  })
})