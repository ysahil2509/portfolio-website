const projects = [
  {
    "id": 1,
    "title": "CommUnityBMU – University Community Platform",
    "year": "2024",
    "period": "Semester 3 | 2024",
    "category": "Web",
    "tech": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "details": [
      "Developed a multi-page university platform for discovering student clubs, events and sports activities.",
      "Implemented search filters, sports registration and responsive user interfaces."
    ]
  },
  {
    "id": 2,
    "title": "Course Management System",
    "year": "2025",
    "period": "Semester 4 | 2025",
    "category": "Web",
    "tech": [
      "Software Engineering",
      "UML",
      "Agile",
      "DBMS"
    ],
    "details": [
      "Designed a course management system with dedicated student, faculty and administrator modules.",
      "Created use case, class, sequence and data flow diagrams to define system architecture and workflows."
    ]
  },
  {
    "id": 3,
    "title": "AI Sign Language Translator",
    "year": "2025",
    "period": "Semester 4 | 2025",
    "category": "AI / ML",
    "tech": [
      "Python",
      "OpenCV",
      "MediaPipe",
      "MobileNetV2",
      "LSTM",
      "React",
      "Flask/FastAPI"
    ],
    "details": [
      "Developed an AI-based application for recognizing sign language through computer vision.",
      "Integrated gesture recognition models with a web interface for real-time predictions."
    ]
  },
  {
    "id": 4,
    "title": "Unit Converter – Android Application",
    "year": "2025",
    "period": "Semester 4 | 2025",
    "category": "Mobile",
    "tech": [
      "Android Studio",
      "Android SDK",
      "Lottie"
    ],
    "details": [
      "Developed a mobile application for converting values across different measurement units.",
      "Implemented an interactive interface with animated UI components."
    ]
  },
  {
    "id": 5,
    "title": "MoodMate – AI Mood Tracking Application",
    "year": "2025",
    "period": "Semester 4 | 2025",
    "category": "AI / ML",
    "tech": [
      "Python",
      "Streamlit",
      "TextBlob",
      "Pandas",
      "NLP"
    ],
    "details": [
      "Developed a sentiment analysis application that identifies user emotions from text-based journal entries.",
      "Implemented mood tracking, historical visualizations and CSV-based data storage."
    ]
  },
  {
    "id": 6,
    "title": "Insurance Premium Predictor",
    "year": "2025",
    "period": "Summer Projects | 2025",
    "category": "Data",
    "tech": [
      "Python",
      "Scikit-learn",
      "Random Forest",
      "Pandas",
      "Streamlit"
    ],
    "details": [
      "Developed a machine learning application to predict insurance premiums using financial and personal attributes.",
      "Achieved an R² score of approximately 0.89 using Random Forest Regression.",
      "Integrated interactive visualizations and personalized risk reports."
    ]
  },
  {
    "id": 7,
    "title": "BreathGuard – IoT Air Pollution Exposure Monitor",
    "year": "2025",
    "period": "Summer Projects | 2025",
    "category": "IoT",
    "tech": [
      "ESP32",
      "IoT",
      "Environmental Sensors",
      "Embedded Systems"
    ],
    "details": [
      "Designed an IoT-based system to estimate personal exposure to air pollution using PM2.5 measurements.",
      "Incorporated heart rate and motion parameters to estimate respiratory exposure."
    ]
  },
  {
    "id": 8,
    "title": "CineVerse – Hybrid Movie Recommendation System",
    "year": "2025",
    "period": "Semester 5 | 2025",
    "category": "Data",
    "tech": [
      "Python",
      "TF-IDF",
      "Cosine Similarity",
      "SVD",
      "KNN",
      "Apriori",
      "Streamlit"
    ],
    "details": [
      "Developed a hybrid recommendation engine combining content-based and collaborative filtering techniques.",
      "Implemented association rule mining to identify relationships between movies and user preferences.",
      "Recorded a 40% improvement in Top-10 recommendation relevance in project evaluations."
    ]
  },
  {
    "id": 9,
    "title": "DermAssist – AI Skin Lesion Analysis System",
    "year": "2025",
    "period": "Semester 5 | 2025",
    "category": "AI / ML",
    "tech": [
      "Python",
      "PyTorch",
      "OpenCV",
      "U-Net",
      "ResNet18",
      "ResNet34",
      "Grad-CAM"
    ],
    "details": [
      "Developed a deep learning pipeline for skin lesion segmentation and classification.",
      "Integrated ABCD feature extraction and Grad-CAM visualizations to improve model interpretability.",
      "Combined segmentation and classification models into a unified image analysis workflow."
    ]
  },
  {
    "id": 10,
    "title": "AI-Based Scene Understanding and Safety Assessment",
    "year": "2025",
    "period": "Semester 5 | 2025",
    "category": "AI / ML",
    "tech": [
      "Python",
      "Panoptic-DeepLab",
      "OpenCV",
      "Fuzzy Logic",
      "Scikit-fuzzy"
    ],
    "details": [
      "Developed a computer vision pipeline for scene segmentation and environmental safety assessment.",
      "Implemented fuzzy inference rules to classify environments into Safe, Caution and Danger categories.",
      "Evaluated the pipeline using a dataset of 71 images."
    ]
  },
  {
    "id": 11,
    "title": "IoT-Based Smart Home Automation",
    "year": "2026",
    "period": "Semester 6 | 2026",
    "category": "IoT",
    "tech": [
      "ESP32",
      "LDR",
      "DHT22",
      "Servo Motor",
      "Embedded Systems"
    ],
    "details": [
      "Developed an automated home control system using environmental sensors and microcontrollers.",
      "Implemented light and temperature-based automation for streetlights and fan control."
    ]
  },
  {
    "id": 12,
    "title": "Industrial IoT Network Simulation",
    "year": "2026",
    "period": "Semester 6 | 2026",
    "category": "IoT",
    "tech": [
      "MATLAB",
      "IIoT",
      "Wireless Sensor Networks",
      "Clustering"
    ],
    "details": [
      "Simulated an industrial IoT network consisting of 360 sensor nodes distributed across a 100 × 100 area.",
      "Implemented cluster-based network organization to study sensor distribution and communication."
    ]
  },
  {
    "id": 13,
    "title": "AI First Aid Assistant – RAG-Based Healthcare Chatbot",
    "year": "2026",
    "period": "Semester 6 | 2026",
    "category": "Generative AI",
    "tech": [
      "Python",
      "LangChain",
      "FAISS",
      "Groq API",
      "Llama 3.1",
      "Streamlit",
      "QLoRA"
    ],
    "details": [
      "Developed a retrieval-augmented generation chatbot for answering first aid-related queries using a curated knowledge base.",
      "Integrated FAISS vector search and LLM-based response generation.",
      "Explored QLoRA fine-tuning and evaluated generated responses using ROUGE metrics."
    ]
  },
  {
    "id": 14,
    "title": "Plant Disease Detection Using Deep Learning",
    "year": "2026",
    "period": "Semester 6 | 2026",
    "category": "AI / ML",
    "tech": [
      "Python",
      "TensorFlow",
      "Keras",
      "CNN",
      "VGG16",
      "Vision Transformer",
      "Flask",
      "Gemini API"
    ],
    "details": [
      "Developed a deep learning application for identifying plant diseases from leaf images.",
      "Trained and compared CNN, VGG16 and Vision Transformer architectures.",
      "Integrated image classification, Top-3 predictions and an AI chatbot into a Flask web application."
    ]
  },
  {
    "id": 15,
    "title": "CommitGen – AI Git Commit Message Generator",
    "year": "2026",
    "period": "Summer Projects | 2026",
    "category": "Generative AI",
    "tech": [
      "Python",
      "PyTorch",
      "Hugging Face",
      "Qwen2.5-Coder",
      "QLoRA",
      "PEFT",
      "Apple MPS"
    ],
    "details": [
      "Fine-tuned Qwen2.5-Coder-1.5B to generate Git commit messages from source code changes.",
      "Utilized 8,636 training samples and 1,029 validation samples.",
      "Applied parameter-efficient fine-tuning with approximately 0.28% trainable parameters."
    ]
  },
  {
    "id": 16,
    "title": "GenAI WebScraper – AI-Powered Content Analyzer",
    "year": "2026",
    "period": "Summer Projects | 2026",
    "category": "Generative AI",
    "tech": [
      "Python",
      "Streamlit",
      "Gemini",
      "Ollama",
      "Selenium",
      "LangChain",
      "FAISS"
    ],
    "details": [
      "Developed a generative AI application for extracting and summarizing content from websites, YouTube videos and PDF documents.",
      "Integrated web scraping, transcript extraction, document parsing and RAG-based retrieval.",
      "Implemented context-aware question answering using cloud and local language models."
    ]
  },
  {
    "id": 17,
    "title": "Enhanced Object Detection Using YOLOv8 and CBAM",
    "year": "2026",
    "period": "Summer Projects | 2026",
    "category": "AI / ML",
    "tech": [
      "Python",
      "PyTorch",
      "YOLOv8",
      "CBAM",
      "OpenCV",
      "Google Colab"
    ],
    "details": [
      "Enhanced a YOLOv8n object detection architecture using a Convolutional Block Attention Module.",
      "Trained baseline and attention-enhanced models using a dataset of 4,736 images.",
      "Conducted comparative experiments to evaluate object detection performance."
    ]
  },
  {
    "id": 18,
    "title": "MultiScraper-AI – Intelligent Multi-Source Content Analyzer",
    "year": "2026",
    "period": "Semester 7 | 2026",
    "category": "Generative AI",
    "tech": [
      "Python",
      "Streamlit",
      "LangChain",
      "FAISS",
      "LLM APIs",
      "NLP"
    ],
    "details": [
      "Developed a unified platform for extracting, processing and summarizing content from multiple digital sources.",
      "Implemented vector-based document retrieval and context-aware question answering.",
      "Evaluated baseline and improved summarization pipelines using ROUGE metrics."
    ]
  },
  {
    "id": 19,
    "title": "MemeTrace – Meme Propagation and Social Media Analytics",
    "year": "2026",
    "period": "Semester 7 | 2026",
    "category": "Web",
    "tech": [
      "Python",
      "FastAPI",
      "Next.js",
      "NetworkX",
      "Scikit-learn",
      "NLP",
      "TF-IDF"
    ],
    "details": [
      "Developed a full-stack analytics platform for tracking meme propagation, semantic changes and social media engagement.",
      "Processed 17,667 records across 6,369 accounts, representing over 563,000 engagements.",
      "Implemented similarity analysis, community detection, trend lifecycle analysis and brand safety scoring.",
      "Integrated a FastAPI backend with an interactive Next.js frontend."
    ]
  },
  {
    "id": 20,
    "title": "CrystaGraph – Intelligent Materials Data Extraction and Prediction",
    "year": "2026",
    "period": "Semester 7 | 2026",
    "category": "Data",
    "tech": [
      "Python",
      "SQLite",
      "Scikit-learn",
      "Pandas",
      "XML/PDF Parsing",
      "Random Forest"
    ],
    "details": [
      "Developed a data extraction pipeline for converting scientific materials tables into structured database records.",
      "Implemented automated parsing, data cleaning, SI unit normalization and SQLite storage.",
      "Trained regression models for predicting material properties.",
      "Regression R² scores: density 0.997; tensile strength 0.92; yield strength 0.88; dielectric property 0.88."
    ]
  },
  {
    "id": 21,
    "title": "LLM-Based Presentation Generation – Comparative Research",
    "year": "2026",
    "period": "Semester 7 | 2026",
    "category": "Research",
    "tech": [
      "Generative AI",
      "LLMs",
      "Prompt Engineering",
      "Research Methodology"
    ],
    "details": [
      "Designed a comparative research framework for evaluating AI-generated presentations.",
      "Reviewed 20 research studies and developed a seven-dimensional evaluation rubric.",
      "Designed a blind rating methodology for comparing presentation quality across language models.",
      "Research framework; final experimental results were not confirmed."
    ]
  }
];
