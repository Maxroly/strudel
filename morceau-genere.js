// Tempo : 126 BPM | Accords : C - Am - F - G
setcpm(126/4)

const kick = s("<[bd ~ ~ bd bd ~ ~ ~] [bd ~ ~ ~ bd ~ ~ bd] [bd ~ ~ ~ bd ~ ~ ~] [bd ~ ~ bd bd ~ ~ ~]>").gain(0.47)
const snare = s("<[~ ~ sd ~ ~ ~ sd ~] [~ ~ sd ~ ~ ~ sd ~] [~ ~ sd ~ ~ ~ sd sd] [~ ~ sd ~ ~ ~ sd sd]>").gain(0.29)
const hats = s("<[~ ~ ~ ~ ~ ~ ~ ~] [~ ~ hh hh ~ hh ~ ~] [~ ~ ~ ~ ~ hh hh ~] [hh ~ hh ~ ~ ~ ~ hh]>").gain(0.19)
const basse = note("<[c2 c2 g2 ~ ~ ~ e2 ~] [a1 ~ c2 ~ e2 c2 ~ ~] [f1 ~ a1 c2 ~ ~ a1 ~] [g1 ~ ~ ~ ~ ~ g1 d2]>").s("gm_synth_bass_2").gain(0.4)
const piano = note("<[[c4,e4,g4] ~ ~ ~ ~ ~ [c4,e4,g4] ~] [[a3,c4,e4] ~ [a3,c4,e4] ~ [a3,c4,e4] ~ ~ ~] [[f3,a3,c4] [f3,a3,c4] ~ ~ [f3,a3,c4] ~ [f3,a3,c4] ~] [[g3,b3,d4] [g3,b3,d4] ~ ~ ~ ~ ~ ~]>").s("gm_piano").gain(0.31)

stack(kick, snare, hats, basse, piano)
