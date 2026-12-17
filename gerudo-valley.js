// Gerudo Valley - The Legend of Zelda: Ocarina of Time
// Musique : Koji Kondo / Arrangement piano : Zunawe (NinSheetMusic)
// 1 cycle = 1 mesure de 4/4, noire = 120
// Forme : intro (mes. 1-7), puis mes. 8-43 jouees deux fois (reprise)

setcpm(120/4)

// ---------- Main droite ----------
const melodie = note("<I@7 T@72>".pickRestart({
  I: `<
    [~@3 d4@2 f#4@2 a4@2 f4 [f4,g#4] [f4,b4] [f4,c#5]@8 ~@12]@2
    ~ ~ ~ ~ ~
  >`,
  T: `<
    [~ c#4 f#4 g#4 a4@3 c#4 f#4 g#4 a4@6]
    [~ d4 f#4 g#4 a4@3 d4 f#4 g#4 a4@6]
    [~ b3 e4 f#4 g#4@3 b3 e4 f#4 g#4@6]
    [~ f#4 g#4 f#4 f4@12]
    [~ [c#4,c#5] [f#4,f#5] [g#4,g#5] [a4,a5]@3 [c#4,c#5] [f#4,f#5] [g#4,g#5] [a4,a5]@6]
    [~ [d4,d5] [f#4,f#5] [g#4,g#5] [a4,a5]@3 [d4,d5] [f#4,f#5] [g#4,g#5] [a4,a5]@6]
    [~ [b3,b4] [e4,e5] [f#4,f#5] [g#4,g#5]@3 [b3,b4] [e4,e5] [f#4,f#5] [g#4,g#5]@6]
    [~ [a4,a5] [b4,b5] [a4,a5] [g#4,g#5]@12]
    [~@2 c#4@3 a4@3 g#4@3 f#4@3 c#4@2]
    [e4@4 e4 f#4 e4 d4@9]
    [~@2 b3@3 g#4@3 f#4@3 e4@3 d4@2]
    [c#4@4 d4 e4 d4 c#4@9]
    [~@2 c#4@3 a4@3 g#4@3 f#4@3 c#4@2]
    [e4@4 e4 f#4 e4 d4@7 [b3,d4]@2]
    [[g#3,b3]@6 [b3,f#4]@2 [b3,e4]@6 [g#3,d4]@2]
    [[g#3,c#4]@16]
    [~@2 a4@3 g#4@3 a4@3 g#4@3 c#4@2]
    [e4@5 d4 c#4 d4@9]
    [~@2 g#4@3 f#4@3 g#4@3 e4@3 d4@2]
    [c#4@4 d4 e4 d4 c#4@9]
    [~@2 f#3 g#3 a3 c#4@2 ~ f#3 g#3 a3 c#4@5]
    [~@2 f#3 g#3 a3 d4@2 ~ f#3 g#3 a3 d4@3 [b3,d4]@2]
    [[g#3,b3]@6 [e4,g#4]@2 [d4,f#4]@6 [g#3,b3]@2]
    [[g#3,c#4]@16]
    [a4 g#4 a4@8 f#4 g#4 a4 b4 a4 g#4]
    [a4 g#4 a4@14]
    [g#4 f#4 g#4@8 e4 f#4 g#4 a4 g#4 f#4]
    [g#4 f#4 f4@14]
    [[c#4,a4] [b3,g#4] [c#4,a4]@8 [a3,f#4] [b3,g#4] [c#4,a4] [d4,b4] [c#4,a4] [b3,g#4]]
    [[c#4,a4] [b3,g#4] [c#4,a4]@14]
    [[d4,b4] [c#4,a4] [d4,b4]@8 [b3,g#4] [c#4,a4] [d4,b4] [e4,c#5] [f#4,d5] [g#4,e5]]
    [[f4,c#5] [f#4,d5] [f4,c#5]@14]
    [[~@2 a4 g#4@3 a4@2]*2, f#4*2]
    [[~@2 a4 g#4@3 a4@2]*2, d4*2]
    [[~@2 b4 a#4@3 b4@2]*2, e4*2]
    [d5 e5 d5 c#5@13]
  >`,
})).s("piano").gain(0.8).clip(1)

// ---------- Main gauche ----------
// Un motif par accord (fa# mineur, re, mi, do#)
const F = "[f#2,a2,c#3,f#3] [a2,c#3,f#3] [a2,c#3,f#3] [a2,c#3,f#3] f#2 [a2,c#3,f#3]@2 [a2,c#3,f#3] [f#2,a2,c#3,f#3] [a2,c#3,f#3] [a2,c#3,f#3] [a2,c#3,f#3] f#2 [a2,c#3,f#3]@2 [a2,c#3,f#3]"
const D = "[d2,f#2,a2,d3] [f#2,a2,d3] [f#2,a2,d3] [f#2,a2,d3] d2 [f#2,a2,d3]@2 [f#2,a2,d3] [d2,f#2,a2,d3] [f#2,a2,d3] [f#2,a2,d3] [f#2,a2,d3] d2 [f#2,a2,d3]@2 [f#2,a2,d3]"
const E = "[e2,g#2,b2,e3] [g#2,b2,e3] [g#2,b2,e3] [g#2,b2,e3] e2 [g#2,b2,e3]@2 [g#2,b2,e3] [e2,g#2,b2,e3] [g#2,b2,e3] [g#2,b2,e3] [g#2,b2,e3] e2 [g#2,b2,e3]@2 [g#2,b2,e3]"
const C = "[c#2,f2,g#2,c#3] [f2,g#2,c#3] [f2,g#2,c#3] [f2,g#2,c#3] c#2 [f2,g#2,c#3]@2 [f2,g#2,c#3] [c#2,f2,g#2,c#3] [f2,g#2,c#3] [f2,g#2,c#3] [f2,g#2,c#3] c#2 [f2,g#2,c#3]@2 [f2,g#2,c#3]"



// gain : accent sur la syncope de chaque demi-mesure
const basse = note("<I@3 A@4 A@72>".pickRestart({
  I: `<
    [c#3 g#3 b3 ~@5 ~ c#3 f3 d3 c#3@8 ~@12]@2
    ~
  >`,
  A: "<F D E C>".pickRestart({ F, D, E, C }),
})).s("piano").gain("<0.8!3 [[0.4@5 0.6@2 0.4]*2]!76>").clip(1)

stack(melodie, basse)
