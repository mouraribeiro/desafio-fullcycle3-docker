# Full Cycle Rocks!! - Desafios Docker

## Desafio 1 — Imagem Go no Docker Hub

Imagem Docker com aplicação Go que imprime `Full Cycle Rocks!!`, com menos de 2MB.

**Imagem Docker Hub:** `rayanneemoura/fullcycle`

```bash
docker run rayanneemoura/fullcycle
```

**Saída:**
```
Full Cycle Rocks!!
```

## Desafio 2 — Node.js + Nginx + MySQL

Ao acessar `http://localhost:8080`, o Nginx faz proxy para o Node.js, que insere um nome na tabela `people` do MySQL e retorna a lista completa.

```bash
docker compose up
```

Acesse: [http://localhost:8080](http://localhost:8080)

**Exemplo de retorno:**
```html
<h1>Full Cycle Rocks!</h1>
<ul>
  <li>Alice</li>
  <li>Bob</li>
</ul>
```

## Estrutura do repositório

```
├── docker-compose.yml   # Desafio 2 — orquestração
├── golang/
│   ├── main.go          # Desafio 1 — aplicação Go
│   ├── go.mod
│   └── Dockerfile       # Multi-stage build → imagem < 2MB
├── node/
│   ├── index.js         # Desafio 2 — app Node.js
│   ├── Dockerfile
│   └── package.json
├── nginx/
│   ├── nginx.conf       # Proxy reverso para Node.js
│   └── Dockerfile
└── README.md
```
