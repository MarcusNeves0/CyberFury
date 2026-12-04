# 🏙️ Distrito Zero — documento de design

Modo hack and slash cooperativo do Cybernetic Fury. É um modo novo, ao lado de Solo, Multiplayer e Boss Battle: os outros modos continuam como estão.

> **Status:** etapas 1 e 2 no jogo (card "Distrito Zero" na tela inicial, em teste). Run de 15 andares: 3 mundos sorteados entre 5 (Neon City, Mundo das Teias, Casa do Gato, Montanha e Rottenness), 5 andares em cada, com chefe nos andares 5, 10 e 15 (Matriarca, Viúva Neon, Gatuno, Colosso da Montanha ou Rei Podre). Cada andar sorteia de 5 a 9 salas ligadas por passarelas, exploradas livremente; a sala final aparece no minimapa desde o começo. Ondas de inimigos em grupos, salas de elite com modificadores, cápsulas de vida, créditos, vendedores na sala inicial (`vendedores.js`), pets (`pets.js`), dash e mira priorizando a frente. Decidido: sem cofre, sem sala de desafio e sem clínica. Código em `distrito.js`, `inimigos.js`, `mundos.js`, `montanha.js`, `podridao.js`, `chefes-distrito.js` e `matriarca.js`. As cartas ainda são plano.
> As anotações originais de cada parte estão na pasta [`distrito-zero/`](distrito-zero/) (power-ups, inimigos, mapas, chefes e pets).

---

## 1. A ideia

O Distrito Zero é um bairro de Neo-Cidade que as corporações abandonaram e as gangues tomaram. No meio dele funciona um **simulador corrompido**: quem entra é jogado de mundo em mundo (cidade neon, praia, selva, deserto, lua...) e precisa limpar cada um, sala por sala, montando um **kit de cibernéticas** pelo caminho, até chegar ao chefe de cada mundo. No último andar, a **Deepnet**, a simulação se desfaz.

> O simulador é o que amarra os biomas naturais (praia, selva, deserto, lua) ao mundo cyberpunk do jogo.

**Pilares:**
1. **Combate gostoso contra muitos inimigos:** pancada com peso, inimigos voando, dash para escapar.
2. **Cada partida é diferente:** andares gerados na hora, cartas sorteadas e mundos variados.
3. **Melhor junto:** cooperativo no mesmo computador (teclado, controle ou celular), com um aliado revivendo o outro.
4. **A cara do Cybernetic Fury:** os 28 lutadores, neon, locutor, pixelfx e mecânicas que já existem reaproveitadas.

---

## 2. Estrutura de uma partida

| | |
|---|---|
| Duração | 20 a 30 minutos |
| Andares | 4 a 5 mundos sorteados entre os biomas, com chefe no fim de cada um; a Deepnet é sempre o último |
| Salas por andar | 6 a 10, mais corredores |
| Antes de começar | escolha do lutador e do **pet** |
| Fim da partida | vencer o chefe da Deepnet, ou todos os jogadores caídos |
| Entre partidas | nada fica salvo: cada partida começa do zero (ver *Em aberto*) |

**Feito (versão atual):**
- **15 andares**, 5 em cada mundo. Cada partida sorteia 3 dos 5 mundos (Neon City, Mundo das Teias, Casa do Gato, Montanha e Rottenness) e a ordem deles. O mundo só troca depois do chefe.
- **Chefes nos andares 5, 10 e 15:** o último andar de cada mundo termina na sala do chefe. Nos outros andares, a última sala é uma luta mais dura que abre o portal.
- **Cada andar** sorteia de 5 a 9 salas: a inicial (com os vendedores), a final e as de luta. No 2º e no 4º andar de cada mundo, uma das salas de luta é de elite. Não tem clínica: para curar, tem o Doc nos vendedores, as cápsulas que os inimigos soltam e a cura ao limpar cada sala.
- **Exploração livre:** nada fica trancado; o grupo vai aonde quiser. O minimapa mostra desde o começo onde fica a sala final (👑 chefe ou ⚑ saída). Limpar as outras salas é opcional, mas é delas que vêm os créditos.
- **Chefes:** Matriarca na Neon City, Viúva Neon nas Teias, Gatuno na Casa do Gato, Colosso da Montanha na Montanha e Rei Podre na Rottenness.
- **Inimigos de tema** (`inimigos-mundos.js`): cada mundo só tem inimigos do próprio tema (zumbis, derretidos, só na Rottenness).
  - **Neon City:** Mini-Robô (atira), Androide de segurança (vem para cima e dá socos com o punhão) e Drone de ataque (esfera escura de olho vermelho, diferente do drone pet: rodeia o jogador, avisa com o olho e dá um rasante).
  - **Mundo das Teias:** Filhote de aranha, Aranha tecelã (fica longe e atira teia, que deixa lento) e Mosca (voa em zigue-zague e dá botes).
  - **Casa do Gato:** Gato capanga e Velha dos gatos (arremessa dois gatos, que caem virando gatos capangas um pouco mais fracos, e depois corre atrás com a bolsa).
  - **Medido com a IA:** as salas levam de 24 a 43 s em todos os mundos.
  - **Elites de tema:** a versão gigante de um inimigo do mundo, com outras cores. As novas batem de perto como a Abominação (pancada no chão e investida até a parede).
    - **Neon City:** Esmagador (androide gigante de aço, nas salas da Praça) e Sentinela (nas do Telhado).
    - **Mundo das Teias:** Aranha caçadora (preta e vermelha).
    - **Casa do Gato:** Gatão (gato laranja enorme).
    - **Montanha:** Golem ancião (pedra azulada, musgo e cristal ciano).
    - **Medido com a IA:** as salas de elite levam de 32 a 45 s. A Abominação só aparece na Rottenness.
