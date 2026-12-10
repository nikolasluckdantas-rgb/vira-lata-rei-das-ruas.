# V20 — Inicialização resiliente

- O carregamento do Three.js agora tenta três CDNs em sequência (jsDelivr, unpkg e esm.sh).
- Se o motor 3D não carregar, o menu deixa de ficar preso em “CARREGANDO JOGO...”: apresenta uma ação clara de nova tentativa.
- A nova tentativa recarrega a página para reiniciar o carregamento de forma limpa.
- Um limite de 18 segundos detecta falhas de rede que não geram erro imediatamente.
- O botão JOGAR só é liberado depois que a cena 3D e o primeiro ciclo de inicialização estão prontos.
- A cópia `www/index.html` usada pelo Capacitor é sincronizada com `index.html`.

## Verificações realizadas

- Sintaxe JavaScript dos scripts clássico e módulo validada com `node --check`.
- Integridade e estrutura do pacote ZIP verificadas após empacotamento.

## Limitação conhecida

O motor Three.js ainda é carregado pela internet; o jogo não é totalmente offline. É necessário testar em aparelho Android real para confirmar desempenho, toque e compatibilidade WebGL.
