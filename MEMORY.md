# Memory — Hug Software Mobile

> Estado vivo do projeto. Limite: ~200 linhas. Acima disso, mover pra docs/topics/.

## Estado atual (2026-06-04)

**Fase:** Init completo — estrutura, configuração, foundation layer.  
**Próxima fase:** Fase 1 de desenvolvimento (Login → Auth Guard → Dashboard funcional).

## Foundation entregue

- [x] Expo SDK 56 + Expo Router configurado
- [x] NativeWind v4 + Tailwind CSS 3 configurado (metro.config.js, babel.config.js, global.css)
- [x] SecureStore para tokens (não AsyncStorage)
- [x] Axios com interceptor de refresh token (fila de requests durante refresh)
- [x] Zustand stores: auth, notif, checkin
- [x] Todos os services da API: auth, escala, checkin, evento, musica, notificacao, disponibilidade
- [x] Telas criadas: Login, Dashboard, Escalação, Músicas, Perfil, Check-in, Notificações, Indisponibilidade, Disponibilidade, Evento detalhe
- [x] Componentes UI: Button, Card, Badge, Input, Loading, Avatar, NotifBell
- [x] Utils: haversine, formatters, permissions
- [x] .env + .env.example configurados

## Decisões e gotchas

- `expo-barcode-scanner` NÃO usar — deprecated SDK 50+. Usar `expo-camera` com `CameraView`.
- API em HTTP (sem TLS) — risco de segurança, endereçar antes de produção pública.
- `tailwindcss` deve ficar na versão `^3.x` (devDependency). NativeWind v4 não suporta Tailwind v4.
- `main` no package.json = `expo-router/entry` (não index.ts).
- Tokens em SecureStore: chaves `access_token` e `refresh_token`.
- Font: Plus Jakarta Sans carregada no root `_layout.tsx`.

## Pendente (Fase 2+)

- Cadastro (`/cadastro?church=slug`) — fluxo OTP
- Push Notifications com Expo + FCM/APNs
- QR Code check-in via `expo-camera`
- Cache offline com AsyncStorage + TTL (eventos, escalas, músicas)
- Editar perfil
- Build EAS para App Store + Google Play
