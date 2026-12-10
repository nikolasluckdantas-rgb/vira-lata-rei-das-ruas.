# Gerar o APK do VIRA-LATA usando apenas o celular

Este pacote ainda é o projeto-fonte, não um APK. O workflow `.github/workflows/android-apk.yml` compila o APK em um servidor do GitHub Actions.

## Passos
1. Crie/entre em uma conta gratuita em https://github.com.
2. No GitHub, crie um repositório novo (pode ser privado).
3. Envie os arquivos e pastas deste pacote para a raiz do repositório. A pasta `vira_v8` e a pasta `.github` precisam ficar na raiz, lado a lado.
4. Abra a aba **Actions** do repositório e permita executar workflows, se o GitHub pedir.
5. Na execução **Build Vira-Lata Android APK**, aguarde o resultado. Abra a execução concluída e baixe o artefato **Vira-Lata-Android-APK**.
6. Extraia o ZIP do artefato e instale `app-debug.apk` no Android. Se o Android pedir, permita instalação dessa fonte.

O workflow instala Node.js e Java no servidor, cria o projeto Android com Capacitor e compila o APK de depuração. A primeira compilação pode demorar alguns minutos.

## Limitação
A compilação bem-sucedida só confirma que o APK foi montado. Ainda é necessário instalar e testar no aparelho. O jogo usa recursos 3D externos, então a primeira abertura ainda precisa de internet para baixar o motor 3D.
