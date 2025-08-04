import { Account } from "../../domain/entity/Account";
import { InMemoryAccountRepository } from "../../infrastructure/repository/InMemoryAccountRepository";
import { CreateAccount } from "./CreateAccount";

jest.mock('crypto', () => ({
  randomUUID: jest.fn().mockReturnValue('b4e20de6-05a0-4008-b855-d43226247c2d')
}))

describe('CreateAccount', () => {
  it('should create an account', async () => {
    const accountRepository = new InMemoryAccountRepository()
    const spy = jest.spyOn(accountRepository, 'save')
    
    const createAccount = new CreateAccount(accountRepository)
    await createAccount.execute({ holder: 'John Doe' })

    const account = Account.restore('b4e20de6-05a0-4008-b855-d43226247c2d', 'John Doe')

    expect(spy).toHaveBeenCalledWith(account)
  })
})