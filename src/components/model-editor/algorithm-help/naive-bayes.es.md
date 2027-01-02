# Naive Bayes
Naive Bayes calcula qué clase es más probable a partir de las características del ejemplo, como si cada una fuera independiente de las demás.

## Hiperparámetros
- **Suavizado de varianza:** Cantidad que se suma a la varianza de cada característica para evitar divisiones entre 0. Al aumentarla, las probabilidades suelen ser menos extremas.
- **Suavizado de probabilidad a priori de clase:** Cuanto mayor es, menos importa que una clase tenga más ejemplos que otra.