- **Montanha** (`montanha.js`): salas de terra e rocha, com cascalho, neve nos cantos e rachaduras de brasa. As peças são pedregulhos, cristais laranja e pinheiros secos, e o fundo é um abismo com picos ao longe.
  - **Inimigos:** Golem de pedra (lento e duro; ao cair, racha em dois Seixos) e Seixo (pequeno e rápido, dá cabeçada). A elite das salas é o Golem ancião.
  - **Colosso da Montanha:** um pedaço da montanha preso na parede de cima da sala, com dois braços de rocha. Não anda.
    - **Terremoto:** ergue os braços e bate no chão. O chão racha embaixo de cada jogador e em vários pontos da sala; 2 s depois, o que rachou quebra e dá dano em quem ficou em cima.
    - **Soco:** um braço cai num círculo marcado, e o chão em volta do impacto também racha.
    - **Fenda:** uma fileira de rachaduras corre dele até o jogador.
    - **Fúria** (metade da vida): mais rachaduras no terremoto, e caem Seixos do teto.
    - **Medido com a IA:** cai em 34 a 39 s (Kenji e Gear).
- **Rottenness** (`podridao.js`): terra roxa e podre com veias, mofo e ossos. As peças são troncos ocos, cogumelos que brilham e costelas gigantes, e o fundo é um pântano escuro.
  - **Piscinas de podridão:** 4 a 6 por sala (nenhuma na sala inicial). Nunca tampam as pontes, o caminho delas até o meio nem o próprio meio.
    - **Dano:** 3% da vida máxima a cada 0,5 s.
    - **Mais de 4 s seguidos:** morre, com qualquer escudo ou armadura. Só o Desfibrilador salva.
    - **Contador:** aparece em cima da cabeça e, fora da piscina, zera em até 1 s. Dash e pulo passam por cima sem contar.
    - Os inimigos não sentem nada.
  - **Inimigos:** Zumbi derretido (luta igual ao Zumbi, com a pele escorrendo; ao cair, deixa uma piscina pequena embaixo do corpo por 6 s) e Larva (rápida e fraca, dá botes). A elite das salas é a Abominação, e o vômito dela vira piscina.
  - **Rei Podre:** um monte de carne podre com a boca na barriga.
    - **Vômito:** 3 cuspes (5 na fúria) em cima dos jogadores e em volta; cada um vira piscina por 7 s.
    - **Mergulho:** afunda, persegue por baixo e sai num círculo marcado. Enterrado, não leva dano.
    - **Larvas:** solta 3 de cada vez, até 5 vivas.
    - **Fúria:** vem a Maré, em que as piscinas da sala incham 40% depois de um aviso tracejado.
    - **Medido com a IA** (desviando das piscinas): cai em 42 a 67 s com o Kenji e em 27 a 35 s com o Jack. As salas comuns levam de 24 a 44 s; a de elite levou 43 s, medida antes de o Cuspidor sair.
