export interface UseCase<TParams = void, TResult = void> {
  execute(params: TParams): Promise<TResult>
}

export type UseCaseParams<T = void> = T extends void ? void : T
