# Direção Visual e Design System — Clínica Virtuti

## 1. Conceito Estético: *Warm Clinical Clarity*

Minimalismo contemporâneo com **alto contraste visual**, divisões nítidas entre seções, cards flutuantes e fotografia médica realista (consultas, pacientes, equipamentos e equipe).

## 2. Sistema de Temas e Paleta

- **Padrão inicial**: Light Mode (`:root`), com alternância via View Transitions e persistência local (`virtuti-theme`) para Dark Mode (`[data-theme="dark"]`).
- **Light Mode**: Canvas `#F6F7F5`, superfície sálvia `#E8F0EC`, superfície areia `#F4ECE4`, cards elevados `#FFFFFF`, banda escura verde-esmeralda `#0E2F27`, texto `#101916`, acento esmeralda `#146352`, acento terracota `#B44F29`.
- **Dark Mode**: Canvas `#0B1210`, superfície `#121E1A`, elevada `#172621`, texto `#F4F7F5`, acento `#34B395`, terracota `#E88863`.

## 3. Tipografia e Texto Humanizado

- **Display editorial**: `Newsreader` (sentence case, direta).
- **Leitura e UI**: `Plus Jakarta Sans`.
- Copy enxuto revisado via `/humanizer-pt-br`.

## 4. Motion e Navegação

- Transições GPU puras (`transform`, `opacity`), efeito sheen no Hero, carrossel infinito de fotos, carrossel snap de diferenciais e `startViewTransition` para tema e filtros, respeitando `prefers-reduced-motion`.
- Dock flutuante mobile compacto e bem arredondado (`rounded-full`).

## 5. Direção de Imagens

- 100% das fotografias geradas por IA nesta sessão: cena principal em HD (`hero-clinic-hd.webp`), recepção e tecnologia (`clinic-reception-happy.webp`, `clinic-equipment-tech.webp`), 8 imagens dedicadas por especialidade (`spec-*.webp`) e 6 retratos de equipe (`doctor-*.webp`), com sinalização transparente de caráter ilustrativo.
