# Amine Chbari — Portfolio

![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-F7DF1E?style=flat-square&logo=javascript)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript)
![Angular](https://img.shields.io/badge/Angular-21-DD0031?style=flat-square&logo=angular)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=flat-square&logo=node.js)
![Java](https://img.shields.io/badge/Java-OOP-007396?style=flat-square&logo=java)
![MongoDB](https://img.shields.io/badge/MongoDB-7-47A248?style=flat-square&logo=mongodb)
![Canvas](https://img.shields.io/badge/Canvas-2D-007ACC?style=flat-square)
![Design Patterns](https://img.shields.io/badge/Design%20Patterns-GoF-blue?style=flat-square)

> M1 Ingénierie Logiciel — ISCOD  
> [aminechbaibar@gmail.com](mailto:aminechbaibar@gmail.com)

---

## À propos

Je suis **Amine Chbari**, étudiant en Master 1 Ingénierie Logiciel à l'ISCOD, et alternant support applicatif chez Acteos.

Passionné par le développement web et logiciel, je travaille aussi bien côté **front-end** (Angular, React, JavaScript vanilla) que **back-end** (Node.js, Express, Java). Ce dépôt regroupe des projets allant du jeu Canvas à l'application web complète avec API REST, illustrant ma maîtrise de plusieurs stacks techniques et ma capacité à produire du code propre, maintenable et bien structuré.

---

## Projets

### 🗳️ Vote en temps réel
**`others/vote`** — Node.js · Socket.IO · Webpack

Application de vote en temps réel avec interface admin et interface votant. Les votes sont transmis via WebSocket, les résultats s'actualisent instantanément. Design glassmorphism.

**Points clés :** WebSocket bidirectionnel, séparation admin/votant, gestion des événements `disconnect`, validation des votes côté serveur.

---

### 🚲 V'Lille — Réseau de location de véhicules
**`others/location-velos`** — Java 11 · Maven · Swing · JUnit 5

Simulation d'un réseau de stations de vélos, scooters et véhicules électriques, avec une interface graphique Swing interactive (illustrations vectorielles dessinées en Graphics2D). Le projet démontre **6 design patterns GoF** : Observer, Strategy, State, Decorator, Visitor, Mediator.

**Points clés :** architecture OOP modulaire, 100 tests JUnit 5 avec couverture JaCoCo, stratégies de redistribution (RoundRobin / Random), cycle de vie des véhicules (Available → InUse → Broken → Stolen), GUI Swing avec logo, icônes vélos vectorielles et cartes de stations illustrées.

---

### 🎓 Gestion Étudiants & Groupes
**`others/gestion-etudiants`** — Node.js · Express · MongoDB · Webpack · Pug

Application web full-stack de gestion d'étudiants et de répartition en 1 à 6 groupes. CRUD étudiants, assignation manuelle ou auto-distribution équilibrée, consultation des données en HTML ou JSON sur les mêmes routes via `?json=true`.

**Points clés :** API REST complète (GET / POST / PUT / DELETE + assign / auto-assign / empty-all), Mongoose ODM, templates Pug, build Webpack client → `server/public`, scripts `npm run dev` / `npm run watch` pour développement avec hot reload.

---

### 🏨 Réservation de motel
**`others/motel reservation`** — Angular 21 · Node.js · Express · REST API

Application full-stack de gestion de réservations hôtelières. Front-end Angular avec formulaires réactifs, routing et services HTTP. Back-end Express avec API REST, validation et sanitisation des entrées.

**Points clés :** Angular 21 (NgModule, Router, Reactive Forms), API REST CRUD, validation serveur, proxy Angular dev, design responsive.

---

### 🛍️ Boutique en ligne
**`others/boutique`** — React · Webpack · JavaScript

Interface e-commerce construite avec React et bundlée via Webpack. Gestion de l'état, composants réutilisables, navigation entre les vues.

**Points clés :** React composants, state management, Webpack 5 configuration, CSS modules.

---

### 🎮 Pandemic (Jeu de plateau)
**`games/pandemic`** — Java · OOP

Simulation du jeu de société Pandemic en Java orienté objet. Gestion des épidémies, propagation des maladies, actions des joueurs et conditions de victoire/défaite.

**Points clés :** Héritage, encapsulation, design patterns, parsing JSON, algorithmes de propagation (DFS outbreak), optimisation O(n³) → O(n) via HashMap.

---

### 🕹️ Pong Arcade
**`games/pong`** — JavaScript · Canvas 2D · Webpack

Pong 2 joueurs en JavaScript vanilla avec thème arcade pixel. Effets néon, scanlines CRT, police Press Start 2P. Premier à 7 points gagne. La balle accélère de 8% à chaque rebond.

**Points clés :** Game loop `requestAnimationFrame`, collision AABB, héritage ES6, champs privés, thème neon/CRT.

---

### 🎯 Hit the Target
**`games/hit the target`** — JavaScript · Canvas 2D · Webpack

Jeu de tir à l'arc avec cibles mobiles, oiseaux voleurs et paquets de flèches bonus. Scoring par zone (10 à 50 pts selon la précision), rendu nocturne étoilé, flash messages animés.

**Points clés :** AABB + collision euclidienne, spawn system par compteur de frames, champs privés ES2022, sky gradient + étoiles procédurales.

---

## Stack technique

| Domaine | Technologies |
|---------|-------------|
| Front-end | Angular 21, React, JavaScript ES2022, TypeScript, HTML5/CSS3, Pug |
| Back-end | Node.js, Express, Socket.IO, MongoDB / Mongoose |
| Desktop / GUI | Java Swing, Graphics2D vectoriel |
| Design patterns | Observer, Strategy, State, Decorator, Visitor, Mediator |
| Jeux | Canvas 2D API, requestAnimationFrame, AABB collision |
| Tests | JUnit 5, JaCoCo |
| Build | Maven, Webpack 5, Babel, npm |
| Langages | JavaScript, TypeScript, Java, PHP |
| Outils | Git, VS Code, Webpack DevServer |

---

## Contact

- **Email :** [aminechbaibar@gmail.com](mailto:aminechbaibar@gmail.com)
- **Formation :** M1 Ingénierie Logiciel — ISCOD
- **Disponibilité :** Alternance (recherche active)
