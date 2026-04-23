# API de Teste - Estágio em Programação

Você recebeu uma API base para utilizar neste teste.

Seu objetivo é executar o projeto localmente e realizar as alterações solicitadas nas instruções da missão.

## Tecnologia utilizada

- Node.js
- Express

## Como rodar localmente

Instale as dependências:

```bash
npm install
```

Inicie o servidor:

```bash
node app.js
```

Se estiver tudo certo, o terminal deve mostrar:

```bash
Example app listening on port 3009
```

## URL local da API

Servidor local:

```text
http://localhost:3009
```

Exemplo de rota disponível:

```text
GET http://localhost:3009/students
```

## Como testar no Insomnia ou Postman

Com o servidor rodando, crie uma requisição do tipo `GET` para:

```text
http://localhost:3009/students
```

Envie a requisição e verifique se a API retorna a lista em JSON.

## Onde alterar ou criar novas funções

As rotas da API estão no arquivo [app.js]
Se for necessário criar uma nova funcionalidade, o ponto inicial é adicionar uma nova rota nesse arquivo.

Exemplo:

```js
app.get('/nova-rota', (req, res) => {
  res.json({ message: 'Nova rota funcionando' })
})
```

## Missões

### Instruções Iniciais
Você pode usar ORM como o https://typeorm.io ou fazer a leitura diretamente no banco.

O código desenvolvido para a missão deve ser versionado e disponibilizado no GitHub.

Você pode utilizar IA para desenvolvimento, desde que consiga entender e explicar o código criado.


### Missão 1

A rota de estudantes atualmente retorna dados mockados no código.

Sua missão é alterar essa funcionalidade para ler os estudantes de um banco SQLite.


### Missão 2

Crie um endpoint para salvar novos estudantes no banco de dados.

Você pode definir a estrutura da rota e a forma de persistência da maneira que considerar mais adequada.

## Importante

Sempre que o arquivo `app.js` for alterado, o servidor deve ser reiniciado para carregar as mudanças.

Pare o servidor no terminal com:

```bash
Ctrl + C
```

Depois inicie novamente:

```bash
node app.js
```

## Observação para testes

Se uma rota retornar `404 Not Found` no Insomnia, verifique:

- se o servidor está rodando
- se a URL está correta
- se o servidor foi reiniciado após a última alteração

![alt text](image.png)
