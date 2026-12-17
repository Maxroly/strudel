"""Genere morceau-genere.js : python generateur.py"""

from pathlib import Path
import random
import re


ACCORDS = {
    "C": (("c2", "e2", "g2"), ("c4", "e4", "g4")), # Do majeur
    "Am": (("a1", "c2", "e2"), ("a3", "c4", "e4")), # La mineur
    "A": (("a1", "c#2", "e2"), ("a3", "c#4", "e4")), # La majeur
    "F": (("f1", "a1", "c2"), ("f3", "a3", "c4")), # Fa majeur
    "G": (("g1", "b1", "d2"), ("g3", "b3", "d4")), # Sol majeur
    "D": (("d1", "f#1", "a1"), ("d3", "f#3", "a3")), # Ré majeur
    "Dm": (("d1", "f1", "a1"), ("d3", "f3", "a3")), # Ré mineur
    "Em": (("e1", "g1", "b1"), ("e3", "g3", "b3")) # Mi mineur
}

# Enchainement d'accords possibles pour générer le morceau
PROGRESSIONS = (
    ("C", "Am", "F", "G"),
    ("C", "G", "Am", "F"),
    ("Am", "F", "C", "G"),
    ("F", "C", "G", "Am"),
    ("Em", "F", "G", "Am"),
    ("Em", "C", "G", "D"),
    ("C", "F", "G"),
    ("G", "C", "D"),
    ("G", "Em", "C", "D"),
    ("G", "D", "Em", "C"),
)

PIANOS = (
    "gm_piano", 
    "gm_epiano1", 
    "gm_epiano2"
)
BASSES = (
    "gm_acoustic_bass",
    "gm_electric_bass_finger",
    "gm_electric_bass_pick",
    "gm_synth_bass_2",
)


def mesure_percussions():
    kick = ["bd", "~", "~", "~", "bd", "~", "~", "~"]
    snare = ["~", "~", "sd", "~", "~", "~", "sd", "~"]
    for position in (1, 3, 5, 7):
        if random.random() < 0.2:
            kick[position] = "bd"
    if random.random() < 0.25:
        snare[7] = "sd"
    hats = ["hh" if random.random() < 0.8 else "~" for _ in range(8)]
    return kick, snare, hats


def mesure_basse(notes):
    mesure = [notes[0]]
    for position in range(1, 8):
        probabilite = 0.65 if position in (2, 4, 6) else 0.3
        mesure.append(random.choice(notes) if random.random() < probabilite else "~")
    return mesure


def mesure_piano(notes):
    accord = "[" + ",".join(notes) + "]"
    return [
        accord if position == 0 or random.random() < (0.45 if position % 2 == 0 else 0.12) else "~"
        for position in range(8)
    ]


def motif(mesures):
    return "<" + " ".join("[" + " ".join(mesure) + "]" for mesure in mesures) + ">"


def generer_morceau(precedent=""):
    ancien_tempo = re.search(r"^setcpm\((\d+)/4\)", precedent, re.MULTILINE)
    tempos = list(range(90, 131))
    if ancien_tempo and int(ancien_tempo.group(1)) in tempos:
        tempos.remove(int(ancien_tempo.group(1)))
    tempo = random.choice(tempos)
    progression = random.choice(PROGRESSIONS)
    instrument_basse = random.choice(BASSES)
    instrument_piano = random.choice(PIANOS)
    volume_kick = random.randint(40, 55) / 100
    volume_snare = random.randint(25, 40) / 100
    volume_hats = random.randint(12, 25) / 100
    volume_basse = random.randint(25, 40) / 100
    volume_piano = random.randint(20, 35) / 100
    kicks, snares, hats, basses, pianos = [], [], [], [], []

    for nom_accord in progression:
        kick, snare, hat = mesure_percussions()
        notes_basse, notes_piano = ACCORDS[nom_accord]
        kicks.append(kick)
        snares.append(snare)
        hats.append(hat)
        basses.append(mesure_basse(notes_basse))
        pianos.append(mesure_piano(notes_piano))

    return f"""// Tempo : {tempo} BPM | Accords : {" - ".join(progression)}
setcpm({tempo}/4)

const kick = s("{motif(kicks)}").gain({volume_kick})
const snare = s("{motif(snares)}").gain({volume_snare})
const hats = s("{motif(hats)}").gain({volume_hats})
const basse = note("{motif(basses)}").s("{instrument_basse}").gain({volume_basse})
const piano = note("{motif(pianos)}").s("{instrument_piano}").gain({volume_piano})

stack(kick, snare, hats, basse, piano)
"""


def main():
    fichier = Path(__file__).resolve().with_name("morceau-genere.js")
    precedent = fichier.read_text(encoding="utf-8") if fichier.exists() else ""
    fichier.write_text(generer_morceau(precedent), encoding="utf-8")
    print(f"Morceau genere : {fichier}")
    print("Copiez son contenu dans Strudel pour l'ecouter.")


if __name__ == "__main__":
    main()
