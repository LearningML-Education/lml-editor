# Naive Bayes
Naive Bayes calcule quelle classe est la plus probable à partir des caractéristiques de l'exemple, comme si chacune était indépendante des autres.

## Hyperparamètres
- **Lissage de la variance :** Quantité ajoutée à la variance de chaque caractéristique pour éviter de diviser par 0. Si on l'augmente, les probabilités sont en général moins extrêmes.
- **Lissage de l'a priori des classes :** Plus il est élevé, moins il importe qu'une classe ait plus d'exemples qu'une autre.
