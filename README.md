# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.

## Formulario de contacto con EmailJS

Copiá `.env.example` a `.env.local` y completá las credenciales de EmailJS:

- `VITE_EMAILJS_SERVICE_ID`
- `VITE_EMAILJS_OTP_TEMPLATE_ID`
- `VITE_EMAILJS_CONTACT_TEMPLATE_ID`
- `VITE_EMAILJS_PUBLIC_KEY`

La plantilla OTP debe enviar a `{{to_email}}` e incluir `{{to_name}}`,
`{{otp_code}}` y `{{expires_in_minutes}}`. La plantilla de contacto debe
enviar a `{{to_email}}` e incluir `{{from_name}}`, `{{from_email}}`,
`{{reply_to}}` y `{{message}}`. En EmailJS, configurá además `Reply-To` como
`{{reply_to}}` en la plantilla de contacto.

El código vence a los cinco minutos y permite tres intentos por código. Como
todo el flujo corre en el navegador, el OTP y la clave pública no deben
considerarse una protección contra abuso o manipulación del formulario.
