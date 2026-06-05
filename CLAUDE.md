@AGENTS.md

# Hug Software — App Mobile

Portal do voluntário para o sistema Hug Software (gestão de igrejas).  
Stack: React Native + Expo SDK 56 + Expo Router + Zustand + Axios + NativeWind.

## Decisões cravadas

- **Tokens em SecureStore, nunca AsyncStorage.** AsyncStorage é texto plano no Android.
- **`expo-camera` (CameraView) para QR Code.** `expo-barcode-scanner` está deprecated desde SDK 50.
- **Inline styles para design tokens** (cores, spacing, gradients). NativeWind apenas para primitivos de layout (`flex`, `grid`, `items-center`, breakpoints).
- **API URL via `EXPO_PUBLIC_API_URL`** no `.env`. Nunca hardcoded.
- **`⚠️ RISCO DE SEGURANÇA`**: API em HTTP (sem TLS). Antes de produção, mover para HTTPS.

## Estrutura

```
app/          Expo Router — screens e layouts
components/   Componentes UI reutilizáveis
services/     Chamadas à API REST (Axios)
store/        Estado global (Zustand)
hooks/        Hooks customizados
utils/        Haversine, formatters, permissions
constants/    Colors, api config, app config
```

## Stack de versões

| Pacote | Versão |
|---|---|
| Expo SDK | 56 |
| React | 19.2 |
| React Native | 0.85 |
| Expo Router | 56.x |
| NativeWind | 4.x + Tailwind CSS 3.x |
| Zustand | 5.x |

## Backend

- API: `EXPO_PUBLIC_API_URL` (env)
- Auth: JWT via Bearer token
- Supabase ID: `mobhpayqxwxikjiurddz`
- Repo backend: https://github.com/aalvesfc/Software_Church

## Comandos

```bash
npm run start          # Expo Go (desenvolvimento)
npm run android        # Android
npm run ios            # iOS (requer macOS)
```

## Regras de qualidade

- TypeScript strict: `true` (sem `any` sem justificativa)
- Zero `console.log` em código de produção
- Toda chamada à API tem tratamento de erro com feedback ao usuário
- Componentes novos: inline styles, sem classes arbitrárias Tailwind
