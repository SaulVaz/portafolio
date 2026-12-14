/*
 * Proyectos del portafolio. Para agregar uno, copia un bloque { ... } y edita sus campos.
 * El orden aqui es el orden en la pagina.
 *
 * Campos de texto: un string (igual en ambos idiomas) o { "es": "...", "en": "..." }.
 * "description" y "reasoning" aceptan <strong>.
 * "categories": "webdev" (Full Stack) y/o "data" (Data Science).
 * "image" (opcional): { "src": "assets/projects/....webp", "alt": {...} }, captura 1200x750 (16:10).
 * Etiquetas: "icon" es un id de los <symbol> de index.html (icon-01...), o "path" con el trazo SVG.
 *
 * Es un .js (no .json) para que la pagina funcione tambien abierta con doble clic, sin servidor.
 */
window.Portfolio = window.Portfolio || {};
window.Portfolio.projects = [
  {
    "id": "r-studio-covid",
    "categories": [
      "data"
    ],
    "period": "Feb 2022 — Mar 2022",
    "type": {
      "es": "Proyecto académico",
      "en": "Academic project"
    },
    "title": {
      "es": "Análisis de COVID-19 — México, Inglaterra y Rusia",
      "en": "COVID-19 Analysis — Mexico, England and Russia"
    },
    "where": "— Tec de Monterrey",
    "description": {
      "es": "Análisis estadístico comparativo del impacto del COVID-19 en tres países: México, Inglaterra y Rusia. Estudié métricas clave como número de contagios y muertes por coronavirus en un período de tiempo específico. Generé un reporte con gráficas por país para identificar cuál tuvo la mejor respuesta ante la pandemia, presentando los hallazgos de forma visual y clara.",
      "en": "Comparative statistical analysis of COVID-19's impact across three countries: Mexico, England and Russia. I studied key metrics such as infection and death counts within a specific time period. Generated a report with charts per country to identify which had the best response to the pandemic, presenting findings in a clear, visual way."
    },
    "reasoning": {
      "es": "<strong>R Studio</strong> es la herramienta estándar para análisis estadístico y visualización de datos en ciencias de la salud y epidemiología. Su ecosistema de paquetes como ggplot2 permite construir gráficas de calidad publicable con pocas líneas de código, ideal para comparar tendencias entre países en el mismo reporte.",
      "en": "<strong>R Studio</strong> is the standard tool for statistical analysis and data visualization in health sciences and epidemiology. Its package ecosystem, including ggplot2, lets you build publication-quality charts with few lines of code — ideal for comparing country-level trends in a single report."
    },
    "tags": [
      {
        "label": "R",
        "icon": "icon-15",
        "color": "#276DC3"
      },
      {
        "label": "R Studio",
        "icon": "icon-15",
        "color": "#276DC3"
      },
      {
        "label": {
          "es": "Análisis estadístico",
          "en": "Statistical analysis"
        }
      },
      {
        "label": {
          "es": "Visualización de datos",
          "en": "Data visualization"
        }
      },
      {
        "label": "ggplot2"
      }
    ]
  },
  {
    "id": "clarios-dashboard",
    "categories": [
      "data"
    ],
    "period": {
      "es": "Sep 2023 — Dic 2023",
      "en": "Sep 2023 — Dec 2023"
    },
    "type": {
      "es": "Empresa: Clarios",
      "en": "Company: Clarios"
    },
    "title": {
      "es": "Dashboard de Ventas — Clarios",
      "en": "Sales Dashboard — Clarios"
    },
    "where": "— Clarios · Digital Solutions Intern",
    "description": {
      "es": "Diseñé y construí un dashboard completo para el equipo de ventas de Clarios manejando desde la extracción de base de datos hasta la presentación visual de los datos. Implementé el proceso ETL completo con Python — extracción automatizada, transformación y carga — para garantizar una entrega de información precisa y oportuna que mejorara la toma de decisiones del equipo comercial.",
      "en": "Designed and built a complete dashboard for Clarios' sales team, handling everything from database extraction to visual data presentation. Implemented the full ETL process with Python — automated extraction, transformation and loading — to ensure accurate, timely data delivery that improved commercial decision-making."
    },
    "reasoning": {
      "es": "<strong>Python</strong> fue el centro del pipeline ETL por su ecosistema de librerías para manipulación de datos (Pandas) y su facilidad para automatizar tareas repetitivas de extracción. <strong>Power BI</strong> para la capa de visualización: el equipo de ventas ya lo usaba, lo que eliminó la curva de aprendizaje y aceleró la adopción del dashboard.",
      "en": "<strong>Python</strong> was the core of the ETL pipeline due to its data manipulation ecosystem (Pandas) and ease of automating repetitive extraction tasks. <strong>Power BI</strong> for the visualization layer: the sales team already used it, eliminating the learning curve and speeding up adoption. Automating the full process instead of doing it manually reduced errors and freed the team to focus on analysis rather than data prep."
    },
    "tags": [
      {
        "label": "Python",
        "icon": "icon-07",
        "color": "#3776AB"
      },
      {
        "label": "Pandas",
        "icon": "icon-12",
        "color": "#9b8fd4"
      },
      {
        "label": "ETL"
      },
      {
        "label": "Power BI",
        "icon": "icon-14",
        "color": "#F2C811"
      },
      {
        "label": "SQL"
      },
      {
        "label": "Data Pipeline"
      }
    ]
  },
  {
    "id": "titanic-ml",
    "categories": [
      "data"
    ],
    "period": {
      "es": "Ago 2024 — Sep 2024",
      "en": "Aug 2024 — Sep 2024"
    },
    "type": {
      "es": "Proyecto académico",
      "en": "Academic project"
    },
    "title": "Titanic — Machine Learning from Disaster",
    "where": "— Tec de Monterrey",
    "description": {
      "es": "Modelo de machine learning para predecir la supervivencia de pasajeros del Titanic. Evaluamos múltiples algoritmos (Árbol de Decisión, Red Neuronal, Regresión Logística y Random Forest), logrando la mayor precisión con Random Forest.",
      "en": "Machine learning model to predict Titanic passenger survival. We evaluated multiple algorithms (Decision Tree, Neural Network, Logistic Regression and Random Forest), achieving the best accuracy with Random Forest. I worked on dataset cleaning, transformation and feature engineering to ensure model quality."
    },
    "reasoning": {
      "es": "La decisión de usar <strong>Random Forest</strong> sobre los demás modelos no fue arbitraria: tras comparar métricas de accuracy, precisión y recall, Random Forest generalizó mejor por su naturaleza de ensemble. <strong>Scikit-Learn</strong> por su API unificada que nos permitió cambiar de modelo con mínimo refactoring.",
      "en": "The choice of <strong>Random Forest</strong> over other models wasn't arbitrary: after comparing accuracy, precision and recall across algorithms, Random Forest generalized best due to its ensemble nature, reducing the overfitting seen in the single Decision Tree. <strong>Scikit-Learn</strong> for its unified API that let us swap models with minimal refactoring during comparison."
    },
    "tags": [
      {
        "label": "Python",
        "icon": "icon-07",
        "color": "#3776AB"
      },
      {
        "label": "Scikit-Learn",
        "icon": "icon-11",
        "color": "#F7931E"
      },
      {
        "label": "Random Forest"
      },
      {
        "label": "Pandas",
        "icon": "icon-12",
        "color": "#9b8fd4"
      },
      {
        "label": "ML"
      }
    ]
  },
  {
    "id": "frida",
    "categories": [
      "webdev",
      "data"
    ],
    "period": {
      "es": "Ago 2024 — Sep 2024",
      "en": "Aug 2024 — Sep 2024"
    },
    "type": {
      "es": "Cliente: Softtek",
      "en": "Client: Softtek"
    },
    "title": {
      "es": "FRIDA — Asistente Virtual",
      "en": "FRIDA — Virtual Assistant"
    },
    "where": "— Tec de Monterrey × Softtek",
    "description": {
      "es": "Aplicación web desarrollada para Softtek que permite a los usuarios cargar documentos PDF, hacerle preguntas a FRIDA sobre el contenido, comparar archivos e implementé los métodos REST API, integré los endpoints con el frontend y diseñé la página de análisis.",
      "en": "Web application developed for Softtek that lets users upload PDF documents, ask FRIDA questions about the content, query PDF properties, and compare two or more files. I implemented REST API methods for data retrieval and management, integrated those endpoints with the frontend, and fully designed the analysis page. I also contributed to the chatbot by integrating NLP capabilities to answer queries based on PDF content."
    },
    "reasoning": {
      "es": "<strong>React + Tailwind CSS</strong> para una interfaz de análisis rápida e iterativa. La integración de <strong>NLP vía API</strong> fue la decisión clave: conectamos un modelo externo para lenguaje natural, reduciendo el tiempo de desarrollo.",
      "en": "<strong>React + Tailwind CSS</strong> to build a fast, iterative analysis interface where reusable components speed up work across multiple PDF views. The key decision was integrating <strong>NLP via API</strong>: instead of building our own engine, we connected an external model so FRIDA could answer in natural language — reducing development time and focusing effort on the user experience."
    },
    "tags": [
      {
        "label": "JavaScript",
        "icon": "icon-01",
        "color": "#F7DF1E"
      },
      {
        "label": "React",
        "icon": "icon-03",
        "color": "#61DAFB"
      },
      {
        "label": "Tailwind CSS",
        "icon": "icon-08",
        "color": "#06B6D4"
      },
      {
        "label": "REST API"
      },
      {
        "label": "NLP"
      },
      {
        "label": "OpenAI",
        "path": "M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494zM3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.759a.771.771 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646zM2.34 7.896a4.485 4.485 0 0 1 2.366-1.973V11.6a.766.766 0 0 0 .388.676l5.815 3.355-2.02 1.168a.076.076 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.896zm16.597 3.855l-5.833-3.387L15.119 7.2a.076.076 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667zm2.01-3.023l-.141-.085-4.774-2.782a.776.776 0 0 0-.785 0L9.409 9.23V6.897a.066.066 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zm-12.64 4.135l-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.453l-.142.08L8.704 5.46a.795.795 0 0 0-.393.681zm1.097-2.365l2.602-1.5 2.607 1.5v2.999l-2.597 1.5-2.607-1.5z",
        "color": "currentColor"
      }
    ]
  },
  {
    "id": "arca-continental",
    "categories": [
      "data"
    ],
    "period": {
      "es": "Sep 2024 — Dic 2024",
      "en": "Sep 2024 — Dec 2024"
    },
    "type": {
      "es": "Cliente: Arca Continental",
      "en": "Client: Arca Continental"
    },
    "title": {
      "es": "Segmentación de clientes — Arca Continental",
      "en": "Customer Segmentation — Arca Continental"
    },
    "where": "— Tec de Monterrey × Arca Continental",
    "description": {
      "es": "Clustering de productos para Arca Continental para identificar clientes potenciales. Segmenté patrones de compra en 12 clusters y 3 sub-clusters por clase económica. Apoyé modelos de IA que predicen ventas en un horizonte de cinco meses.",
      "en": "Product clustering for Arca Continental to identify potential customers for new product launches. I segmented purchasing patterns grouping products into 12 clusters and 3 sub-clusters by customer economic class. I contributed to dataset cleaning and transformation, and supported AI models predicting sales over a five-month horizon."
    },
    "reasoning": {
      "es": "<strong>Python en Google Colab</strong> para colaboración en tiempo real. <strong>Scikit-Learn</strong> con K-Means para datos tabulares de compras, explorando múltiples valores de K. <strong>Pandas y Numpy</strong> para la transformación del dataset.",
      "en": "<strong>Python on Google Colab</strong> enabled real-time collaboration with no setup friction. <strong>Scikit-Learn</strong>'s clustering algorithms (K-Means as the base) were ideal for tabular purchase data; we explored multiple K values until finding the granularity that made business sense for Arca. <strong>Pandas and Numpy</strong> for all dataset transformation, given the volume and need for efficient vectorized operations."
    },
    "tags": [
      {
        "label": "Python",
        "icon": "icon-07",
        "color": "#3776AB"
      },
      {
        "label": "Scikit-Learn",
        "icon": "icon-11",
        "color": "#F7931E"
      },
      {
        "label": "Pandas",
        "icon": "icon-12",
        "color": "#9b8fd4"
      },
      {
        "label": "Numpy",
        "icon": "icon-16",
        "color": "#4dabf7"
      },
      {
        "label": "Clustering"
      }
    ]
  },
  {
    "id": "compilador",
    "categories": [
      "webdev"
    ],
    "period": {
      "es": "Abr 2025 — Jun 2025",
      "en": "Apr 2025 — Jun 2025"
    },
    "type": {
      "es": "Proyecto académico",
      "en": "Academic project"
    },
    "title": {
      "es": "Compilador de Código",
      "en": "Code Compiler"
    },
    "where": "— Tec de Monterrey",
    "description": {
      "es": "Compilador personalizado que implementa las tres fases de compilación: análisis léxico, sintáctico y semántico. Construí un árbol semántico visual para que el usuario comprenda cómo el compilador interpreta el código paso a paso.",
      "en": "Custom compiler implementing the three main phases of the compilation process: lexical, syntactic and semantic analysis. I built a visual semantic tree so users can understand how the compiler interprets source code step by step."
    },
    "reasoning": {
      "es": "<strong>Python</strong> por su legibilidad y velocidad de prototipado. <strong>ANTLR</strong> es el estándar para lexers y parsers, lo que nos permitió enfocarnos en la lógica semántica, el verdadero reto del proyecto.",
      "en": "<strong>Python</strong> was the main choice for its readability and prototyping speed on text processing tasks. <strong>ANTLR</strong> is the industry standard for building lexers and parsers; using it instead of implementing the grammar from scratch let us focus on the semantic logic, which was the real challenge. The semantic tree visualization was designed with the student end-user experience in mind."
    },
    "tags": [
      {
        "label": "Python",
        "icon": "icon-07",
        "color": "#3776AB"
      },
      {
        "label": "ANTLR"
      },
      {
        "label": "Lexer"
      },
      {
        "label": "Parser"
      },
      {
        "label": {
          "es": "Árbol semántico",
          "en": "Semantic tree"
        }
      }
    ]
  },
  {
    "id": "netflix-clone",
    "categories": [
      "webdev"
    ],
    "period": "Jun 2025 — Jul 2025",
    "type": {
      "es": "Proyecto personal",
      "en": "Personal project"
    },
    "title": "Netflix Clone",
    "where": {
      "es": "— Proyecto personal",
      "en": "— Personal project"
    },
    "description": {
      "es": "Clon responsivo e interactivo de Netflix. Construí el frontend completo con Vite, React y Tailwind CSS, y el backend con Node.js y Express.js como REST API. Integré MongoDB con Mongoose para el modelado de datos.",
      "en": "Responsive and interactive Netflix clone that lets users watch movie trailers and manage multiple profiles. I built the full frontend with Vite, React and Tailwind CSS, and the backend with Node.js and Express.js structured as a well-organized REST API. Integrated MongoDB with Mongoose for data modeling and configured CORS for secure API consumption from the React client."
    },
    "reasoning": {
      "es": "<strong>Vite + React</strong> por rapidez y ecosistema maduro. <strong>TypeScript</strong> en el backend para type-safety. <strong>MongoDB con Mongoose</strong> para esquema flexible en datos multimedia. <strong>Express.js</strong> por su minimalismo para rutas REST.",
      "en": "I chose <strong>Vite + React</strong> for its development speed and mature ecosystem for complex UIs. <strong>TypeScript</strong> on the backend to ensure type-safety in models and avoid runtime errors. <strong>MongoDB with Mongoose</strong> was the natural choice for profile and multimedia data, where a flexible schema is an advantage. <strong>Express.js</strong> for its minimalism and ease of structuring REST routes clearly."
    },
    "tags": [
      {
        "label": "React",
        "icon": "icon-03",
        "color": "#61DAFB"
      },
      {
        "label": "Vite",
        "icon": "icon-17",
        "color": "#646CFF"
      },
      {
        "label": "Node.js",
        "icon": "icon-05",
        "color": "#6abf69"
      },
      {
        "label": "Express.js",
        "icon": "icon-06",
        "color": "currentColor"
      },
      {
        "label": "TypeScript",
        "icon": "icon-02",
        "color": "#3178C6"
      },
      {
        "label": "MongoDB",
        "icon": "icon-09",
        "color": "#47A248"
      },
      {
        "label": "Tailwind CSS",
        "icon": "icon-08",
        "color": "#06B6D4"
      }
    ],
    "links": [
      {
        "label": "GitHub",
        "href": "https://github.com/SaulVaz/Netflix-Clone"
      }
    ]
  },
  {
    "id": "gymapp",
    "categories": [
      "webdev"
    ],
    "period": {
      "es": "Oct 2025 — Dic 2025",
      "en": "Oct 2025 — Dec 2025"
    },
    "type": {
      "es": "Proyecto personal",
      "en": "Personal project"
    },
    "title": {
      "es": "GymApp — Aplicación Móvil Full Stack",
      "en": "GymApp — Full Stack Mobile App"
    },
    "where": {
      "es": "— Proyecto personal",
      "en": "— Personal project"
    },
    "image": {
      "src": "assets/projects/gymapp.webp",
      "alt": {
        "es": "Pantallas de inicio, rutinas y ejercicios de GymApp",
        "en": "GymApp welcome, routines and exercises screens"
      }
    },
    "description": {
      "es": "App móvil multiplataforma para gestión de rutinas de gimnasio. REST API con 20+ endpoints, auth JWT con roles, catálogo de 19 ejercicios, sistema de favoritos y registro de progreso. Base de datos con 8 tablas relacionales en PostgreSQL.",
      "en": "Complete cross-platform mobile app for gym routine management. I built a REST API with 20+ endpoints handling JWT authentication with roles, full CRUD for routines, a catalog of 19 exercises by muscle group, a favorites system, and session tracking with detailed progress history. The mobile frontend includes persistent auth, real-time workout tracking with weight/reps logging and progress stats. Database modeled with 8 relational tables in PostgreSQL."
    },
    "reasoning": {
      "es": "<strong>React Native + Expo</strong> para iOS y Android desde una sola base de código. <strong>PostgreSQL con Prisma</strong> fue clave por la naturaleza relacional de los datos (usuarios → rutinas → ejercicios → sets). <strong>JWT con bcrypt</strong> para auth stateless escalable.",
      "en": "<strong>React Native + Expo</strong> for cross-platform mobile development from a single codebase — iOS and Android without duplicating logic. <strong>PostgreSQL with Prisma</strong> was key: the relational nature of the data (users → routines → exercises → sessions → sets) demanded a typed schema and efficient JOIN queries, impossible to achieve cleanly with a NoSQL DB. <strong>JWT with bcrypt</strong> for stateless auth that scales without server-side sessions. <strong>Prisma ORM</strong> for type-safety in queries and controlled schema migrations."
    },
    "tags": [
      {
        "label": "React Native",
        "icon": "icon-03",
        "color": "#61DAFB"
      },
      {
        "label": "Expo"
      },
      {
        "label": "Node.js",
        "icon": "icon-05",
        "color": "#6abf69"
      },
      {
        "label": "Express",
        "icon": "icon-06",
        "color": "currentColor"
      },
      {
        "label": "PostgreSQL",
        "icon": "icon-10",
        "color": "#7a9ef0"
      },
      {
        "label": "Prisma"
      },
      {
        "label": "JWT"
      },
      {
        "label": "TypeScript",
        "icon": "icon-02",
        "color": "#3178C6"
      }
    ],
    "links": [
      {
        "label": "GitHub",
        "href": "https://github.com/SaulVaz/Aplicacion-Movil-GymApp"
      }
    ]
  },
  {
    "id": "house-prices-kaggle",
    "categories": [
      "data"
    ],
    "period": {
      "es": "Ene 2026 — Feb 2026",
      "en": "Jan 2026 — Feb 2026"
    },
    "type": {
      "es": "Competencia Kaggle",
      "en": "Kaggle Competition"
    },
    "title": "House Prices — Advanced Regression Techniques",
    "where": "— Kaggle Competition",
    "description": {
      "es": "Competencia de Kaggle para predecir precios de casas en Ames, Iowa con 79 variables. Pipeline ML completo: EDA, feature engineering (TotalSF, log1p), imputación estratégica, encoding ordinal y OHE, y comparación de 5 modelos. Mejor resultado con Stacking + XGBoost: RMSE ~0.029 (escala log).",
      "en": "Kaggle competition to predict residential house sale prices in Ames, Iowa using 79 variables. I built a complete ML pipeline: EDA with correlation analysis, feature engineering (TotalSF, log transforms), strategic missing value imputation, ordinal and One-Hot Encoding, and comparison of 5 algorithms (Linear Regression, RidgeCV, LassoCV, Random Forest, XGBoost). The final model was a Stacking Regressor with XGBoost as the best individual model achieving ~0.029 RMSE on the log scale."
    },
    "reasoning": {
      "es": "<strong>XGBoost</strong> como modelo final por su superioridad en datos tabulares — captura relaciones no lineales que los modelos lineales no pueden. <strong>Stacking Regressor</strong> para combinar Ridge, Random Forest y XGBoost. La <strong>transformación log1p</strong> en SalePrice fue clave: redujo la asimetría de 1.88 a 0.12, evitando que errores grandes dominen el entrenamiento.",
      "en": "<strong>XGBoost</strong> as the final model for its superiority on structured tabular data — gradient boosting captures non-linear relationships that linear models cannot. The <strong>Stacking Regressor</strong> combines each algorithm's strengths (Ridge for regularization, Random Forest for robustness, XGBoost for precision), reducing error vs any single model. The <strong>log1p transform</strong> on SalePrice was key: it reduced skewness from 1.88 to 0.12, preventing large absolute errors from dominating training. <strong>Scikit-Learn's ColumnTransformer</strong> to keep the pipeline reproducible and avoid data leakage by fitting the scaler only on train."
    },
    "tags": [
      {
        "label": "Python",
        "icon": "icon-07",
        "color": "#3776AB"
      },
      {
        "label": "Scikit-Learn",
        "icon": "icon-11",
        "color": "#F7931E"
      },
      {
        "label": "Pandas",
        "icon": "icon-12",
        "color": "#9b8fd4"
      },
      {
        "label": "Numpy",
        "icon": "icon-16",
        "color": "#4dabf7"
      },
      {
        "label": "XGBoost"
      },
      {
        "label": "Stacking"
      },
      {
        "label": "Feature Engineering"
      },
      {
        "label": "Google Colab",
        "icon": "icon-18",
        "color": "#F9AB00"
      },
      {
        "label": "Seaborn"
      }
    ],
    "links": [
      {
        "label": "Notebook",
        "href": "https://drive.google.com/file/d/1Hp5tapE2y3N-DIHbrXm48OFCfINs2fvK/view?usp=sharing"
      },
      {
        "label": "Kaggle",
        "href": "https://www.kaggle.com/competitions/house-prices-advanced-regression-techniques"
      }
    ]
  },
  {
    "id": "ai-chat-assistant",
    "categories": [
      "webdev"
    ],
    "period": "Feb 2026 — Mar 2026",
    "type": {
      "es": "Proyecto personal",
      "en": "Personal project"
    },
    "title": {
      "es": "AI Chat Assistant — Streaming en Tiempo Real",
      "en": "AI Chat Assistant — Real-Time Streaming"
    },
    "where": {
      "es": "— Proyecto personal",
      "en": "— Personal project"
    },
    "image": {
      "src": "assets/projects/ai-chat-assistant.webp",
      "alt": {
        "es": "Conversación en el AI Chat Assistant con respuesta y bloque de código",
        "en": "AI Chat Assistant conversation with an answer and a code block"
      }
    },
    "description": {
      "es": "Asistente de IA con streaming de respuestas en tiempo real vía Server-Sent Events. Múltiples conversaciones en sidebar, historial persistente, renderizado de Markdown con resaltado de código e integración con la API de Groq (GPT-OSS 120B).",
      "en": "AI Chat Assistant with real-time response streaming via Server-Sent Events. Supports multiple simultaneous conversations in a sidebar, persistent history with localStorage, full Markdown rendering with code block highlighting, and a polished dark theme. Integrated the Groq API (GPT-OSS 120B) as the language model for fast, high-quality responses."
    },
    "reasoning": {
      "es": "Elegí <strong>Vue 3 + Pinia</strong> deliberadamente para expandir mi stack más allá de React. <strong>SSE sobre WebSockets</strong> porque el flujo es unidireccional — más simple y eficiente para streaming de tokens. <strong>Groq (GPT-OSS 120B)</strong> por su velocidad de inferencia y su plan gratuito, clave para el efecto de escritura fluida en tiempo real. Cuando Groq retiró Llama 3.3, diagnostiqué el error en producción y migré de modelo cambiando una sola línea del backend.",
      "en": "I chose <strong>Vue 3 + Pinia</strong> over React deliberately, to expand my stack and explore the Composition API in a mid-complexity project. <strong>Server-Sent Events</strong> over WebSockets because the flow is unidirectional (server → client), making SSE simpler and more efficient for token streaming. <strong>Groq API with GPT-OSS 120B</strong> for its significantly faster inference speed and free tier — key to achieving a smooth real-time typing effect. When Groq retired Llama 3.3, I diagnosed the production error and migrated models by changing a single line in the backend. <strong>Vite</strong> as bundler for near-instant HMR during development."
    },
    "tags": [
      {
        "label": "Vue 3",
        "icon": "icon-04",
        "color": "#42b883"
      },
      {
        "label": "Pinia",
        "path": "M11.985 0C5.365 0 0 5.365 0 11.985S5.365 23.97 11.985 23.97 23.97 18.605 23.97 11.985 18.605 0 11.985 0zm5.436 7.448l-1.512 7.133c-.112.497-.41.617-.83.384l-2.294-1.69-1.107 1.065c-.122.122-.225.225-.462.225l.164-2.34 4.24-3.832c.184-.164-.04-.256-.286-.092L6.838 12.98l-2.256-.705c-.49-.153-.5-.49.103-.726l8.878-3.423c.409-.148.768.1.858.322z",
        "color": "#ffd859"
      },
      {
        "label": "Vite",
        "icon": "icon-17",
        "color": "#646CFF"
      },
      {
        "label": "Node.js",
        "icon": "icon-05",
        "color": "#6abf69"
      },
      {
        "label": "Express.js",
        "icon": "icon-06",
        "color": "currentColor"
      },
      {
        "label": "Tailwind CSS",
        "icon": "icon-08",
        "color": "#06B6D4"
      },
      {
        "label": "SSE"
      },
      {
        "label": "Groq API"
      },
      {
        "label": "GPT-OSS 120B"
      },
      {
        "label": "Streaming"
      }
    ],
    "links": [
      {
        "label": "GitHub",
        "href": "https://github.com/SaulVaz/Chat-Clone"
      },
      {
        "label": "Demo",
        "href": "https://chat-clone-saul.vercel.app"
      }
    ]
  },
  {
    "id": "stock-dashboard",
    "categories": [
      "webdev"
    ],
    "period": {
      "es": "Mar 2026 — Abr 2026",
      "en": "Mar 2026 — Apr 2026"
    },
    "type": {
      "es": "Proyecto personal",
      "en": "Personal project"
    },
    "title": {
      "es": "StockDash — Dashboard de Mercado en Tiempo Real",
      "en": "StockDash — Real-Time Stock Market Dashboard"
    },
    "where": {
      "es": "— Proyecto personal",
      "en": "— Personal project"
    },
    "image": {
      "src": "assets/projects/stockdash.webp",
      "alt": {
        "es": "Vista general de mercado en StockDash con índices, watchlist y noticias",
        "en": "StockDash market overview with indices, watchlist and news"
      }
    },
    "description": {
      "es": "Dashboard completo de mercado de valores con precios, noticias y earnings en tiempo real vía Finnhub API, e histórico de precios vía Yahoo Finance. Incluye vista general del mercado (S&P 500, Nasdaq, Dow Jones), watchlist con sparklines, gráficas de velas con indicadores MA, comparación de hasta 4 acciones, calendario de earnings, alertas de precio y un modelo de predicción técnica basado en RSI, momentum y medias móviles.",
      "en": "Full-featured stock market dashboard with real-time quotes, news and earnings via Finnhub API, and historical price data via Yahoo Finance. Includes market overview (S&P 500, Nasdaq, Dow Jones), watchlist with sparklines, candlestick and area charts with MA indicators, comparison of up to 4 stocks, earnings calendar, financial news feed, custom price alerts and a technical prediction model based on RSI, momentum and moving averages. All API calls are proxied through Next.js routes to keep keys secure server-side."
    },
    "reasoning": {
      "es": "<strong>Next.js con App Router</strong> fue la elección central: las API Routes del servidor permiten proxear las llamadas a Finnhub y Yahoo Finance sin exponer la API key al cliente. Como el endpoint de velas históricas de Finnhub es de pago, integré Yahoo Finance y adapté su respuesta al mismo formato para no tocar el frontend. <strong>TanStack Query</strong> para data fetching con cache y refetch automático cada 30 segundos. <strong>Zustand</strong> para estado global persistente de watchlist y alertas. <strong>TradingView Lightweight Charts</strong> por ser la librería de gráficas financieras más performante del ecosistema web.",
      "en": "<strong>Next.js with App Router</strong> was the core choice: server API Routes allow proxying Finnhub and Yahoo Finance calls without exposing the API key to the client — critical for a financial app. Since Finnhub's historical candles endpoint is paid-only, I integrated Yahoo Finance and mapped its response to the same format so the frontend didn't change. <strong>TanStack Query</strong> for data fetching with caching and automatic refetch, ideal for market data that changes every 30 seconds. <strong>Zustand</strong> for global watchlist and alerts state with localStorage persistence. <strong>TradingView Lightweight Charts</strong> because it's the most performant financial charting library for the web, used in production by real trading platforms."
    },
    "tags": [
      {
        "label": "Next.js",
        "path": "M11.572 0c-.176 0-.31.001-.358.007a19.76 19.76 0 0 1-.364.033C7.443.346 4.25 2.185 2.228 5.012a11.875 11.875 0 0 0-2.119 5.243c-.096.659-.108.854-.108 1.747s.012 1.089.108 1.748c.652 4.506 3.86 8.292 8.209 9.695.779.25 1.6.422 2.534.525.363.04 1.935.04 2.299 0 1.611-.178 2.977-.577 4.323-1.264.207-.106.247-.134.219-.158-.02-.013-.9-1.193-1.955-2.62l-1.919-2.592-2.404-3.558a338.739 338.739 0 0 0-2.422-3.556c-.009-.002-.018 1.579-.023 3.51-.007 3.38-.01 3.515-.052 3.595a.426.426 0 0 1-.206.214c-.075.037-.14.044-.495.044H7.81l-.108-.068a.438.438 0 0 1-.157-.171l-.05-.106.006-4.703.007-4.705.072-.092a.645.645 0 0 1 .174-.143c.096-.047.134-.051.54-.051.478 0 .558.018.682.154.035.038 1.337 1.999 2.895 4.361a10760.433 10760.433 0 0 0 4.735 7.17l1.9 2.879.096-.063a12.317 12.317 0 0 0 2.466-2.163 11.944 11.944 0 0 0 2.824-6.134c.096-.66.108-.854.108-1.748 0-.893-.012-1.088-.108-1.747-.652-4.506-3.859-8.292-8.208-9.695a12.597 12.597 0 0 0-2.499-.523A33.119 33.119 0 0 0 11.573 0zm4.069 7.217c.347 0 .408.005.486.047a.473.473 0 0 1 .237.277c.018.06.023 1.365.018 4.304l-.006 4.218-.744-1.14-.746-1.14v-3.066c0-1.982.01-3.097.023-3.15a.478.478 0 0 1 .233-.296c.096-.05.13-.054.5-.054z",
        "color": "currentColor"
      },
      {
        "label": "TypeScript",
        "icon": "icon-02",
        "color": "#3178C6"
      },
      {
        "label": "Tailwind CSS",
        "icon": "icon-08",
        "color": "#06B6D4"
      },
      {
        "label": "React Query",
        "icon": "icon-03",
        "color": "#61DAFB"
      },
      {
        "label": "Zustand",
        "path": "M16.634 16.504c.87-.075 1.543-.84 1.5-1.754-.047-.914-.796-1.648-1.709-1.648h-.061a1.71 1.71 0 0 0-1.648 1.769c.03.479.226.869.494 1.153C14.5 19.569 12.75 20.5 10.5 20.5c-1.334 0-2.458-.426-3.305-1.235L6.5 18.62V17c0-.552-.448-1-1-1H3c-.552 0-1 .448-1 1v3c0 .552.448 1 1 1h2.5c.552 0 1-.448 1-1v-.163A7.5 7.5 0 0 0 10.5 21.5c3.014 0 5.417-1.629 6.134-5z",
        "color": "#764ABC"
      },
      {
        "label": "TradingView Charts"
      },
      {
        "label": "Finnhub API"
      },
      {
        "label": "Yahoo Finance"
      },
      {
        "label": "shadcn/ui"
      }
    ],
    "links": [
      {
        "label": "GitHub",
        "href": "https://github.com/SaulVaz/stock-dashboard"
      },
      {
        "label": "Demo",
        "href": "https://stock-dashboard-beta-ebon.vercel.app"
      }
    ]
  },
  {
    "id": "mental-health-in-tech-kaggle",
    "categories": [
      "data"
    ],
    "period": {
      "es": "Abr 2026 — May 2026",
      "en": "Apr 2026 — May 2026"
    },
    "type": "Kaggle Dataset",
    "title": {
      "es": "Mental Health in Tech — Análisis EDA",
      "en": "Mental Health in Tech — EDA Analysis"
    },
    "where": "— Kaggle Dataset (OSMI)",
    "description": {
      "es": "Análisis exploratorio de datos de la encuesta de salud mental en el sector tecnológico (OSMI 2014) con más de 1,200 respuestas. Estudié factores como tamaño de empresa, acceso a tratamiento y actitudes hacia la salud mental. Generé visualizaciones de distribuciones, correlaciones y patrones para identificar qué variables influyen en si un empleado busca tratamiento.",
      "en": "Exploratory data analysis on the OSMI 2014 mental health in tech workplace survey with 1,200+ responses. I studied factors such as company size, access to treatment, attitudes toward mental health, and their relationship to the work environment. Generated visualizations of distributions, correlations and response patterns to identify which variables most influence whether an employee seeks mental health treatment."
    },
    "reasoning": {
      "es": "<strong>Python con Pandas</strong> para la limpieza de datos con respuestas inconsistentes y nulos. <strong>Seaborn y Matplotlib</strong> para visualizaciones: countplots, heatmaps de correlación y boxplots que comunican patrones de forma clara. <strong>Google Colab</strong> para compartir el notebook de forma interactiva sin configuración local.",
      "en": "<strong>Python with Pandas</strong> for data cleaning and transformation, which included columns with inconsistent responses and null values. <strong>Seaborn and Matplotlib</strong> for visualizations: countplots, correlation heatmaps and boxplots communicate patterns clearly without needing additional tools. <strong>Google Colab</strong> for the ease of sharing the notebook interactively and running it with no local setup."
    },
    "tags": [
      {
        "label": "Python",
        "icon": "icon-07",
        "color": "#3776AB"
      },
      {
        "label": "Pandas",
        "icon": "icon-12",
        "color": "#9b8fd4"
      },
      {
        "label": "Seaborn"
      },
      {
        "label": "Matplotlib"
      },
      {
        "label": "EDA"
      },
      {
        "label": "Google Colab",
        "icon": "icon-18",
        "color": "#F9AB00"
      },
      {
        "label": {
          "es": "Visualización de datos",
          "en": "Data visualization"
        }
      }
    ],
    "links": [
      {
        "label": "Notebook",
        "href": "https://drive.google.com/file/d/10BUvagXXJneiBtHQpIL6-_zb19zYlQ_E/view?usp=sharing"
      },
      {
        "label": "Kaggle",
        "href": "https://www.kaggle.com/datasets/osmi/mental-health-in-tech-survey"
      }
    ]
  },
  {
    "id": "sentimx",
    "categories": [
      "webdev",
      "data"
    ],
    "period": "May 2026 — Jun 2026",
    "type": {
      "es": "Proyecto personal",
      "en": "Personal project"
    },
    "title": {
      "es": "SentiMX — Análisis de Sentimientos en Español",
      "en": "SentiMX — Spanish Sentiment Analysis"
    },
    "where": {
      "es": "— Proyecto personal",
      "en": "— Personal project"
    },
    "image": {
      "src": "assets/projects/sentimx.webp",
      "alt": {
        "es": "SentiMX clasificando reseñas como positivas, negativas y neutras",
        "en": "SentiMX classifying reviews as positive, negative and neutral"
      }
    },
    "description": {
      "es": "Herramienta de NLP para analizar el sentimiento de reviews en español. Comparé TF-IDF + SVM (66.7% accuracy) contra pysentimiento con BETO fine-tuned (90.5% accuracy). Backend con FastAPI deployado en Hugging Face Spaces con Docker y frontend dashboard en React con análisis individual y masivo de CSVs.",
      "en": "NLP tool for sentiment analysis of Spanish-language reviews. Includes an ML research phase comparing TF-IDF + SVM (66.7% accuracy) against pysentimiento with fine-tuned BETO (90.5% accuracy), selecting the pre-trained model for production. The backend is a REST API built with FastAPI deployed to Hugging Face Spaces with Docker, and the frontend is an interactive React dashboard supporting individual text analysis and bulk CSV analysis with distribution charts."
    },
    "reasoning": {
      "es": "<strong>pysentimiento con BETO</strong> fue seleccionado tras comparar métricas — 90.5% vs 66.7% del mejor modelo desde cero, con diferencia especialmente notable en la clase neutro (F1: 0.74 vs 0.00). <strong>FastAPI</strong> por su Swagger automático, ideal para una API pública. <strong>Docker en Hugging Face Spaces</strong> como alternativa a Render y Railway que fallaron por límite de memoria.",
      "en": "<strong>pysentimiento with BETO</strong> was selected over Scikit-Learn after comparing metrics — BETO was trained on millions of Spanish tweets and achieved 90.5% accuracy vs 66.7% for the best from-scratch model, with an especially notable difference on the neutral class (F1: 0.74 vs 0.00). <strong>FastAPI</strong> for its automatic Swagger documentation generation, ideal for a public portfolio API. <strong>Docker on Hugging Face Spaces</strong> as an alternative to Render and Railway which failed due to memory limits — Spaces is designed for ML models and has more resources available on the free plan."
    },
    "tags": [
      {
        "label": "Python",
        "icon": "icon-07",
        "color": "#3776AB"
      },
      {
        "label": "FastAPI",
        "icon": "icon-13",
        "color": "#009688"
      },
      {
        "label": "pysentimiento"
      },
      {
        "label": "BETO"
      },
      {
        "label": "NLP"
      },
      {
        "label": "React",
        "icon": "icon-03",
        "color": "#61DAFB"
      },
      {
        "label": "Tailwind CSS",
        "icon": "icon-08",
        "color": "#06B6D4"
      },
      {
        "label": "Vite",
        "icon": "icon-17",
        "color": "#646CFF"
      },
      {
        "label": "Recharts"
      },
      {
        "label": "Docker"
      },
      {
        "label": "Hugging Face Spaces"
      },
      {
        "label": "Scikit-Learn",
        "icon": "icon-11",
        "color": "#F7931E"
      },
      {
        "label": "Vercel"
      }
    ],
    "links": [
      {
        "label": "API GitHub",
        "href": "https://github.com/SaulVaz/sentimx-api"
      },
      {
        "label": "Frontend GitHub",
        "href": "https://github.com/SaulVaz/sentimx-frontend"
      },
      {
        "label": "Demo",
        "href": "https://sentimx-frontend-ivory.vercel.app"
      }
    ]
  },
  {
    "id": "soundmatch",
    "categories": [
      "webdev",
      "data"
    ],
    "period": "Jun 2026 — Jul 2026",
    "type": {
      "es": "Proyecto personal",
      "en": "Personal project"
    },
    "title": "SoundMatch — Sistema de Recomendación de Música",
    "where": {
      "es": "— Proyecto personal",
      "en": "— Personal project"
    },
    "image": {
      "src": "assets/projects/soundmatch.webp",
      "alt": {
        "es": "Panel de SoundMatch con canciones favoritas y recomendaciones",
        "en": "SoundMatch dashboard with favorite songs and recommendations"
      }
    },
    "description": {
      "es": "App web que conecta tu cuenta de Spotify y usa Machine Learning para recomendarte canciones nuevas basadas en tu historial real. Integré Last.fm para enriquecer artistas con géneros y mood tags reales, construí un modelo de similitud de coseno con feature engineering propio, añadí explicabilidad visual y lo deployé completamente en producción con Docker + Render (backend) y Vercel (frontend).",
      "en": "Web app that connects your Spotify account and uses Machine Learning to recommend new songs based on your real listening history. I integrated the Last.fm API to enrich each artist with real genre and mood tags (Rock, J-Pop, Indie, Chill, Aggressive), built a cosine similarity model with custom feature engineering, and added visual explainability showing why each song was recommended. Includes similar song search, recent history, loading skeleton, animations and SPA navigation without reloads."
    },
    "reasoning": {
      "es": "<strong>FastAPI + spotipy</strong> para el backend por velocidad de desarrollo. <strong>Last.fm con ThreadPoolExecutor</strong> para enriquecer artistas en paralelo y reducir latencia de 35s a 10s. <strong>Cosine similarity con scikit-learn</strong> fue la elección correcta dado que los endpoints de audio_features fueron bloqueados por Spotify en febrero 2026 — construir el modelo con features disponibles fue más robusto que depender de una API que puede cambiar. <strong>React + TypeScript</strong> con Recharts para las gráficas de explicabilidad.<strong>Docker</strong> para containerizar el backend y deployarlo en <strong>Render</strong> — esto garantiza que el entorno de producción sea idéntico al de desarrollo y hace el deploy reproducible en cualquier plataforma.",
      "en": "<strong>FastAPI + spotipy</strong> for the backend for development speed and the official Spotify client. <strong>Last.fm API with ThreadPoolExecutor</strong> to enrich artists in parallel and reduce latency from 35s to 10s. The <strong>cosine similarity model with scikit-learn</strong> was the right choice over more complex models: with audio_features endpoints blocked by Spotify since February 2026, building a model from scratch with available features was more effective than depending on an API that can change. <strong>React + TypeScript</strong> for the frontend with Recharts for explainability charts — the only library with horizontal BarChart that renders well in dark mode."
    },
    "tags": [
      {
        "label": "FastAPI",
        "icon": "icon-13",
        "color": "#009688"
      },
      {
        "label": "Python",
        "icon": "icon-07",
        "color": "#3776AB"
      },
      {
        "label": "React",
        "icon": "icon-03",
        "color": "#61DAFB"
      },
      {
        "label": "TypeScript",
        "icon": "icon-02",
        "color": "#3178C6"
      },
      {
        "label": "Tailwind CSS",
        "icon": "icon-08",
        "color": "#06B6D4"
      },
      {
        "label": "Scikit-Learn",
        "icon": "icon-11",
        "color": "#F7931E"
      },
      {
        "label": "Pandas",
        "icon": "icon-12",
        "color": "#9b8fd4"
      },
      {
        "label": "spotipy"
      },
      {
        "label": "Last.fm API"
      },
      {
        "label": "Recharts"
      },
      {
        "label": "OAuth 2.0"
      },
      {
        "label": "ML"
      },
      {
        "label": "Docker"
      },
      {
        "label": "Render"
      },
      {
        "label": "Vercel"
      }
    ],
    "links": [
      {
        "label": "GitHub",
        "href": "https://github.com/SaulVaz/soundmatch"
      }
    ]
  }
];
