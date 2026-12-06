import {
    FaKey, FaQrcode, FaFont,
    FaHashtag, FaExchangeAlt,
    FaFingerprint, FaShieldAlt,
    FaLock, FaIdCard, FaFileCode,
    FaUserLock, FaDatabase, FaLink,
    FaSeedling, FaCheckDouble, FaKeyboard
} from "react-icons/fa";

export const tools = [
    {
        name: "Lorem Ipsum",
        path: "/loremipsum",
        icon: FaFont,
        category: "Generadores",
        description: "Generador de texto Lorem Ipsum"
    },
    {
        name: "UUID",
        path: "/uuidgenerator",
        icon: FaHashtag,
        category: "Generadores",
        description: "Generador de UUIDs"
    },
    {
        name: "Passwords",
        path: "/passgenerator",
        icon: FaKeyboard,
        category: "Generadores",
        description: "Generador de contraseñas"
    },
    {
        name: "QR",
        path: "/qrcodegenerator",
        icon: FaQrcode,
        category: "Generadores",
        description: "Generador de códigos QR"
    },
    {
        name: "Base64",
        path: "/base64mod",
        icon: FaExchangeAlt,
        category: "Encoders",
        description: "Codificador y Decodificador Base64"
    },
    {
        name: "Hash Gen",
        path: "/hashgenmod",
        icon: FaFingerprint,
        category: "Crypto",
        description: "Generador de Hashes"
    },
    {
        name: "HMAC Gen",
        path: "/hmacmod",
        icon: FaShieldAlt,
        category: "Crypto",
        description: "Generador de HMACs"
    },
    {
        name: "Cifrado Simétrico",
        path: "/mciphermod",
        icon: FaLock,
        category: "Crypto",
        description: "Cifrado simétrico con varios algoritmoss"
    },
    {
        name: "JWT",
        path: "/jwtmod",
        icon: FaIdCard,
        category: "Crypto",
        description: "Generador de JSON Web Tokens"
    },
    {
        name: "Herramientas JSON",
        path: "/jsonformatter",
        icon: FaFileCode,
        category: "Formatters",
        description: "Formatea, valida y comprime JSON"
    },
    {
        name: "Bcrypt",
        path: "/bcryptmod",
        icon: FaUserLock,
        category: "Crypto",
        description: "Genera y verifica hashes bcrypt"
    },
    {
        name: "Herramientas SQL",
        path: "/sqlformatter",
        icon: FaDatabase,
        category: "Formatters",
        description: "Formatea y minifica la legibilidad de consultas SQL"
    },
    {
        name: "URL",
        path: "/urlmod",
        icon: FaLink,
        category: "Encoders",
        description: "Codifique URLs completas o parámetros individuales"
    },
    {
        name: "BIP-39",
        path: "/bip39mod",
        icon: FaSeedling,
        category: "Generadores",
        description: "Genera frases mnemónicas compatibles con BIP-39"
    },
    {
        name: "BIP-39 Validador",
        pat: "/bip39valmod",
        icon: FaCheckDouble,
        category: "Crypto",
        description: "Valida frases mnemónicas compatibles con BIP-39"
    },
    {
        name: "Generador de Claves RSA",
        path: "/rsakeygen",
        icon: FaKey,
        category: "Generadores",
        description: "Genera pares de claves criptográficas RSA"
    }
]