- A Matriarca é a mesma do Boss Battle, sem a abertura. No distrito ela tem 2, 2 e 3 torres, fica exposta 12 s e tem menos vida.
- **Pontes entre as salas** (`pontes.js`): cada mundo tem a sua.
  - **Neon City:** vidro escuro em placas, bordas de neon, corrimão holográfico e setas de luz correndo.
  - **Mundo das Teias:** feita de teia, com cordas de seda, orvalho brilhando, casulos pendurados e uma aranhinha andando na beira.
  - **Casa do Gato:** arranhador de sisal com carpete roxo, marcas de unha, pegadas, um novelo de lã e bolinhas balançando nos postes.
  - **Montanha:** tábuas de madeira presas em lajes de pedra, com cordas, postes e lanternas.
  - **Rottenness:** espinha e costelas de um bicho enorme sobre couro podre, com cogumelos, presas nas pontas, bolsas verdes acesas e lodo pingando.
- **Vitória:** derrotar o chefe do andar 15 abre a tela "DISTRITO ZERO LIVRE!".
- **Dificuldade:** cresce a cada andar, do 1 ao 15.
- **Mira automática, torretas do Gear e choque do Spark** ignoram a Matriarca com escudo e vão nas torres.
- **Cortes de dano do distrito** (Gear, Hades, Spark) só valem contra inimigos comuns.
- **Medido com a IA** (Kenji, sem comprar nada): com 4 salas por andar, uma run completa levava cerca de 35 min. Com 5 a 9 salas, limpando tudo, fica mais longa; indo direto para a sala final, bem mais curta. Os chefes caem em 20 a 80 s.
- **Vendedores** (`vendedores.js`): ficam na sala inicial de todo andar, no lugar da antiga sala da loja.
  - **3 bancas:** o **Doc** (curas), o **Gatilho** (armas e munição) e o **Bruto** (corpo). Cada um mostra 3 itens do seu estoque, sorteados a cada andar.
  - **Doc:** Kit médico (cura 50% na hora), Nanorregeneração (1% da vida a cada 2 s), Desfibrilador (levanta na hora com 50%, uma vez) e Transfusão (cada abate cura 2%).
  - **Gatilho:** Tiro extra (cada golpe solta tiros teleguiados em outros inimigos), munição incendiária (queima), criogênica (deixa lento) e de choque (25% de chance de pular em 2 inimigos), Mira laser (crítico), Overclock (+15% de dano) e Bateria (ultimate cheia na hora).
  - **Bruto:** Vida extra (+20%), Pernas hidráulicas (+12% de velocidade), Escudo (60 no começo de cada sala), Dash extra e Couraça (-10% de dano recebido).
  - **Duração:** os upgrades valem até o fim da run e se acumulam até um máximo. Cada compra repetida do mesmo upgrade custa 60% a mais. Kit médico e Bateria são de uso na hora, com preço fixo.
  - **Créditos:** o caixa é do grupo e começa com 40¢; o upgrade fica para quem comprou. Medido com a IA, cada andar rende de 55¢ a 95¢ (mais nos andares com elite e com chefe), cerca de 1.100¢ na run.

---

## 3. O mapa: salas e corredores

- **Planta do andar:** salas numa grade, ligadas por **corredores**. A aparência do corredor muda com o mundo: passarela neon na cidade, ponte de madeira na montanha, cabo de dados na Deepnet.
- **Geração:** a cada partida o jogo sorteia a planta (quais posições da grade têm sala e como elas se ligam) e preenche cada sala com um **modelo desenhado à mão**, sorteado da lista daquele mundo.
- **Formatos de sala:** quadrada, retangular, em L, em cruz, com buraco ou pilar no meio.
- **Portas:** ao entrar numa sala de combate, as portas fecham; ao limpar a sala, abrem.
- **Minimapa** no canto: salas já vistas, sala atual e ícones das salas especiais.

**Tipos de sala:**

| Sala | O que tem |
|---|---|
| Início | sem inimigos, ponto de partida do andar; tem as bancas dos **vendedores** |
| Combate | 2 ou 3 ondas de inimigos; as portas abrem no fim |
| Elite | um inimigo elite com escolta; ao limpar, **escolha de carta** |
| Terminal | o "baú": **escolha de carta**, sem luta |
| Desafio (opcional) | uma regra especial (sem dash, contra o tempo...) com recompensa melhor |
| Chefe | o chefe do mundo; ao vencer, **escolha de carta** e o portal para o próximo andar |

**Regras da geração (primeira versão):**
- O caminho do início ao chefe passa por pelo menos 4 salas de combate.
- Há 1 terminal por andar, fora do caminho principal (é preciso explorar). A loja virou os vendedores da sala inicial.
- A sala do chefe fica no ponto mais distante do início.
- Sem becos sem saída longos demais.

