# language: pt
Funcionalidade: API de posts
  Como pessoa desenvolvedora
  Quero validar os endpoints de posts
  Para garantir que a API responde conforme esperado

  Cenário: Consultar um post existente
    Quando envio uma requisição "GET" para "/posts/1"
    Então o status da resposta deve ser 200
    E o campo "id" do JSON deve ser 1
    E o campo "title" do JSON não deve estar vazio

  Cenário: Criar um post
    Quando envio uma requisição "POST" para "/posts" com o corpo:
      """
      {
        "title": "Post de teste",
        "body": "Criado pelo framework de testes",
        "userId": 1
      }
      """
    Então o status da resposta deve ser 201
    E o campo "title" do JSON deve ser "Post de teste"