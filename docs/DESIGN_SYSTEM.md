# Direção Visual e Design System — Clínica Virtuti

## 1. Conceito Estético: *Warm Architectural Wellness*

Equilíbrio entre a serenidade sensorial da **Aesop**, o espaço negativo funcional da **MUJI**, a precisão estrutural da **Linear** e o rigor editorial da **Pentagram**, com fluidez de motion inspirada em **Apple** e **Framer**.

## 2. Sistema de Temas e Paleta

- **Padrão inicial**: Light Mode (`:root`), com alternância suave e persistência local (`virtuti-theme`) para Dark Mode (`[data-theme="dark"]`).
- **Light Mode**: Fundo alabastro `#FAF8F4`, superfície linho `#F3EFE8`, superfície elevada `#FFFFFF`, travertino `#EAE4DA`, texto principal `#181A18`, texto secundário `#4E534D`, acento principal pinho botânico `#213A32`, acento secundário terracota mineral `#85573A`.
- **Dark Mode**: Fundo mineral escuro `#111412`, superfície `#181C19`, elevada `#202521`, texto `#F4F1EA`, acento pinho claro `#8FB5A3`, acento terracota claro `#D4A586`.

## 3. Tipografia

- **Display editorial**: `Newsreader` (weights 300, 400, 500; normal + itálico), tracking `-0.025em` em títulos grandes, sempre em *sentence case*.
- **Interface e leitura**: `Plus Jakarta Sans` (weights 400, 500, 600, 700).

## 4. Motion Design

- Personalidade **Premium** (sem overshoot: `cubic-bezier(0.22, 1, 0.36, 1)`).
- Durações: `quick` (180ms), `standard` (380ms), `editorial` (680ms).
- Arquitetura leve via compositor GPU CSS (`transform`, `opacity`) + `IntersectionObserver` compartilhado, com respeito integral a `prefers-reduced-motion`.

## 5. Direção de Imagens

- 5 composições conceituais e arquitetônicas geradas por IA (`hero-architecture.webp`, `about-sanctuary.webp`, `specialty-mind.webp`, `specialty-family.webp`, `specialty-body.webp`), convertidas para WebP otimizado.
- Sem fotos reais, sem retratos de pessoas e com sinalização transparente de caráter ilustrativo.