---

## 4. Mundos (biomas)

| Mundo | Como é | Mecânica própria | Já existe algo parecido |
|---|---|---|---|
| **Neon City** | cidade cheia de outdoors, lojas e letreiros | letreiros em curto, caixas que quebram | Praça Neon e Telhado Neon |
| **On the Beach** | praia com várias piscinas | inimigos aquáticos; os que andam em terra (tartaruga, caranguejo, peixe) saem da água | tubarão da Sina |
| **The Jungle** | selva com árvores | cipós que bloqueiam a passagem e quebram ao levar dano | caixas de papelão, arbustos do Jardim |
| **The Desert** | deserto | tempestades de areia que diminuem a visão | chuva e relâmpagos do Telhado |
| **Mountain** | montanhas ligadas por pontes de madeira, quase sem chão | as salas são platôs e os corredores são as pontes; quem cai da ponte leva dano e volta para a ponte | — |
| **Deepnet** | parte obscura da internet, destruída e cheia de bugs | glitches, chão que some e reaparece | glitch da Matriarca, fenda do Kairo |
| **Rottenness** | mundo podre | piscinas de podridão que causam dano ao longo do tempo; mais de 4 s dentro, o jogador cai | gás do Laboratório |
| **The Moon** | a lua, com extraterrestres | quem é derrotado fica flutuando | — |
| **The Web** | cheio de teias de aranha | cair na teia prende: é preciso bater para sair; as aranhas reconstroem as teias e as deixam maiores | teia do Weaver |

---

## 5. Câmera em grupo

- A câmera segue o **meio do grupo** (média da posição dos jogadores vivos).
- Quando o grupo se espalha, a câmera **se afasta** até um limite.
- Passou do limite, quem ficou longe é **puxado** até o grupo, com uma linha neon e um efeito de teleporte.
- Sozinho, a câmera segue o jogador com uma pequena folga para o lado em que ele anda.
- Só se desenha o que aparece na tela, e o chão de cada sala fica guardado em imagem (como o chão das arenas hoje).

---

## 6. Combate

### Mira
Automática, como hoje: golpes e ultimates vão no inimigo mais perto. Com muitos inimigos, a mira dá **prioridade a quem está à frente** do lutador (na direção em que ele anda), para não ficar virando para trás ao passar no meio de um grupo. No celular continua só o botão: a mira se resolve sozinha.

### Dash (no lugar da defesa, só neste modo)
- Vai na **direção que o jogador está segurando** (analógico, setas/WASD ou celular).
- Parado: vai **para trás**, se afastando do inimigo mais perto.
- **Invencível** por um instante (~0,2 s).
- **2 cargas**, cada uma recarrega em ~1 s.
- **Quebra o medo** (Fear) e solta da teia mais rápido.
- No celular o botão DEFESA vira DASH; no teclado e no controle, o botão de defesa.

### Peso dos golpes
- Inimigos comuns são empurrados para longe; o golpe forte derruba.
- Tremida na tela e congelamento curto (hit stop) nos golpes fortes e nas mortes, com limites para não cansar com 30 inimigos.

### Os 28 lutadores neste modo
Os kits foram feitos para duelo (um alvo de cada vez). Neste modo eles recebem **ajustes próprios**, numa tabela separada, **sem mexer no equilíbrio do PvP**:
- A ultimate carrega também ao **derrotar inimigos**.
- Quem só acerta um alvo ganha alcance ou área (ex.: Spark, Nyx).
- Quem já acerta vários pode precisar de um pouco menos de dano (ex.: Bershow, Tessa).
- Healers curam o grupo e ganham algum ataque em área.
- A tabela é ajustada com lutas simuladas, como já fazemos no PvP.

