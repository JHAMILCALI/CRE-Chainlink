# OPTIMUS CRE Demo (x402 + UI Minimalista)

Este proyecto es una demostración técnica de cómo integrar pagos criptográficos y flujos de trabajo automatizados utilizando **Optimistic CRE** (Chainlink Runtime Environment).

## 🚀 ¿Qué hace esta Demo?

La aplicación simula un escenario real donde un usuario desea acceder a un **Recurso Protegido** (como un reporte de riesgo financiero), pero el acceso requiere un pago previo.

El sistema implementa tres conceptos clave:

### 1. Protocolo de Pago x402
Implementamos el estándar **HTTP 402 Payment Required** de una manera moderna y descentralizada:
1. El usuario solicita el recurso protegido.
2. La API responde con un error `402 Payment Required` y un "reto" criptográfico.
3. El frontend firma este reto con la clave privada del usuario (simulando una wallet).
4. El frontend reintenta la solicitud adjuntando la firma digital.
5. La API verifica la firma y libera el recurso.

### 2. CRE Monitor (Chainlink Runtime Environment)
Una vez que el pago es verificado, el sistema automáticamente desencadena un **Workflow en el CRE**.
- Esto simula la ejecución descentralizada de tareas complejas.
- Puedes ver el estado de estas tareas en la pestaña "CRE Monitor".
- Cada ejecución ("Run") tiene logs detallados de lo que ocurrió en el backend.

### 3. EIP-7702 (Delegación de Cuentas)
Incluye una implementación "stub" (simulada) del estándar **EIP-7702**, que permite delegar el control de una cuenta a otra entidad (útil para recuperación social o gestión de permisos).

---

## 🛠️ Tecnologías Usadas

- **Frontend:** React, Vite, TailwindCSS
- **Backend:** Express, TypeScript
- **Crypto:** Viem (para firmas y manejo de claves)
- **Estándares:** HTTP 402, EIP-7702

---

## ⚡ Cómo Ejecutar

### 1. Instalar dependencias
```bash
npm install
```

### 2. Configurar entorno
Copiar el archivo de ejemplo y configurar las variables de entorno:
```bash
cp .env.example .env
```
*(El archivo `.env` ya viene pre-configurado con una clave de prueba local)*

### 3. Iniciar servidores
Necesitarás dos terminales para correr el backend y el frontend simultáneamente:

**Terminal 1 (Backend API):**
```bash
npm run dev:api
```

**Terminal 2 (Frontend Web):**
```bash
npm run dev:web
```

- **Frontend:** http://localhost:5173
- **API:** http://localhost:8787/health

---

## 🧪 Pasos para probar la Demo

1. Abre http://localhost:5173 en tu navegador.
2. Ve a la pestaña **"Payments x402"**.
3. Haz clic en **"Fetch protected resource"**.
4. Verás cómo el sistema maneja automáticamente el error 402 y firma la transacción.
5. Una vez completado, ve a la pestaña **"CRE Monitor"**.
6. Verás un nuevo "Run" con el estado `success`, indicando que el workflow se ejecutó correctamente tras el pago.
