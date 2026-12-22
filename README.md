# shoes (Ignite Shoes)

App de estudo do Ignite (Rocketseat, 2023): e-commerce de tênis com catálogo por marca, detalhes com seleção de tamanho, carrinho persistido e notificações push com OneSignal (tags de usuário/carrinho, deep link para detalhes).

## Stack

- Expo SDK 58 + React Native 0.89 + React 19.3 + TypeScript
- NativeBase 3 (tema próprio em `src/theme`) — biblioteca descontinuada em favor do gluestack-ui
- React Navigation 7 (bottom tabs: produtos, carrinho, detalhes oculta)
- Async Storage (carrinho), OneSignal 5 (`react-native-onesignal` + plugin Expo)
- Expo Google Fonts (Roboto)

## Como rodar

```bash
npm install
npm start          # Expo dev client
npm run android    # build nativo Android (expo run:android)
npm run ios        # build nativo iOS
npm run typecheck  # tsc --noEmit
```

Push/deep link exigem dev build (não Expo Go) e os App IDs do OneSignal configurados em `App.tsx` (valores do projeto de estudo). Deep link: `igniteshoesapp://details/:productId`.

## Estrutura

```
App.tsx                    # fontes, NativeBaseProvider, CartContext, OneSignal
src/
  screens/                 # Home, Details, Cart
  components/              # ProductCard, Brands, Sizes, ItemsCart, Notification etc.
  contexts/CartContext.tsx # estado do carrinho
  hooks/useCart.tsx
  storage/storageCart.ts   # persistência do carrinho (Async Storage)
  data/                    # brands.ts, products.ts (catálogo local)
  notifications/           # tags do OneSignal
  routes/                  # bottom tabs + linking
  theme/                   # tema NativeBase
android/ ios/              # projetos nativos (ver Status)
```

## Status

Projeto de estudo, sem publicação em lojas; catálogo é local (`src/data`), sem backend. Em 2026-12-21: Expo 47 -> 58, React 18 -> 19.3, React Native 0.70 -> 0.89, React Navigation 6 -> 7, OneSignal 4 -> 5 (API migrada: `initialize`, `Notifications.addEventListener`, `User.addTags`), NativeBase 3.4.28 (FlatList migrada para a do React Native por incompatibilidade de tipos com React 19). Validação: `npm install`, `tsc --noEmit` e `expo export --platform android` verdes.

**Atenção:** `android/`/`ios/` são do SDK 47 e não foram regenerados; `app.json` usa `jsEngine: "jsc"` para casar com o projeto nativo existente. Build nativo e push real não foram testados — antes de rodar em aparelho, regenere os projetos nativos (`expo prebuild`) voltando para Hermes e confira o plugin do OneSignal. A médio prazo, migrar NativeBase -> gluestack-ui ou StyleSheet.
