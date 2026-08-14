# GeoFire ROC - Manual de Usuario y Guía Metodológica

**GeoFire ROC** es una aplicación web interactiva diseñada para la **calibración de umbrales óptimos de severidad de incendios forestales** y la **evaluación de desempeño estadístico de índices espectrales de teledetección** (`dNBR`, `RBR` y `RdNBR`) mediante **Curvas ROC (Receiver Operating Characteristic)** y el **método de Hanley & McNeil (1982)**.

---

## 📂 Contenido del Proyecto

* **`index.html`**: Interfaz visual de la aplicación web (abre con doble clic en cualquier navegador).
* **`styles.css`**: Hoja de estilos del diseño responsivo y gráficos.
* **`app.js`**: Motor matemático y estadístico de matrices de confusión, integración de curvas ROC y pruebas de hipótesis.
* **`README.md`**: Este manual de uso y documentación científica.
* **`MANUAL_METODOLOGICO_Y_FORMULAS.html`**: Documento con formato enriquecido imprimible o compatible con Word.

---

## 🚀 Cómo Iniciar la Aplicación

1. Navega a la carpeta del proyecto:
   `C:\Users\TEMP\.gemini\antigravity\scratch\severidad-incendios-roc\`
2. Haz doble clic sobre el archivo **`index.html`** (o arrástralo a Google Chrome, Microsoft Edge o Mozilla Firefox).
3. La aplicación se ejecutará instantáneamente de forma local, **sin necesidad de conexión a internet ni instalación de servidores**.

---

## 🖥️ Explicación de Cada Apartado de la Aplicación

### 1. 📊 Dashboard General
* **Objetivo:** Ofrece una vista ejecutiva con los principales indicadores del estudio.
* **Elementos:**
  * **KPIs de cabecera:** Identifica automáticamente el **Mejor Clasificador** (según el mayor valor de AUC), el total de casos de quema ($N_a$), casos de control ($N_n$) y número de umbrales evaluados ($51$).
  * **Tarjetas comparativas por índice:** Muestra de forma simultánea el AUC, umbral óptimo, Youden $J$ máximo y Exactitud (*Accuracy*) para `dNBR`, `RBR` y `RdNBR`.
  * **Gráfica Combinada de Curvas ROC:** Superpone las curvas escalonadas de los tres índices frente a la línea diagonal de referencia diagnóstica (azar, $AUC = 0.50$).

---

### 2. 🗄️ Base de Datos
* **Objetivo:** Visualizar, gestionar y actualizar el conjunto de muestras de verdad de terreno.
* **Funciones:**
  * **Buscador en tiempo real:** Filtra por ID de muestra o clase.
  * **Eliminar muestras:** Permite descartar filas atípicas con recálculo automático instantáneo.
  * **Restaurar Datos Base:** Botón en la barra superior para volver al conjunto de calibración inicial.
  * **Cargar Datos:** Botón para importar nuevos archivos CSV o pegar datos tabulados.

---

### 3. 📈 Análisis Individual de Índices (`dNBR`, `RBR`, `RdNBR`)
Cada pestaña analiza en profundidad el comportamiento de un índice específico:
* **Umbral Óptimo Seleccionado:** Resalta el valor de corte que maximiza el Índice de Youden $J$.
* **Métricas Principales:**
  * **AUC:** Calidad de discriminación global del índice.
  * **Sensibilidad (TPR):** Proporción de áreas quemadas correctamente identificadas ($VP / (VP + FN)$).
  * **Especificidad (TNR):** Proporción de áreas no quemadas correctamente descartadas ($VN / (FP + VN)$).
  * **Exactitud (Accuracy):** Porcentaje total de aciertos ($ (VP + VN) / Total $).
  * **Medida F1:** Media armónica entre precisión y sensibilidad.
* **Curva ROC Individual:** Muestra la curva empírica escalonada con el **Punto Óptimo** marcado en color destacado.
* **Gráfico Sensibilidad vs. Especificidad (Trade-off):** Muestra el cruce entre la curva descendente de sensibilidad, la curva ascendente de especificidad y la curva del Índice de Youden $J$.
* **Matriz de Confusión para los 51 Umbrales:** Tabla completa que lista para cada punto de corte $f(0) \dots f(50)$ los valores de $VP, FP, VN, FN$, error, precisión y Youden $J$.
* **Exportar Tabla:** Descarga en CSV la matriz completa de ese índice.

---

### 4. ⚖️ Comparación & Método de Hanley & McNeil (1982)
* **Objetivo:** Validación estadística rigurosa para contrastar si un índice es significativamente superior a otro.
* **Métricas evaluadas:**
  * **Parámetros $Q_1$ y $Q_2$:** Probabilidades condicionales de ordenamiento estocástico.
  * **Error Estándar ($SE$):** Precisión del estimador del AUC.
  * **Comparación por pares:**
    * $dNBR \text{ vs. } RBR$
    * $RBR \text{ vs. } RdNBR$
    * $dNBR \text{ vs. } RdNBR$
  * **Estadístico $Z$ y $p$-valor:** Contraste de hipótesis formal. Si $p < 0.05$, la superioridad del índice es **Estadísticamente Significativa**.

---

### 5. 🎯 Clasificador en Vivo (Predictor)
* **Objetivo:** Aplicación práctica de los umbrales calibrados para diagnosticar nuevos puntos observados.
* **Instrucciones de uso:**
  1. Selecciona el índice en el menú desplegable (ej. `RBR`).
  2. Escribe el valor numérico obtenido del satélite o medido en campo (ej. `0.35`).
  3. Haz clic en **Clasificar**.
  4. El sistema arrojará el diagnóstico visual (**Área Quemada** en rojo o **Área No Quemada** en verde), la desviación porcentual respecto al umbral y el nivel de certeza estadística.

---

## 📋 Requisitos de Formato de la Base de Datos

Para cargar un nuevo archivo CSV en la aplicación, la tabla debe estructurarse con las siguientes columnas:

```csv
ID,Clase_,Clase,dNBR,RBR,RdNBR
1,Quema,1,820.45,0.4120,11.2400
2,Quema,1,795.12,0.3950,10.8500
3,Control,0,419.07,0.2100,5.4500
4,Control,0,250.13,0.1250,3.2500
```

### Especificación de Columnas:
| Columna | Tipo | Requerido | Descripción |
| :--- | :--- | :--- | :--- |
| **`ID`** | Texto o Entero | Opcional | Identificador único de la parcela o punto de muestreo. |
| **`Clase_`** | Texto | Opcional | Etiqueta descriptiva (`Quema` o `Control`). |
| **`Clase`** | Binario (`1` o `0`) | **Obligatorio** | **`1`** = Quema (Verdad de terreno positiva)<br>**`0`** = Control (Verdad de terreno negativa) |
| **`dNBR`** | Numérico continuo | **Obligatorio** | Valor del índice differenced Normalized Burn Ratio. |
| **`RBR`** | Numérico continuo | **Obligatorio** | Valor del índice Relativized Burn Ratio. |
| **`RdNBR`** | Numérico continuo | **Obligatorio** | Valor del índice Relativized Differenced NBR. |

### Consideraciones Técnicas:
1. **Punto decimal:** Utilizar el punto (`.`) como separador decimal.
2. **Valores negativos:** Se admiten valores negativos (típicos en parcelas de control o con incremento de biomasa post-evento).
3. **Sin valores nulos:** Asegurarse de no incluir celdas vacías (`NA`, `#N/A`, etc.) en las columnas de los índices.

