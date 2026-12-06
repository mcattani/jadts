# JADTS - Just Another Dev Tools Site

Colección de herramientas web para desarrolladores.

El proyecto está actualmente **en construcción**. [The Nerdy Apprentice](https://thenerdyapprentice.blogspot.com/)

![Status](https://img.shields.io/badge/Status-En%20Construcción-orange) ![License](https://img.shields.io/badge/License-GPL--3.0-blue) ![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?logo=nodedotjs&logoColor=white) ![React](https://img.shields.io/badge/React-^19.2.7-61DAFB?logo=react&logoColor=white) ![Vite](https://img.shields.io/badge/Vite-^8.1.5-646CFF?logo=vite&logoColor=white) ![Bootstrap](https://img.shields.io/badge/Bootstrap-^5.3.8-7952B3?logo=bootstrap&logoColor=white) ![Netlify](https://img.shields.io/badge/Hosted-Netlify-00C7B7?logo=netlify&logoColor=white)

## Descripción

**JADTS** es una aplicación web moderna que proporciona un conjunto de herramientas útiles para desarrolladores. Incluye generadores, codificadores, y utilidades criptográficas, todo integrado en una única interfaz intuitiva y fácil de usar.

## Características

- **Interfaz moderna y oscura** - Diseño limpio con Bootstrap 5
- **Rápido y responsivo** - Construido con Vite 8.1 y React 19.2
- **Búsqueda integrada** - Encuentra herramientas fácilmente
- **Totalmente responsivo** - Funciona en cualquier dispositivo
- **Code Splitting** - Lazy loading de páginas para mejor performance
- **SEO dinámico por página** - Títulos y metadatos gestionados con react-helmet-async
- **Sin backend** - Todo funciona en el cliente

## Herramientas Disponibles

### Generadores
- **Lorem Ipsum** - Generador de texto Lorem Ipsum
- **UUID** - Generador de identificadores únicos universales
- **Contraseñas** - Generador de contraseñas seguras
- **Códigos QR** - Generador de códigos QR
- **BIP-39** - Generador de frases mnemónicas compatibles con BIP-39
- **Claves RSA** - Generador de pares de claves RSA en formato PEM (2048, 3072 o 4096 bits)

### Formatters
- **JSONFormatter** - Formateador y validador de JSON
- **SQLFormatter** - Formateador y minificador de consultas SQL

### Criptografía y Codificación
- **Base64** - Codificador/Decodificador Base64
- **URL** - Codifica y decodifica URLs y componentes mediante percent-encoding
- **Hash Generator** - Generador de hashes (MD5, SHA-1, SHA-224, SHA-256, SHA-384, SHA-512 y SHA-3)
- **HMAC Generator** - Generador de códigos de autenticación de mensajes
- **Multi Cipher** - Encriptación/desencriptación con múltiples algoritmos (AES, TripleDES, DES, Rabbit, RC4 y RC4Drop)
- **JWT** - Generador y decodificador de JSON Web Tokens
- **Bcrypt** - Generador y validador de hashes Bcrypt
- **BIP-39 Validador** - Valida frases mnemónicas compatibles con BIP-39

## Stack Tecnológico

La siguiente lista refleja las versiones declaradas en `package.json` y queda alineada con la configuración actual del proyecto.

### Frontend
- **React** ^19.2.7 - Librería de UI
- **React DOM** ^19.2.7 - Renderizado del cliente
- **React Router** ^7.18.1 - Enrutamiento
- **Vite** ^8.1.5 - Bundler y servidor de desarrollo
- **Bootstrap** ^5.3.8 - Framework CSS
- **React Bootstrap** ^2.10.10 - Componentes Bootstrap para React
- **React Helmet Async** ^3.0.0 - Gestión dinámica de SEO y metadatos
- **React Icons** ^5.7.0 - Iconos

### Librerías Especializadas
- **crypto-js** ^4.2.0 - Utilidades criptográficas
- **jose** ^6.2.3 - JWT (JSON Web Tokens)
- **bcryptjs** ^3.0.3 - Hashing Bcrypt
- **node-forge** ^1.4.4 - Generación y manejo de claves RSA
- **uuid** ^14.0.1 - Generación de UUIDs
- **react-qr-code** ^2.2.0 - Generador de códigos QR
- **lorem-ipsum** ^3.0.0 - Generador de Lorem Ipsum
- **sql-formatter** ^15.8.2 - Formateador de consultas SQL
- **@scure/bip39** ^2.2.0 - Generador de frases mnemónicas compatibles con BIP-39

### Herramientas de Desarrollo
- **ESLint** ^10.7.0 - Linter de JavaScript
- **@eslint/js** ^10.0.1 - Configuración base de ESLint
- **eslint-plugin-react-hooks** ^7.1.1 - Reglas de hooks para React
- **eslint-plugin-react-refresh** ^0.5.3 - Validación de refresh en React
- **@vitejs/plugin-react** ^6.0.3 - Plugin de React para Vite
- **@types/react** ^19.2.17 - Tipos de React
- **@types/react-dom** ^19.2.3 - Tipos de React DOM
- **globals** ^17.7.0 - Variables globales para ESLint

## Instalación

### Requisitos Previos
- Node.js 18+ 
- npm o yarn

### Pasos

1. Clona el repositorio
```bash
git clone https://github.com/mcattani/jadts.git
cd jadts
```

2. Instala las dependencias
```bash
npm install
```

3. Inicia el servidor de desarrollo
```bash
npm run dev
```

4. Abre tu navegador en `http://localhost:5173`

## Comandos Disponibles

```bash
# Desarrollo con hot reload
npm run dev

# Construcción para producción
npm run build

# Vista previa del build de producción
npm run preview
```

## Estructura del Proyecto

```
src/
├── pages/
│   ├── generadores/      # Generadores de contenido
│   ├── encoders/         # Codificadores y JWT
│   ├── crypto/           # Herramientas criptográficas
│   ├── formatters/       # Herramientas de formateo
│   └── Home.jsx          # Página principal
├── components/           # Componentes reutilizables
├── layout/              # Componentes de layout
├── tools.js             # Configuración de herramientas
├── App.jsx              # Componente principal
└── main.jsx             # Punto de entrada
```

## Diseño

- **Tema**: Modo oscuro (Dark Mode)
- **UI Framework**: Bootstrap 5 + React Bootstrap
- **Iconos**: React Icons (Font Awesome)
- **Responsivo**: Adaptado a todos los tamaños de pantalla


## Más Información

Para más detalles sobre este proyecto y otros contenidos relacionados, visita:
- [The Nerdy Apprentice Blog](https://thenerdyapprentice.blogspot.com/)

## Licencia

Este proyecto está licenciado bajo la Licencia Pública General de GNU versión 3.0 (GPL-3.0). Consulta el archivo [LICENSE](LICENSE) para más detalles.
