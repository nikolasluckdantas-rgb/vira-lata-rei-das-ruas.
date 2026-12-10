# V14 — evolução visual e animações

## Implementado nesta versão
- Modelo do cachorro com patas em duas articulações (quadril/joelho), patas arredondadas e três dedos visíveis por pata.
- Animação de caminhada/corrida com fase individual por pata, flexão de joelho e ajuste da pata.
- Cauda com dois segmentos articulados e orelhas com balanço.
- Boca e língua com pose diferente ao correr.
- Animação de salto com recolhimento das pernas no ar.
- Câmera com suavização independente da taxa de quadros e antecipação da direção.
- Ambientação extra: passeios, pequenos postes/sinalização, toldos listrados e nuvens low-poly.
- Resolução interna e mapa de sombras ajustados para aliviar o custo em celulares.
- Corrigidas aspas escapadas incorretamente no script do painel V11; os três blocos JavaScript passam na checagem de sintaxe.

## Ainda não implementado / não validado
- Não há rig esquelético importado, captura de movimento ou animações de qualidade cinematográfica; o cachorro continua sendo um modelo procedural montado com geometrias Three.js.
- Não há texturas PBR, modelos externos de alta qualidade, pós-processamento avançado ou áudio ambiental completo.
- Não foi possível validar FPS, toque, renderização ou estabilidade num aparelho Android real nesta sessão.
- Multiplayer continua experimental e local/servidor opcional; não é um serviço global pronto para produção.