---

## 🧪 Recomendaciones de Muestreo de Campo ($N_a$ y $N_n$)

| Nivel de Muestreo | Casos Quemados ($N_a$) | Casos Control ($N_n$) | Total de Muestras ($N$) |
| :--- | :---: | :---: | :---: |
| **Mínimo Estadístico** | 20 a 25 | 20 a 25 | 40 a 50 |
| **Estudio Estándar / Publicación** | 30 a 50 | 30 a 50 | 60 a 100 |
| **Estudio a Gran Escala / Regional** | > 50 | > 50 | > 100 |

* **Balance $1:1$:** Aunque el análisis ROC es matemáticamente independiente de la prevalencia, una relación de aproximadamente 50% de casos quemados y 50% de control maximiza la potencia de la prueba $Z$ de Hanley & McNeil y minimiza el error estándar.
* **Independencia Espacial:** Distribuir las parcelas a lo largo de la cuenca/área afectada evitando la autocorrelación espacial (muestreos excesivamente cercanos entre sí).

---

## 📚 Fundamento Científico y Fórmulas Matemáticas

### 1. Generación de los Umbrales de Decisión
A partir de los valores ordenados $y_{(1)} \le y_{(2)} \le \dots \le y_{(N)}$:
* $f(0) = \min(y) - 1$
* $f(k) = \frac{y_{(k)} + y_{(k+1)}}{2} \quad \text{para } k = 1, \dots, N-1$
* $f(N) = \max(y) + 1$

