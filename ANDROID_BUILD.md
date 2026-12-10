# Gerar o APK Android

Este ZIP contem o codigo-fonte do jogo, nao um APK pronto. Para compilar, e necessario um computador com Android Studio/Android SDK, Node.js LTS, Java compativel com a versao do Android Gradle Plugin e conexao com a internet para baixar as dependencias.

## Windows (mais simples)
1. Instale o Android Studio e, no SDK Manager, instale Android SDK Platform e Build Tools recomendados pelo Android Studio.
2. Instale Node.js LTS.
3. Extraia esta pasta inteira no computador.
4. Abra `BUILD_APK_WINDOWS.bat` com dois cliques e aguarde.
5. O APK debug, se a compilacao terminar sem erros, ficara em `android/app/build/outputs/apk/debug/app-debug.apk`.

## Linux/macOS
Execute `./BUILD_APK_LINUX.sh` em um terminal com Android SDK configurado.

## Observacao importante sobre o erro da tela inicial
O jogo usa Three.js por CDN. O ZIP atual nao inclui o motor 3D localmente; por isso a primeira inicializacao exige internet e acesso ao CDN. O APK via Capacitor abre o HTML em uma origem local do aplicativo, em vez de `content://` do gerenciador de arquivos. Isso corrige a forma de abertura, mas nao garante o carregamento se o CDN estiver bloqueado ou sem internet.
