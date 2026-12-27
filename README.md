# Web Chat Assistant (Protótipo)

Protótipo de assistente conversacional com IA para auxiliar na navegação e consulta de produtos em um e-commerce.

## Sobre

Modelo de assistente de IA para auxiliar usuários na busca por produtos de um site, concendo informações sobre produtos do sistema e redirecionando automaticamente para as páginas do site.

## Estrutura do Projeto
- `frontend/`: Servidor nginx com React + build em Vite.
- `mock-api/`: API simulada com dados de produtos (`products.json`).
- `n8n/`: Exportação do fluxo de automação (`workflow.json.json`).
- `ngrok`: serviço de tunelamento para hesposição do n8n.
- `docker-compose.yml`: Orquestração dos serviços em containers.

## Pré-requisitos
- Docker e Docker Compose instalados
- Conta e authtoken do ngrok

## Utilização
1. Criar imagens dos serviços
- Frontend (Endpoint de workflow publicado)
```shell
docker build --build-arg VITE_N8N_ENDPOINT="<endpoint_do_webhook_n8n>" -t frontend:1.0 .
```
- API Fake
```shell
docker build -t json-server:1.0 .
```
2. Configurar a variável `NGROK_AUTHTOKEN` em um arquivo `.env` na raiz.
3. Subir os serviços com `docker compose up -d`.

## Observações do Protótipo
- Os dados de `mock-api/products.example.json` são fictícios para demonstração.
