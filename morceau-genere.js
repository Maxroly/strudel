// Tempo : 128 BPM | Accords : C - Am - F - G
setcpm(128/4)

const kick = s("<[bd ~ ~ bd bd ~ ~ ~] [bd ~ ~ ~ bd ~ ~ ~] [bd ~ ~ ~ bd ~ ~ ~] [bd ~ ~ ~ bd ~ ~ ~]>").gain(0.5)
const snare = s("<[~ ~ sd ~ ~ ~ sd ~] [~ ~ sd ~ ~ ~ sd ~] [~ ~ sd ~ ~ ~ sd sd] [~ ~ sd ~ ~ ~ sd ~]>").gain(0.35)
const hats = s("<[hh ~ ~ hh hh hh hh hh] [hh ~ ~ hh ~ hh hh ~] [hh ~ hh hh hh hh hh hh] [hh hh ~ hh ~ hh hh hh]>").gain(0.2)
const basse = note("<[c2 e2 e2 ~ g2 c2 g2 ~] [a1 c2 e2 ~ a1 c2 c2 e2] [f1 ~ f1 c2 ~ ~ c2 f1] [g1 ~ g1 ~ g1 g1 d2 ~]>").s("gm_synth_bass_2").gain(0.35)
const piano = note("<[[c4,e4,g4] ~ ~ ~ [c4,e4,g4] [c4,e4,g4] ~ ~] [[a3,c4,e4] ~ [a3,c4,e4] ~ [a3,c4,e4] ~ ~ ~] [[f3,a3,c4] ~ [f3,a3,c4] ~ [f3,a3,c4] ~ ~ ~] [[g3,b3,d4] ~ [g3,b3,d4] ~ [g3,b3,d4] ~ [g3,b3,d4] ~]>").s("gm_epiano2").gain(0.3)

stack(kick, snare, hats, basse, piano)
