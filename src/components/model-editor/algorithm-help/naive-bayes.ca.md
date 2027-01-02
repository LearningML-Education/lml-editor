# Naive Bayes
Naive Bayes calcula quina classe és més probable a partir de les característiques de l'exemple, com si cadascuna fos independent de les altres.

## Hiperparàmetres
- **Suavitzat de variància:** Quantitat que se suma a la variància de cada característica per evitar divisions entre 0. En augmentar-la, les probabilitats solen ser menys extremes.
- **Suavitzat de la probabilitat a priori de classe:** Com més gran és, menys importa que una classe tingui més exemples que una altra.
