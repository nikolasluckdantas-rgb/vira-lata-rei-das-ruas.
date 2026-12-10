# V21 — Desempenho mobile e recuperação gráfica

- Resolução interna do Three.js limitada dinamicamente para reduzir carga de GPU em celulares.
- Redimensionamento recalcula câmera e pixel ratio após resize e rotação da tela.
- Loop 3D suspenso quando o aplicativo fica em segundo plano, evitando consumo desnecessário de bateria e processamento.
- Retorno do segundo plano reinicia a referência de tempo para evitar saltos de física/animação.
- Perda do contexto WebGL agora apresenta uma tela de recuperação com botão para reiniciar o jogo.
- Arquivo principal e cópia `www/index.html` sincronizados para o Capacitor.

## Verificações

- Conferência de igualdade entre `index.html` e `www/index.html`.
- Verificação de sintaxe dos scripts JavaScript embutidos.
- Integridade do ZIP verificada após empacotamento.

## Limitação

A validação final de toque, temperatura e estabilidade WebGL ainda depende de teste em aparelho Android real.