**Feito (tabela `DISTRICT_TUNING` no `distrito.js`):**
- **Limite por golpe:** nenhum golpe tira mais que **50% da vida** de um inimigo comum (elites e chefes não têm limite). Assim uma ultimate em área (Hades, Spark) não limpa a sala sozinha.
- **Multiplicador de dano por boneco** contra os inimigos do distrito (vale para golpes, ultimates e dano contínuo). Mais dano para quem bate em um alvo só ou cura (Zarek ×3,4, Vex ×3, Celestia, Flora e Fenris ×2,8, Akane e Nyx ×2,6, Jack ×2...). Menos para quem já limpava rápido (Hades ×0,85, Gear ×0,7 por causa das 4 torretas).
- **Spark (choque em cadeia):** no distrito, a corrente pula do alvo principal para até **2 inimigos perto** (até 170 px de um elo para o outro). Os elos extras ficam lentos e levam 60% do dano do choque. Com isso, o dano dele no distrito ficou em ×0,8. No PvP, continua um alvo só.
- **Cangeras (Tribunal coletivo):** no distrito a pena do PvP (sem ultimate) não pegava em ninguém, porque inimigo não tem energia. Lá o tribunal congela só 1,5 s.
  - **Ondas:** cada uma das 3 marteladas solta uma onda em volta dele (230 × 130 px), que machuca e empurra os inimigos.
  - **Réu:** a elite ou o chefe, se houver; senão, quem mais bateu no grupo. Sai **CULPADO**: atordoado por 1,5 s (chefe: metade) e levando +40% de dano de todos por 8 s.
  - **Confisco de bens:** por 10 s, os inimigos derrubados soltam o dobro de créditos (inclusive os que as ondas matam).
  - **Medido com a IA:** sem a ult, ele levava de 63 a 142 s por sala; com ela, de 21 a 41 s, e junta cerca de 40% mais créditos.
- **Choque do Spark no distrito:** golpes de inimigos não quebram o choque. O dano deles cresce a cada sala e passava sempre do limite de 25, zerando o choque toda hora.
- **Vida das elites e chefes:** cresce só **3% por sala de dificuldade** (`ELITE_HP_GROWTH`); os comuns crescem 15%. Antes, o chefe do andar 2 passava de 17 mil de vida.
  - Vida base: Viúva Neon **1200** (era 4200), Gatuno **1400** (era 3800).
  - A Viúva solta no máximo **4 filhotes** (eram 8), porque a mira automática ia toda nos filhotes.
  - Medido no andar 2, solo: ~35 s (Spark) a ~2 min (Gear contra a Viúva); a maioria entre 1 e 1,5 min.
- Medido com a IA jogando sozinha nas 2 primeiras salas: antes, as salas levavam de **23 s a 110-150 s**; depois, ficam entre **~30 e ~55 s** para todos.

---

## 7. Cartas de cibernética (a progressão)

O jogador monta um **kit de até 6 cartas** (cada carta é uma cibernética). As cartas **acompanham a partida inteira**, de um mundo para o outro, e quem cai e é revivido **mantém** o kit.

### Como se ganha
Ao vencer um chefe, limpar uma sala de elite ou usar um terminal, aparecem **3 cartas** e o jogador escolhe uma. Os vendedores também podem vender cartas.

### Como sobem de nível
- **Pegando de novo:** se a carta oferecida já está no kit, escolhê-la **sobe o nível** dela.
- **Usando:** as cartas que agem (dash, disparos, auras, teleporte) ganham XP a cada uso e sobem de nível sozinhas.
- As passivas (roubo de vida, espinhos) só sobem pegando de novo.
- **Kit cheio (6 cartas):** as próximas ofertas só trazem cartas do kit (para subir de nível) ou a opção de **trocar** uma.

### Raridade
- **Comum** (ciano): bônus simples.
- **Rara** (rosa): muda um pouco o jeito de jogar.
- **Lendária** (dourada): muda muito; inclui a carta exclusiva de cada lutador.

### Primeira lista

| Carta | Raridade | Efeito | Por nível |
|---|---|---|---|
| Roubo de Vida | comum | cura parte do dano causado | mais cura (menos em Akane, Jack e Nyx, que já roubam vida) |
| Campo de Choque | rara | aura em volta que dá choque nos inimigos próximos | mais dano e área |
| Campo Tóxico | rara | aura em volta que envenena (Poison) | mais área e duração |
| Disparo Duplo | rara | **atiradores:** cada tiro sai em dobro. **Corpo a corpo:** o golpe tem um **eco** (o corte sai duas vezes) | mais disparos/ecos |
| Dash Extra | comum | +1 carga de dash | 2 → 3 → 4 cargas |
| Dash Cortante | rara | o dash causa dano em quem atravessa | mais dano |
| Núcleo Criogênico | rara | chance de **congelar** o inimigo ao acertar (chefes só ficam lentos) | mais chance e tempo |
| Salto Predador | lendária | ao derrotar um inimigo, **teleporta** para o próximo alvo (alcance limitado para não fugir da câmera do grupo) | mais alcance e dano no pouso |
| Armadura de Espinhos | comum | devolve parte do dano recebido | mais dano refletido |
| Bateria Reserva | lendária | ao cair, volta uma vez com 30% de vida | uma vez a mais por nível |

