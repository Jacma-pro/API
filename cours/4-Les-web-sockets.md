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

# Les websockets

![bg right w:80% ](../images/socketio.png)

---

## A quoi ça sert ?

Un **pong** sans le **ping**

- Jeux en ligne
- chat
- push notifications
- news en temps réel
- pari en ligne

![bg right  w:60%](../images/messenger.jpeg)

---

## C'est facile ?

WS !== Nous === Socket.io

if(protocole websocket) ok
else protocole http (polling)

Donc oui, ce n'est pas si magique que ça

Mais ça change tout ! 

---

## Qu'est ce que Socket.io ?

### Server

Création d'un serveur websocket

```js
const http = require('http');
const server = http.createServer();
const io = require('socket.io')(server);

io.on('connection', (socket) => {
  console.log('a user connected');
});

server.listen(3000);
```

---

## Qu'est ce que Socket.io ?

### Client
    
```js
const socket = io('http://localhost:3000');

socket.on('connect', () => {
  console.log('connected');
});

socket.on('disconnect', () => {
  console.log('disconnected');
});
```

---

## Qu'est ce que Socket.io ?

### Server

```js
io.on('connection', (socket) => {
  console.log('a user connected');

  socket.emit('message', 'Hello world');

  socket.on('disconnect', () => {
    console.log('user disconnected');
  });
});
```

---

## Qu'est ce que Socket.io ?

### Client

```js
socket.on('message', () => {
  console.log('disconnected');
  socket.emit('message', 'Hello world');
});
```

---

## C'est tout ?

- moyens de communication entre le client et le serveur
- rooms
- reconnexion ?
- authentification ?