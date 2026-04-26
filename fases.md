Fase 1: Ingestão de Dados e Infraestrutura Base (Backend Python)
Aqui o foco é puramente a comunicação com a Birdeye. Vamos escrever o birdeye_client.py para bater nos endpoints de new listings e extrair as top 100 carteiras e o PnL de cada uma. O objetivo é ter o FastAPI rodando liso na porta 8000, cuspindo um JSON bruto perfeito, lidando com os rate limits (60 RPM) de forma elegante e sem gargalos assíncronos.

Fase 2: Motor Heurístico do Cabal (Matemática e Lógica)
Com os dados fluindo, vamos para o heuristics.py. É a hora de usar o Scikit-learn para rodar o algoritmo DBSCAN. Vamos cruzar as similaridades de carteiras e o tempo exato das transações para identificar o padrão de financiamento coordenado. A saída desta fase é o backend enviar um JSON finalizado com a matriz de nós e arestas do grafo e o "Score de Risco de Cabal" pronto para a tela.

Fase 3: O Alicerce Neo-Brutalista (Frontend Next.js)
Esquecemos o Python e vamos para o React. Aqui nós implementamos a sua bíblia de design. Vamos configurar o Tailwind para usar os fundos pretos absolutos, definir a paleta de cores ácidas (magenta, verde tóxico), importar a tipografia pesada (Anton ou Bebas Neue) condensada e criar os componentes base com as sombras sólidas e os estados de hover agressivos.

Fase 4: A Engenharia de Retenção (UX Psicológica)
Ainda no front, vamos construir a linha do tempo do site. Implementaremos o scrolljacking que trava a tela do usuário, as quebras de padrão com pull quotes tortas rotacionadas e as cortinas cinematográficas (clip-paths) para apresentar as informações técnicas do algoritmo como se fosse um lançamento da Apple.

Fase 5: O Showroom 3D (React Three Fiber + WebGL)
O clímax do MVP. Vamos plugar o Three.js no meio do layout Neo-Brutalista. Criaremos a simulação de partículas onde cada esfera é uma carteira. Conectaremos o estado do React com o JSON do backend. Quando a Fase 2 detectar o Cabal, as esferas na tela vão se agrupar gravitacionalmente e explodir em uma cor neon estourada, provando visualmente a fraude.

Fase 6: Polimento e Deploy
Revisão final de Clean Code, remoção de console.logs, build de produção. Subimos o front na Vercel (grátis) e o backend na Render (grátis). Testamos a latência em ambiente real e gravamos o vídeo da apresentação para o X (Twitter).