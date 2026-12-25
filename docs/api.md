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

### Produtos

#### GET

- **Título**: Consultar produtos
- **Finalidade**: Consultar todos os produtos da loja ou com parâmetros de buscsa
- **URL**: `/api/product_collections/:collectionSlug`
- **Request**:
  ```json
  {
    "headers": {
      "Content-Type": "application/json"
    }
  }
  ```
- **Path Parameters**:
  - `collectionSlug`: Slug de uma coleção de um produto
- **Response - Busca bem-sucedida com resultados**:
  - **Status**: `200`
  - **Estrutura**:
    ```json
    {
      "timestamp": "abc",
      "products": [
        {
          "identify": {

          },
          "price": {

          },
          "media": {

          },
          "attributes": {

          }
        }
      ]
    }
    ```
- **Response - Busca bem-sucedida sem resultados**:
  - **Status**: `204`

---

- **Título**: Consultar produtos por nome
- **Finalidade**: Buscar produtos por termo de consulta
- **URL**: `/api/products?`
- **Request**:
  ```json
  {
    "headers": {
      "Content-Type": "application/json"
    }
  }
  ```
- **Query Parameters**:
  - `name`: Expressão regex do nome do produto
- **Response - Busca bem-sucedida com resultados**:
  - **Status**: `200`
  - **Estrutura**:
    ```json
    {
      "timestamp": "abc",
      "products": [
        {
          "identify": {

          },
          "price": {

          },
          "media": {

          },
          "attributes": {

          }
        }
      ]
    }
    ```
- **Response - Busca bem-sucedida sem resultados**:
  - **Status**: `204`