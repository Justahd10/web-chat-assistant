# Contrato de API

## Respostas de erros

```json
{
    "type": "abc",
    "status": "abc",
    "code": "abc",
    "errors": [],
}
```

- `type` (string): Endereço da página explicativa do erro com base no tipo
- `status` (number): Status code de erro da resposta
- `code` (string): Identificador do erro específico
- `errors` (array | string | number): Dado ou itens responsáveis pelo  erro (quando houver)

## Rotas

### Agentes de IA

#### POST

- **Título**: Envio de mensagem para agente
- **Finalidade**: Enviar mensagem do usuário para assistente da loja
- **URL**: `/api/agents/message`
- **Request**:
    ```json
    {
      "headers": {
        "Content-Type": "application/json"
      }
    }
    ```
- **Response - Geração de resposta bem-sucedidade**
  - **Status**: `200`
  - **Estrutura - Somente resposta textual**:
    ```json
    {
      "timestamp": "abc",
      "output": {
        "message": "abc",
        "navigationKey": null
      }
    }
    ```
  - **Estrutura - Resposta textual e indicação de navegação**:
    ```json
    {
      "timestamp": "abc",
      "output": {
        "message": "abc",
        "navigationKey": "abc"
      }
    }
    ```