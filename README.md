# 🧩 API CRUD de Produtos (Node.js + Express)

Atividade Prática 01 — CRUD completo com boas práticas de rotas, validação e códigos HTTP.

## 📦 Requisitos
- Node.js 18+
- Postman (para testar as rotas)

## 🚀 Como rodar
```bash
npm install
npm run dev
# ou
npm start
```

Servidor: `http://localhost:3000`

## 🔗 Rotas
- `POST /produtos` — cria produto (201)
- `GET /produtos` — lista todos
- `GET /produtos/:id` — busca por ID (404 se não achar)
- `PUT /produtos/:id` — atualiza tudo (nome e preco)
- `PATCH /produtos/:id` — atualiza parcialmente
- `DELETE /produtos/:id` — exclui (204 sem corpo)

### Exemplo de corpo (POST/PUT)
```json
{
  "nome": "Café 500g",
  "preco": 19.9
}
```

### Exemplo de corpo (PATCH)
```json
{ "preco": 21.5 }
```

## ✅ Regras e códigos HTTP
- IDs numéricos e positivos.
- `201` ao criar (com `Location: /produtos/:id`).
- `204` ao excluir com sucesso (sem corpo).
- `404` para produto não encontrado.
- `400` para corpo/parâmetros inválidos.

## 🧪 Postman
Uma coleção Postman está inclusa no repositório: `postman/aula_08_pi2_2025.postman_collection.json`.
Importe e teste todas as rotas.
