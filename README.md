![Detecção de fraudes — Projeto Aplicado I · Mackenzie](./assets/cover.svg)

# Detecção de fraudes

**[Demonstração ao vivo (GitHub Pages)](https://httpsdebs.github.io/Projeto_Aplicado_I/)**

## O que é

Estudo de classificação de fraudes em 284.807 transações de cartão.<br>
Veja como a regressão logística se saiu diante de classes desbalanceadas.

## Interação

Role o estudo para aproximar as etapas e os resultados em perspectiva. Uma máscara revela o código e o gráfico das 148 fraudes do conjunto de teste.

## Tecnologias

Python, pandas, scikit-learn, Jupyter.

## Execução local

Na raiz do repositório, execute `python3 -m http.server 8000` e abra [localhost:8000](http://localhost:8000/).

## O que faz

- Explora os dados e a distribuição das classes.
- Analisa 284.807 transações, das quais aproximadamente 0,17% são fraudes.
- Aplica SMOTE para balanceamento e avalia modelos de classificação, incluindo Random Forest.

## Como abrir ou rodar

Instale as dependências com `pip install -r requirements.txt`. Obtenha `data/creditcard.csv` pelo Git LFS e rode o [notebook](scripts/main.ipynb) a partir de `scripts/`.

### Resultados reportados

Na saída salva da regressão logística, a AUC-ROC foi de 0,9587 e o recall da classe de fraude foi de 60,81%.

## Fontes e créditos

O notebook usa o arquivo `data/creditcard.csv`.

- Déborah Silvério Alves Morales
- Diógenes Nimário de Araújo Pereira
- Lucas Iglezias dos Anjos
- Luiz Benlardi Neto
- [Apresentação](https://www.youtube.com/watch?v=cSnMEPGrhTU)
