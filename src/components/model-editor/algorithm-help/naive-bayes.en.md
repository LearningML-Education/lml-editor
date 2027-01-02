# Naive Bayes
Naive Bayes calculates which class is most likely from the features of the example, as if each feature were independent of the others.

## Hyperparameters
- **Variance smoothing:** Amount added to the variance of each feature to avoid dividing by 0. Increasing it usually makes the probabilities less extreme.
- **Class prior smoothing:** The higher it is, the less it matters that one class has more examples than another.
