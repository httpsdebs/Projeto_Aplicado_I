# Detecção de fraudes em transações de cartão

Projeto aplicado do Mackenzie que classifica transações de cartão com aprendizado supervisionado.

## O que faz

- Explora os dados e a distribuição das classes.
- Analisa 284.807 transações, das quais aproximadamente 0,17% são fraudes.
- Aplica SMOTE para balanceamento e avalia modelos de classificação, incluindo Random Forest.

## Tecnologias

Python, Jupyter, pandas, scikit-learn e imbalanced-learn.

## Como abrir ou rodar

Instale as dependências com `pip install -r requirements.txt`. Obtenha `data/creditcard.csv` pelo Git LFS e rode o [notebook](scripts/main.ipynb) a partir de `scripts/`.

### Resultados reportados

O README original registra AUC-ROC de **0,98** e recall de **0,92** para a classe de fraude. A precisão do Random Forest não consta no README original.

## Fontes e créditos

O notebook lê `data/creditcard.csv`. A origem da base precisa ser confirmada.

- Déborah Silvério Alves Morales
- Diógenes Nimário de Araújo Pereira
- Lucas Iglezias dos Anjos
- Luiz Benlardi Neto
- [Apresentação](https://www.youtube.com/watch?v=cSnMEPGrhTU)

## Licença

Licença a definir.
