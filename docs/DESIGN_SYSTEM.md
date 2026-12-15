# Direção Visual e Design System — Clínica Virtuti

## 1. Conceito Estético: *Warm Clinical Luxury*

Minimalismo contemporâneo inspirado em clínicas boutique e healthtechs de referência (Biograph, Clinique La Prairie, One Medical, Albert Einstein) e sistemas digitais como Apple HIG, Linear e Stripe: **alto contraste visual**, divisões claras entre seções, cards flutuantes e fotografia médica realista.

## 2. Sistema de Temas e Paleta

- **Padrão inicial**: Light Mode (`:root`), com alternância via `document.startViewTransition` e persistência local (`virtuti-theme`) para Dark Mode (`[data-theme="dark"]`).
- **Light Mode**: Hero com gradiente sutil (`#FFFFFF` a `#E4F0EB`), Canvas `#F6F7F5`, superfície sálvia `#E8F0EC`, superfície areia `#F4ECE4`, cards elevados `#FFFFFF`, banda escura verde-esmeralda `#0E2F27`, texto principal `#081612`, acento esmeralda `#0E5A49`, terracota `#B44F29`, sombra dedicada para CTAs (`--shadow-cta`).
- **Dark Mode**: Canvas `#0B1210`, Hero `#07110E` a `#10241E`, superfície `#121E1A`, elevada `#172621`, texto `#F7FAF8`, acento `#38C3A1`, terracota `#E88863`.

## 3. Tipografia 100% Sans-Serif Moderna

- **Display clínica de luxo**: `Manrope` (`500`, `600`, `700`) via classe `.font-display` com tracking negativo (`-0.03em`) e recursos OpenType (`cv01`, `ss01`).
- **Corpo e UI**: `Plus Jakarta Sans`.
- Copy enxuto revisado via `/humanizer-pt-br`.

## 4. Motion e Navegação

- Transições GPU puras (`transform`, `opacity`), efeito vítreo `.hero-sheen`, carrossel infinito de fotos, carrossel snap de diferenciais e `startViewTransition` para tema e filtros, respeitando `prefers-reduced-motion`.
- Dock flutuante mobile arredondado (`rounded-full`, largura `max-w-md` em repouso) que recolhe os rótulos durante a rolagem e restaura o nome abaixo dos ícones ao parar.

## 5. Direção de Imagens

- 100% das fotografias geradas por IA nesta sessão: cena principal em HD (`hero-clinic-hd.webp`), recepção e tecnologia (`clinic-reception-happy.webp`, `clinic-equipment-tech.webp`), 8 imagens dedicadas por especialidade (`spec-*.webp`) e 6 retratos de equipe (`doctor-*.webp`), com sinalização transparente de caráter ilustrativo.