### 2. Matriz de Confusión en Cada Umbral
Para cada umbral $T$:
* **Verdadero Positivo ($VP$):** $\text{Clase} = 1 \text{ y } y \ge T$
* **Falso Negativo ($FN$):** $\text{Clase} = 1 \text{ y } y < T$
* **Falso Positivo ($FP$):** $\text{Clase} = 0 \text{ y } y \ge T$
* **Verdadero Negativo ($VN$):** $\text{Clase} = 0 \text{ y } y < T$

### 3. Métricas Diagnósticas Derivadas
* **Sensibilidad (Tasa de Verdaderos Positivos - TPR):**
  $$\text{Sensibilidad} = \frac{VP}{VP + FN}$$
* **Especificidad (Tasa de Verdaderos Negativos - TNR):**
  $$\text{Especificidad} = \frac{VN}{FP + VN}$$
* **1 - Especificidad (Tasa de Falsos Positivos - FPR):**
  $$\text{FPR} = \frac{FP}{FP + VN} = 1 - \text{Especificidad}$$
* **Exactitud (Accuracy):**
  $$\text{Accuracy} = \frac{VP + VN}{VP + FP + VN + FN}$$
* **Precisión (Valor Predictivo Positivo - PPV):**
  $$\text{Precisión} = \frac{VP}{VP + FP}$$
* **Medida F1:**
  $$F_1 = \frac{2 \cdot VP}{2 \cdot VP + FP + FN}$$
* **Índice de Youden $J$ (Punto de Corte Óptimo):**
  $$J = \text{Sensibilidad} + \text{Especificidad} - 1 = \text{TPR} - \text{FPR}$$
  $$\text{Umbral Óptimo} = \arg\max_{T} J(T)$$

### 4. Método de Hanley & McNeil (1982)
* **Parámetro $Q_1$:**
  $$Q_1 = \frac{AUC}{2 - AUC}$$
* **Parámetro $Q_2$:**
  $$Q_2 = \frac{2 \cdot AUC^2}{1 + AUC}$$
* **Error Estándar del AUC ($SE$):**
  $$SE(AUC) = \sqrt{\frac{AUC(1 - AUC) + (N_a - 1)(Q_1 - AUC^2) + (N_n - 1)(Q_2 - AUC^2)}{N_a \cdot N_n}}$$
* **Prueba de Hipótesis $Z$ entre dos Curvas ROC:**
  $$\text{Diferencia} = |AUC_1 - AUC_2|$$
  $$SE_{\text{comb}} = \sqrt{SE_1^2 + SE_2^2}$$
  $$Z = \frac{\text{Diferencia}}{SE_{\text{comb}}}$$
  $$p\text{-valor} = 2 \cdot (1 - \Phi(|Z|))$$
  *Criterio:* $p < 0.05 \implies$ **Diferencia Estadísticamente Significativa**.

---

## 📖 Referencias Bibliográficas

1. **Hanley, J. A., & McNeil, B. J. (1982).** The meaning and use of the area under a receiver operating characteristic (ROC) curve. *Radiology*, 143(1), 29–36.
2. **Hanley, J. A., & McNeil, B. J. (1983).** A method of comparing the areas under receiver operating characteristic curves derived from the same cases. *Radiology*, 148(3), 839–843.
3. **Youden, W. J. (1950).** Index for rating diagnostic tests. *Cancer*, 3(1), 32–35.
4. **Key, C. H., & Benson, N. C. (2006).** Landscape assessment: Ground measure of severity, the Composite Burn Index; and Remote sensing of severity, the Normalized Burn Ratio. *FIREMON: Fire Effects Monitoring and Inventory System*, RMRS-GTR-164-CD.
5. **Miller, J. D., & Thode, A. E. (2007).** Quantifying burn severity in a heterogeneous landscape with a relative version of the delta Normalized Burn Ratio (RdNBR). *Remote Sensing of Environment*, 109(1), 66–80.
6. **Parks, S. A., Dillon, G. K., & Miller, C. (2014).** A new metric for quantifying burn severity: The relativized burn ratio (RBR). *Remote Sensing*, 6(3), 1827–1844.