### Lendárias de cada lutador (exemplos)
- **Tessa:** *Linha de Fibra*: os fios passam sozinhos para os inimigos próximos.
- **Kairo:** *Pane em Cascata*: quando um inimigo entra em pane, a corrupção se espalha para os vizinhos.
- **Vex:** *Cronodrive Estendido*: cada inimigo derrotado no Cronodrive adiciona 0,5 s.
- **Gear:** *Linha de Montagem*: uma torreta a mais e torretas que se consertam.
- (uma para cada um dos 28 lutadores, a definir)

### No cooperativo
- Cada jogador escolhe a **sua** carta **ao mesmo tempo**: 3 cartas na cor de cada um.
- Quem joga no celular vê as 3 cartas **na tela do celular** e escolhe por lá.
- A luta fica pausada até todos escolherem.

---

## 8. Efeitos (debuffs)

Os inimigos e os chefes aplicam efeitos nos jogadores (e algumas cartas aplicam nos inimigos).

| Efeito | O que faz |
|---|---|
| **Fear** | afasta o jogador, deixa lento e impede de atacar enquanto ele se afasta. O dash quebra o medo. |
| **Poison** | tira 4% da vida **atual** a cada 2 s durante 10 s e diminui o dano em 25% |
| **Weakness** | -30% de dano; cada novo acerto em até 5 s soma mais 5%, mesmo que o anterior já tenha passado |
| **Blind** | a **mira automática desliga**: o golpe sai para onde o lutador está virado |
| **Stun** | parado, sem poder fazer nada. No cooperativo, pode virar **Traidor**: o atordoado passa a atacar os aliados por alguns segundos (reaproveita o hack da Matriarca) |
| **Burned** | 2% da vida máxima a cada 3 s; dura 9 s; aplicar de novo só reinicia o tempo |
| **Radiação** | cada acúmulo tira 2% da vida máxima a cada 2 s e cria uma área em volta que tira 3% de quem estiver perto (inclusive aliados) |
| **Molhado** (novo) | vem da água; eletricidade causa mais dano em quem está molhado |

**Regras para não frustrar:**
- **Imunidade curta** depois de Stun e Fear (ex.: 2 s), para não ficar travado sem parar com muitos inimigos.
- Todo efeito tem um **ícone** em cima do lutador e na HUD.
- Chefes recebem os efeitos com duração reduzida.

---

## 9. Inimigos

Inimigos comuns são **bem mais leves** que um lutador (IA simples, poucos estados), para caberem 30 a 40 na tela. Cada inimigo é um **molde** (o jeito de lutar) com uma **pegadinha** própria, e cada mundo tem os seus.

**Moldes:**

| Molde | Comportamento |
|---|---|
| Corredor | corre até o jogador e bate; vem em grupo |
| Atirador | mantém distância e atira; foge quando o jogador chega perto |
| Voador | rápido, passa por cima dos obstáculos |
| Brutamontes | lento, muita vida, golpe em área com aviso no chão |
| Controle | prende ou deixa lento (teia, gelo...) |

**Inimigos:**

| Inimigo | Molde | Pegadinha | Reaproveita |
|---|---|---|---|
| Zumbi | corredor | vem em grandes grupos | — |
| Mini-Robô | atirador ou corredor | alguns têm armas | tiros dos atiradores |
| Morcego | voador | ataques rápidos e erráticos | — |
| Aranha | controle (e atirador) | joga teia que deixa lento e pode prender | teia do Weaver |
| Tubarão | corredor (água) | só no mundo da praia, nada pelas piscinas | tubarão da Sina |
| Tartaruga | brutamontes | gira e vai rebatendo nas paredes, mas toma 50% a mais de dano | bola do Coleone e do Craque |

- **Elites:** versões com aura, mais vida e um efeito extra (escudo, veneno, rapidez).
- **Ondas:** cada sala de combate tem 2 ou 3 ondas; a próxima começa quando sobram poucos inimigos da anterior.
- **Drops:** créditos (para os vendedores) e, raramente, uma cápsula de vida.

---

## 10. Chefes

