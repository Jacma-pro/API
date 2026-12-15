---
marp: true
theme: gaia
markdown.marp.enableHtml: true
paginate: true
_paginate: false  
style: @import url('https://unpkg.com/tailwindcss@^2/dist/utilities.min.css');
---
<style>
  section {
    background-color: #fefefe;
    color: #333;
  }
</style>

<!-- _class: lead -->
<!-- _color: #555 -->

# Les API rest

![bg right contain](../images/api-rest.png)


---

# C'est quoi une API ?

### Application Programming Interface
=> Communiquer entre deux applications sans se soucier de la manière dont l'autre est codée

### Techno possibles ?
    - REST (HTTP => Texte ou JSON)
    - SOAP (XML)
    - GraphQL (auto-documentation en MBA 1)
    - RPC (Données binaires type protobuf)
    - ...

---

# C'est quoi une API REST ?

REST = REpresentational State Transfer

Une manière uniforme mais non obligatoire de faire des API

RestFul = API REST respectant les principes de REST (Fin de blague)
    - Stateless
    - Uniform Interface
    - Cacheable
    - Client-Server
    - Layered System
    - Code on demand (optionnel)

---

![bg w:80%](../images/API-format.jpg)

---

![bg w:80%](../images/restaurantsAPI.jpg)

---

# Express

Framework NodeJS pour faire des serveur HTTP

```js
const express = require('express')
const app = express()
const port = 3000

app.get('/hello', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`)
})
```

---

# Description de l'API

Donc "/hello" est une route d'API

requête HTTP GET sur "/hello" 
    => réponse "Hello World!" + Code 200

Cette API est REST car elle respecte les principes de REST

Donc le format type ne décrit pas une API REST à lui seul


---

# Comment tester une API ?

- Postman
- Insomnia
- curl
- Rest Client VSCode
- fetch avec node ou navigateur
- hoppscotch
- bruno

---

# Les headless CMS

**CMS** = Content Management System

\+ **headless** = sans interface graphique

= **API sans coder**

C'est *Wordpress* sans le front / Thème

Nous on va utiliser **Strapi**

---

# TP - Strapi Cinema

- Créer un projet Strapi
- Créer un modèle Movie avec les champs suivants :
    - title (string)
    - description (text)
    - releaseDate (date)
    - director (string)
    - actors (relation avec le modèle Actor)
- Créer un modèle Actor

---

# TP - Strapi Cinema

Récupérer les films et acteurs via l'API REST de TMDb API
et les insérer dans notre API Strapi Cinema

https://developers.themoviedb.org/3/getting-started/introduction

Token API ?
Requêtes HTTP ?
Pagination ?
Droits d'accès ?

---

# TP - Strapi Cinema

Créer un fichier requests.http et créer un fichier de documentation pour :

- Récupérer les films de TMDb
- Insérer les films dans Strapi
- Récupérer les acteurs de TMDb
- Insérer les acteurs dans Strapi
- récupérer les films de Strapi qui commencent par un "H"

---

# TP - Strapi Cinema

- afficher les acteurs de chaques films
- afficher le nom et prénom des acteurs de chaques films
- Donner l'accès à l'API Strapi par un token
- Donner l'accès à l'API Strapi par un login / mot de passe
- Requêter vos données avec GraphQL

---

# TP - Strapi Cinema

- Activer la documentation OpenAPI de Strapi
- A vous de jouer grâce à express et Appollo Server