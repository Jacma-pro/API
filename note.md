# API

 Ce qui est important c'est L'API REST.

### C'est quoi une API REST ?

REST = REpresentational State Transfer

## Methodes HTTP

Method | URL | Description
--- | --- | ---
GET | /api/notes | Récupérer toutes les notes
POST | /api/notes | Créer une nouvelle note
PUT | /api/notes/{id} | Mettre à jour une note existante
DELETE | /api/notes/{id} | Supprimer une note existante

## Express

Framework Node.js pour créer des applications web et des API RESTful.

Exemple:
```javascript
const express = require('express');
const app = express();
const port = 3000;

app.get('/api/notes', (req, res) => {
  // Récupérer toutes les notes
  res.send('Récupérer toutes les notes');
});

app.listen(port, () => {
  console.log(`Serveur en écoute sur http://localhost:${port}`);
});
```

## Description de l'API

Donc "/hello" est une route d'API

requête HTTP GET sur "/hello" Réponse: "Hello World!" + Code 200

Cette API est REST car elle respecte les principes REST

Donc le format type ne décrit pas une API REST à lui seul.

### Comment tester l'API ?

- Postman
- Insomnia
- curl
- Rest Client VS Code
- fetch avec node ou navigateur
- hoppscotch
- bruno

## Les headless CMS

CMS = Content Management System

+ headless = sans interface graphique

= API sans coder

C'est Wordpress sans le front / Thème.

Nous on va utiliser Strapi pour créer notre API REST.x