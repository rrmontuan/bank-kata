# Bank Kata - Outside-In TDD + Clean Architecture

Este projeto foi criado com o objetivo de exercitar a abordagem **Outside-In do TDD**, também conhecida como **London School of TDD**, baseada no [Bank Kata da Codurance](https://www.codurance.com/katas/bank).

A proposta original do kata foi adaptada para incorporar práticas de **Clean Architecture**, de forma a separar claramente as responsabilidades entre camadas, facilitando a manutenção, testes e evolução da aplicação.

## Objetivos do exercício

- Praticar o desenvolvimento orientado por testes (**TDD**) seguindo a abordagem **outside-in**, começando pelo teste de aceitação e, à medida que os testes falham, indo para implementações mais internas.
- Aplicar os princípios da **Clean Architecture**, como:
  - Separação entre camadas de domínio, aplicação e infraestrutura.
  - Uso de interfaces para dependências externas (inversão de dependência).

## Ajustes em relação ao kata original

- Introdução de **casos de uso (use cases)** para encapsular as regras de negócio.
- Uso de **entities** para representar os conceitos centrais do domínio, como `Account` e `Transaction`.

## Como rodar os testes

```bash
# Instale as dependências
npm install

# Rode o exemplo
npx ts-node src/index.ts

# Execute os testes
npm test