| Chefe | O que faz | Mundo sugerido | Reaproveita |
|---|---|---|---|
| **Megashark** | tubarão em corpo de humano gigante | On the Beach | tubarão da Sina |
| **Drakken** | dragão duplo que troca de forma na luta: **Dragomoon** (sombras: Fear e Blind, "trevas eternas") e **Dragosun** (luz: Burned e Blind, "brilho solar") | The Moon | troca de forma do Zarek |
| **Brutus / Vulcanos** | gigante de pedra que atordoa; a segunda forma, Vulcanos, deixa rastros de lava, tem um vulcão nas costas e causa Burned, Stun e Weakness | The Desert | — |
| **The Twins** (Tempestor e Solaris) | dois ninjas irmãos, vento e fogo, que fazem combo: o tornado de um pega o fogo do outro, dobra o dano e cresce | Neon City | tornado do Kaze, fogo do Hades |
| **MechaMonkey** | macaco tecnológico, elétrico, que atordoa e se move muito rápido pulando nas paredes | The Jungle | — |
| **Benedito** | velho mestre de artes marciais, rápido, desvia bem e segura alguns ataques (ensina a usar golpe forte e dash) | Mountain | defesa dos lutadores |
| **Gatuno** | joga novelos de lã que ricocheteiam nas paredes e ficam voando pela fase (até 3), ataca com garras e mia, atordoando quem estiver perto | Neon City | bola do Coleone e do Craque |
| **Firetress** | fênix que lança chamas, dá rasantes que deixam fogo no chão e grita, queimando quem estiver perto | The Desert | fogo do Hades |
| **Cérbero-X** | já existe | Neon City | — |
| **Matriarca** | já existe | Deepnet | — |

### A Morte (encontro especial)
Na **primeira vez que um jogador cai** na partida, em vez de esperar como fantasma, ele vai para um **duelo com a Morte** numa mini-arena separada. A Morte causa **222% do dano do jogador**.
- **Vencer** revive o jogador.
- **Vencer sem levar dano (perfect)** permite enfrentá-la de novo numa próxima queda; cada perfect na mesma partida deixa a Morte mais forte.
- Nas quedas seguintes vale a regra normal do cooperativo (ver abaixo).

---

## 11. Pets

Antes de entrar na partida, cada jogador escolhe um pet que o acompanha. Os pets são **pequenos e discretos**, para a tela não ficar cheia com 4 jogadores.

| Pet | O que faz |
|---|---|
| **Mecha Duck** | pato cibernético que hackeia as balas inimigas e faz elas errarem |
| **Sand Cat** | joga areia nos inimigos e deixa eles cegos (Blind) |
| **Sharker** | tubarão que joga água nos inimigos (deixa **Molhado**: eletricidade causa mais dano) |
| **BYTE** (nome provisório; outras ideias: *1010*, *B1T*, *N0DE*) | drone que atira nos inimigos |
| **Dragão** | joga bolas de fogo nos inimigos |
| **Ball** | fica quicando nos inimigos: pouco dano, mas não para de rebater |

**Feito (`pets.js`):** a tela de pets aparece depois da escolha do lutador. Com vários jogadores, cada um escolhe na sua vez; também dá para escolher "Sorteio". O pet voa do lado do dono, não leva dano e o dano dele cresce junto com a vida dos inimigos.
- **Mecha Duck:** hackeia as balas inimigas perto do dono. Elas trocam de lado e vão nos inimigos. Também desmancha os novelos do Gatuno. Sem balas no ar, trava um inimigo por 0,75 s.
- **Sand Cat:** areia em área a cada 4 s. Os inimigos ficam **cegos** por 3 s: andam perdidos e o golpe ou tiro sai para um lado qualquer. Nas elites e chefes, o efeito dura a metade.
- **Sharker:** jato d'água em área a cada 3,3 s. Empurra, deixa lento e **Molhado** por 6 s; molhado, o inimigo leva +50% de dano elétrico (Spark e Kairo).
- **1010** (o drone): laser no inimigo mais perto, a cada 0,66 s.
- **Dragão:** bola de fogo a cada 3 s, que explode em área. O alvo direto fica queimando.
- **Ball:** quica de inimigo em inimigo sem parar; sem inimigos, roda em volta do dono.
- Sozinhos, com o jogador parado, os pets de dano matam de 4 a 8 inimigos por minuto. Os de suporte (pato e gato) quase não matam: o forte deles é o efeito.

---

## 12. Cooperativo: cair e reviver

- Na **primeira queda** de cada jogador, ele enfrenta **A Morte** (seção 10).
- Nas outras, com a vida zerada, o lutador fica **derrubado** no chão, piscando, com um contador de **15 s**.
- Um aliado parado ao lado por **2 s** o levanta com **30% de vida**.
- Se o contador acabar, ele vira **fantasma** (só assiste) e **volta sozinho** quando o grupo limpar a sala ou usar um terminal, com pouca vida.
- **Todos caídos ao mesmo tempo:** fim da partida.
- **Sozinho:** depois da Morte, só a carta *Bateria Reserva* salva da derrota.

