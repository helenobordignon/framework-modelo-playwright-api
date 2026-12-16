# language: it
Funzionalità: API dei post
  Come sviluppatrice o sviluppatore
  Voglio verificare gli endpoint dei post
  Affinché l'API risponda come previsto

  Scenario: Consultare un post esistente
    Quando invio una richiesta "GET" a "/posts/1"
    Allora lo stato della risposta deve essere 200
    E il campo "id" del JSON deve essere 1
    E il campo "title" del JSON non deve essere vuoto

  Scenario: Creare un post
    Quando invio una richiesta "POST" a "/posts" con il corpo:
      """
      {
        "title": "Post di prova",
        "body": "Creato dal framework di test",
        "userId": 1
      }
      """
    Allora lo stato della risposta deve essere 201
    E il campo "title" del JSON deve essere "Post di prova"