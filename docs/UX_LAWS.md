# Pesquisa de Referências de Luxo e Aplicação das 20 Leis de UX — Clínica Virtuti

## Referências Analisadas

- **Clínicas e hospitais de referência**: Biograph, Clinique La Prairie, Fountain Life, One Medical, Cleveland Clinic e Hospital Israelita Albert Einstein / Vila Nova Star — foco em autoridade clínica sem frieza hospitalar, tipografia geométrica/humanista limpa e redução de atrito até o agendamento.
- **Empresas de tecnologia**: Apple (superfícies vítreas e microanimações reativas ao gesto de rolagem), Linear (contraste elevado com bordas de precisão), Stripe (hierarquia direta de valor e isolamento de CTA).

## Mapeamento das 20 Leis de UX no Projeto

1. **Lei de Hick**: Navegação desktop enxuta (5 links + CTA) e abas objetivas de categoria em [SpecialtiesSection.tsx](file:///home/antigravity/clinica-virtuti/src/components/sections/SpecialtiesSection.tsx) com contador dinâmico.
2. **Lei de Fitts**: Alvos amplos nos CTAs principais (`min-h-[54px]` no Hero, `min-h-[50px]` no contato) e área de toque mínima confortável nos itens do dock inferior ([MobileBottomNav.tsx](file:///home/antigravity/clinica-virtuti/src/components/layout/MobileBottomNav.tsx)).
3. **Lei de Jakob**: Padrões familiares de grade 2 colunas no mobile e 4 no desktop para especialidades, além de dock inferior estilo aplicativo nativo.
4. **Lei da Proximidade**: Métricas do Hero agrupadas em cartões próximos aos CTAs e detalhes de cada área reunidos no modal único ([SpecialtyModal.tsx](file:///home/antigravity/clinica-virtuti/src/components/ui/SpecialtyModal.tsx)).
5. **Lei de Miller**: Blocos limitados a 3 cartões de métricas no Hero/Sobre, 4 passos na jornada e 5 links principais no topo.
6. **Limiar de Doherty**: Feedback imediato nas transições (`< 260ms`) e prévia instantânea ao montar a mensagem guiada em [ExperienceSection.tsx](file:///home/antigravity/clinica-virtuti/src/components/sections/ExperienceSection.tsx).
7. **Efeito Von Restorff**: CTA primário em esmeralda profundo com `--shadow-cta` e destaque bicolor na manchete principal do [HeroSection.tsx](file:///home/antigravity/clinica-virtuti/src/components/sections/HeroSection.tsx).
8. **Lei de Fitts (distância)**: Dock inferior fixo na zona natural do polegar em smartphones para acionar áreas, equipe, local e WhatsApp sem alcance ao topo.
9. **Efeito de Posição Serial**: Primeiro e último itens do menu mobile priorizam o retorno ao topo (`Início`) e a conversão (`Agendar`).
10. **Regra do Pico-Fim**: Banner de encerramento em [ContactSection.tsx](file:///home/antigravity/clinica-virtuti/src/components/sections/ContactSection.tsx) antes do rodapé com chamada direta para contato imediato.
11. **Efeito Zeigarnik**: Barra de progresso (`Passo 1 de 3`) e prévia aberta mantêm o visitante engajado até o envio.
12. **Navalha de Occam**: Remoção do selo redundante no topo do Hero e eliminação da fonte serifada em prol de uma família principal única para títulos (`Manrope`).
13. **Lei de Tesler**: Escolha de atendimento resumida em 3 seleções rápidas com fallback `"Ainda não tenho certeza"` sem formulários longos.
14. **Lei de Postel**: Mensagem de WhatsApp montada tolera indecisão sobre especialidade e aceita edição posterior direta no aplicativo.
15. **Lei de Murphy**: Fallback explícito caso a cópia automática via `navigator.clipboard` falhe, tanto na prévia de mensagem quanto no endereço (`select-all` + orientação visual).
16. **Lei da Semelhança**: Consistência visual entre pílulas de categoria, cartões flutuantes `.card-floating` e botões em todas as seções.
17. **Conectividade Uniforme**: Trilha horizontal conectando os 4 passos de atendimento no desktop e agrupamento visual dos cartões de métricas no Hero.
18. **Lei de Parkinson**: Rótulo temporal `"Pronto em 20 segundos"` orientando o preenchimento rápido dos 3 passos.
19. **Carga Cognitiva**: Textos encurtados via `/humanizer-pt-br`, fotos intuitivas nos cards e ocultação dos nomes no menu inferior durante a rolagem.
20. **Efeito Gradiente de Meta**: Barra proporcional (`33%` → `66%` → `100%`), mensagens de incentivo (`Faltam 2 toques`, `Último passo`, `Pronto para enviar`) e destaque extra no botão final do WhatsApp na etapa 3.
