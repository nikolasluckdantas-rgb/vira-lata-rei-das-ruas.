# VIRA-LATA — O REI DAS RUAS (V14)

## V14 — evolução visual e animações
- Patas com duas articulações, patas arredondadas e dedos; cauda e orelhas articuladas; boca/língua com pose de corrida; salto com recolhimento das pernas.
- Câmera com suavização e antecipação da direção.
- Passeios, toldos, sinalização e nuvens low-poly adicionais.
- Ajustes de resolução e sombras para equilibrar visual e desempenho Android.

## Correção importante da V12
A V11 tinha um erro fatal de JavaScript: o objeto `sun` era usado antes de ser declarado. Como o código principal parava nesse ponto, os eventos dos controles e do botão **JOGAR** nunca eram registrados. A V12 corrige a ordem de inicialização. Também declara corretamente o identificador local do multiplayer, que antes podia causar erro ao receber a primeira resposta do servidor.

O botão JOGAR agora começa desativado e só é liberado quando a cena 3D e o loop do jogo terminam de iniciar. Erros de carregamento mostram uma mensagem no menu em vez de deixar um botão aparentemente sem resposta.

## O que já funciona no protótipo
- Mundo 3D com oito regiões e câmera seguindo o cachorro.
- Movimentação por joystick/toque, corrida, pulo e descanso.
- Coleta de ossos e comida, fome e energia.
- XP, níveis, moedas, gemas de recompensa e salvamento local.
- Missões, adoção de cães companheiros, abrigo e matilha local.
- Cosméticos, mapa, ciclo de dia/noite e territórios PvE locais.
- Controles por teclado em navegador compatível.

## O que ainda não está pronto
- Multiplayer apenas por servidor WebSocket experimental; não há hospedagem pública, login, banco de dados, persistência entre servidores, moderação ou anti-cheat de produção.
- Ranking mundial, eventos globais, PvP e matilhas compartilhadas online não estão implementados.
- Loja e gemas são apenas protótipo; não há pagamentos reais.
- O motor Three.js continua carregado por CDN, então a primeira abertura exige internet.
- Este ZIP contém o projeto-fonte Android/Capacitor, não um APK compilado. É necessário compilar no Android Studio e testar no aparelho.

## Executar no navegador
No diretório do projeto:
```bash
npx serve .
```
Abra o endereço mostrado pelo servidor usando navegador atualizado e internet.

## Compilar para Android
Requer Node.js LTS, Android Studio e Android SDK:
```bash
npm install
npx cap add android   # somente se a pasta android ainda não existir
npm run android:sync
npm run android:open
```
No Android Studio, aguarde a sincronização do Gradle e use **Build > Build APK(s)**.

## Servidor de salas experimental
```bash
npm run server:install
npm run server:start
```
Health check: `http://localhost:8080/health`. Para partidas públicas, configure TLS/WSS, autenticação, armazenamento persistente, moderação e validação autoritativa antes de distribuir.


## V15
Consulte `CHANGELOG_V15.md` para as melhorias visuais e limitações desta versão.
