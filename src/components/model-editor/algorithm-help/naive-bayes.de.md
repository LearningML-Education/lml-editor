# Naive Bayes
Naive Bayes berechnet aus den Merkmalen des Beispiels, welche Klasse am wahrscheinlichsten ist, als wäre jedes Merkmal von den anderen unabhängig.

## Hyperparameter
- **Varianzglättung:** Betrag, der zur Varianz jedes Merkmals addiert wird, um nicht durch 0 zu teilen. Wird er erhöht, sind die Wahrscheinlichkeiten meist weniger extrem.
- **Glättung der Klassenpriori:** Je höher der Wert, desto weniger zählt es, dass eine Klasse mehr Beispiele hat als eine andere.