**Dificuldade por número de jogadores:** mais jogadores, mais inimigos por onda e mais vida para elites e chefes.

---

## 13. Telas e HUD

- **Entrada:** o Distrito Zero vira um quarto card na tela inicial (ou entra dentro de Solo e Multiplayer; a decidir). O submenu escolhe de 1 a 4 jogadores e os controles; depois vem a escolha dos lutadores e dos pets.
- **HUD de cada jogador:** compacto, com vida, ultimate, cargas de dash, ícones dos efeitos e as 6 vagas do kit (com o nível de cada carta).
- **Minimapa** no canto, **créditos** do grupo e o **nome do mundo**.
- **Fim da partida:** mundo alcançado, tempo, inimigos derrotados por jogador e o kit de cada um.
- **Locutor:** chamadas novas em inglês (ex.: "ROOM CLEARED!", "ELITE!", "NEW WORLD!", "LEVEL UP!").

---

## 14. Técnico

- **Código separado:** `distrito.js` (andares, salas, portas, câmera), `inimigos.js` (inimigos leves e ondas), `cartas.js` (lista, sorteio, níveis e efeitos), `efeitos.js` (debuffs) e `pets.js`. Os modos atuais não mudam.
- **Mundo maior que a tela:** hoje o jogo desenha uma arena de tamanho fixo. Aqui o mundo é o andar inteiro, com a câmera do grupo e o desenho limitado ao que aparece na tela.
- **Reaproveitar o que já existe:** teia (Weaver), tubarão (Sina), bola que rebate (Coleone e Craque), troca de forma (Zarek), hack (Matriarca), glitch (Matriarca e Kairo), tornado (Kaze), fogo (Hades).
- **Desempenho:** inimigos leves, limite de efeitos da pixelfx ao mesmo tempo e chão de cada sala guardado em imagem. Testar num PC mais fraco.
- **Equilíbrio:** a mesma ideia das lutas simuladas do PvP, rodando andares inteiros com a IA para medir tempo e dificuldade.
- **Sem módulos ES:** tudo em scripts comuns, para continuar abrindo o `index.html` direto do disco.

---

## 15. Ordem de construção

O conteúdo total (9 mundos, 8 chefes novos, inimigos, efeitos, pets e cartas) é para muitos meses. Por isso, primeiro uma **fatia pequena e completa**; depois, cada mundo novo vira uma atualização própria do jogo (mapa, inimigos e chefe).

**Fatia 1: Neon City**
1. **Uma sala de teste:** Zumbi e Mini-Robô, ondas, portas que fecham e abrem, dash e mira priorizando a frente. Já dá para jogar com os lutadores de hoje.
2. **Andar gerado:** várias salas ligadas por corredores, câmera do grupo, minimapa e o puxão de quem fica para trás.
3. **Cartas:** kit de 6 vagas, escolha de 1 entre 3 (no PC e no celular), níveis, terminal e sala de elite. Primeiras **10 cartas**.
4. **Cooperativo:** derrubado, reviver, fantasma e dificuldade por número de jogadores.
5. **Efeitos:** Stun, Poison e Burned. Inimigo Aranha (com teia).
6. **Chefe:** Gatuno ou Benedito. **2 pets** (BYTE e Ball).
7. **A Morte** e ajustes gerais.

**Depois:** um mundo por atualização (ex.: The Web → Deepnet → Beach...), cada um com seus inimigos, chefe, efeitos e cartas novas.

---

## 16. Em aberto

- **Brutus / Vulcanos:** quando aparece a segunda forma? (A anotação diz "caso enfrente um fire": é se o jogador estiver usando fogo, ou se o mundo anterior for de fogo?)
- **A Morte:** o duelo vale também no modo sozinho? O que ganha quem faz perfect, além de poder enfrentá-la de novo?
- **Ordem dos mundos:** sorteada a cada partida, ou uma sequência fixa com dificuldade crescente?
- **Progressão entre partidas:** por enquanto nada fica salvo. Ideia para depois: vencer chefes libera cartas e pets novos.
- **Entrada no menu:** quarto card na tela inicial, ou dentro de Solo e Multiplayer?
- **Celular:** a escolha das cartas na tela do celular precisa de uma tela nova no `controle.html`.
- **Nomes:** o drone (BYTE, 1010...), as lendárias de cada lutador e os inimigos de cada mundo.
