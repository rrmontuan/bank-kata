import { Account } from './Account'

describe('Account', () => {
  describe('create', () => {
    it('should create a new account with a random UUID and holder name', () => {
      const holder = 'John Doe'
      const account = Account.create(holder)
      
      expect(account.getId()).toBeDefined()
      expect(account.getId()).toHaveLength(36)
      expect(account.getName()).toBe(holder)
    })
  })

  describe('restore', () => {
    it('should restore an account with provided id and holder name', () => {
      const id = '123e4567-e89b-12d3-a456-426614174000'
      const holder = 'John Doe'
      
      const account = Account.restore(id, holder)
      
      expect(account.getId()).toBe(id)
      expect(account.getName()).toBe(holder)
    })
  })

  describe('getId', () => {
    it('should return the account id', () => {
      const id = '123e4567-e89b-12d3-a456-426614174000'
      const holder = 'John Doe'
      
      const account = Account.restore(id, holder)
      
      expect(account.getId()).toBe(id)
    })
  })

  describe('getName', () => {
    it('should return the holder name', () => {
      const holder = 'John Doe'
      const account = Account.create(holder)
      
      expect(account.getName()).toBe(holder)
    })
  })
}) 