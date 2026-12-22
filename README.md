![Detecção de fraudes — Regressão logística   /   148 fraudes no teste](./assets/cover.svg)

# Detecção de fraudes

Das 148 fraudes no conjunto de teste, o modelo identificou 90. Ao rolar, os gráficos e o código mostram como chegamos ao recall de 60,81% e à AUC-ROC de 0,9587.

**[Abrir no GitHub Pages](https://httpsdebs.github.io/Projeto_Aplicado_I/)**

Python, pandas, scikit-learn, Jupyter.

Para testar, rode `python3 -m http.server 8000` na raiz e abra [localhost:8000](http://localhost:8000/).

## Reprodução da análise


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
