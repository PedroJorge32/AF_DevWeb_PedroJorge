# Gestor Financeiro Pessoal

Aplicação para controle financeiro pessoal: cadastro de receitas e despesas com
categoria, data e valor, lista com filtro e cores por categoria, saldo e gráfico de
pizza dos gastos por categoria.

- **Frontend:** Angular (criado com Angular CLI), componentes + serviço `TransacaoService`
- **Backend:** Node.js + Express + Mongoose, API REST
- **Banco:** MongoDB Atlas (string de conexão e porta no `.env`)

## Estrutura

```
backend/
  server.js            API REST (modelo Transacao + rotas)
  .env.example         modelo do .env (MONGODB_URI e PORT)
frontend/src/app/       (ng new + ng g)
  transacao-interface.ts         interface Transacao + cores das categorias
  transacao-service.ts           TransacaoService: consumo da API (GET, POST, DELETE)
  financeiro/                    componente único (rota /financeiro): saldo, formulário,
                                 lista com filtro e gráfico de pizza (bônus)
  app.routes.ts                  rotas: "/" redireciona para /financeiro
```

## Rotas da API

| Verbo  | Rota               | O que faz                                  |
|--------|--------------------|--------------------------------------------|
| GET    | /transacoes        | lista (aceita `?categoria=Lazer`)          |
| GET    | /transacoes/:id    | busca uma                                  |
| POST   | /transacoes        | cria                                       |
| PUT    | /transacoes/:id    | atualiza                                   |
| DELETE | /transacoes/:id    | exclui                                     |
| GET    | /saldo             | `{ entradas, saidas, saldo }`              |
| GET    | /categorias        | lista de categorias aceitas                |

Exemplo de corpo (POST/PUT):

```json
{ "descricao": "Mercado", "valor": 450.9, "tipo": "saida", "categoria": "Alimentação", "data": "2026-11-25" }
```

## Como rodar

1. Backend (terminal 1):
   ```
   cd backend
   npm install
   copy .env.example .env    (e preencha a MONGODB_URI)
   npm start                 → http://localhost:3000
   ```
2. Frontend (terminal 2):
   ```
   cd frontend
   npm install
   npm start                 → http://localhost:4200/financeiro
   ```
