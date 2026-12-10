# V16 — câmera, interface e comportamento animal

## Implementado
- Câmera de perseguição com suavização, antecipação da direção do jogador e distância/altura ajustáveis.
- Arrastar na área livre do cenário para orbitar a câmera; botões para aproximar, afastar e recentralizar.
- Interface HUD, botões, joystick, ações e painéis com hierarquia visual, estados de foco e melhor adaptação a telas menores.
- NPCs caninos com olhos e cauda visíveis, estados simples de IA: passeio, pausa, curiosidade ao notar o jogador e acompanhamento quando adotados.
- Movimento e pequenas animações dos animais durante deslocamento e repouso.
- Sincronizada a cópia web usada no empacotamento Android.

## Limitações
- A IA é local e simples, sem navegação por malha, percepção complexa ou aprendizado.
- Os animais ainda usam geometrias procedurais; não foram importados modelos/rigs externos nem captura de movimento.
- Texturas são procedurais e dependem da implementação já existente; não foram adicionados pacotes PBR externos.
- Multiplayer continua experimental e depende de servidor configurado.
- Não foi possível executar em aparelho Android físico nesta sessão.
