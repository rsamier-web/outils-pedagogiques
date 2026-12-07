"""Construit source/data/vocabulaire.json à partir de la liste en markdown.
Usage : python3 source/build_data.py source/data/vocabulaire-essentiel-300.md source/data/vocabulaire.json
f : forme du mot dans l'exemple complet quand elle diffère du mot (pluriel, majuscule).
g : forme grammaticale (n nom, a adjectif, v verbe) pour choisir des distracteurs de même forme."""
import re, json, sys
F = {
 "migration": "migrations", "citoyen": "citoyens", "esclave": "esclaves", "pôle": "pôles",
 "nom commun": "noms communs", "nom propre": "noms propres", "chiffre": "chiffres", "polygone": "polygones",
 "quadrilatère": "quadrilatères", "angle droit": "angles droits", "omnivore": "omnivores", "vertébré": "vertébrés",
 "invertébré": "invertébrés", "reptile": "reptiles", "poumon": "poumons", "ovipare": "ovipares",
 "marchand": "marchands", "impôt": "impôts", "État": "États", "cité": "cités", "monothéisme": "monothéismes",
 "strophe": "strophes", "cellule": "cellules", "micro-organisme": "micro-organismes", "veine": "veines",
 "résistance": "Résistance", "mégapole": "mégapoles", "bidonville": "bidonvilles", "inégalité": "inégalités",
 "pays émergent": "pays émergents", "préjugé": "préjugés", "complément circonstanciel": "compléments circonstanciels",
 "proposition": "propositions", "alexandrin": "alexandrins", "connecteur logique": "connecteurs logiques",
 "nombre premier": "nombres premiers", "nombre relatif": "nombres relatifs", "développer": "Développer",
 "factoriser": "Factoriser", "décomposeur": "décomposeurs", "neurone": "neurones",
 "plaque tectonique": "plaques tectoniques", "séisme": "séismes", "chromosome": "chromosomes",
 "bactérie": "bactéries", "antibiotique": "antibiotiques", "atome": "atomes", "énergie fossile": "énergies fossiles",
}
G = {"développer": "v", "factoriser": "v", "parallèles": "a", "perpendiculaires": "a", "carnivore": "a",
     "herbivore": "a", "omnivore": "a", "ovipare": "a", "implicite": "a"}
lvl = subj = None; out = []
for line in open(sys.argv[1], encoding="utf8"):
    m = re.match(r"## Niveau (\d)", line)
    if m: lvl = int(m.group(1)); continue
    m = re.match(r"### (.+?) \(\d+\)", line)
    if m: subj = m.group(1); continue
    if not line.startswith("| **"): continue
    mot, k, d, c, l = [x.strip() for x in line.strip().strip("|").split("|")]
    mot = mot.strip("*")
    assert c.count("______") == 1, c
    out.append({"id": len(out) + 1, "e": mot, "k": k, "n": lvl, "t": subj, "g": G.get(mot, "n"),
                "d": d, "x": [c.replace("______", F.get(mot, mot))], "c": c, "l": l})
missing = set(F) - {o["e"] for o in out} | set(G) - {o["e"] for o in out}
assert not missing, missing
json.dump(out, open(sys.argv[2], "w", encoding="utf8"), ensure_ascii=False, separators=(",", ":"))
print(len(out), "mots")
