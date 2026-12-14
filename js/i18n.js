/* ============================================================
   LOCALIZACIÓN (es / en / ru / hi)
   - Lee el idioma guardado en localStorage (o 'es' por defecto)
   - Renderiza todos los elementos con data-i18n
   - El selector de idioma en el nav guarda la elección
   ============================================================ */
(function () {
  const IDIOMAS = {
    es: { nombre: 'Español', nativo: 'Español' },
    en: { nombre: 'English', nativo: 'English' },
    ru: { nombre: 'Русский', nativo: 'Русский' },
    hi: { nombre: 'हिन्दी', nativo: 'हिन्दी' },
    eswu: { nombre: 'Espuwuñol', nativo: 'Espuwuñol' },
    uwuen: { nombre: 'UwUnglish', nativo: 'UwUnglish' }
  };

  const TRADUCCIONES = {
    es: {
      'nav.sobre-mi': 'Sobre mí',
      'nav.habilidades': 'Habilidades',
      'nav.proyectos': 'Proyectos',
      'nav.contacto': 'Contacto',
      'hero.titulo': 'Desarrollador de Software',
      'hero.subtitulo': 'Desarrollador de Software',
      'hero.enfoque': 'Enfoque en Python, JavaScript y automatización creativa',
      'hero.descripcion': 'Construyendo herramientas que resuelven problemas reales. Enfocado en pilas tecnológicas demandadas por el mercado actual.',
      'hero.badge': 'Código abierto · En constante aprendizaje',
      'cta.hero': 'Ver mis proyectos →',
      'seccion.sobre-mi': 'Sobre mí',
      'seccion.habilidades': 'Habilidades',
      'seccion.proyectos': 'Proyectos',
      'seccion.contacto': 'Contacto',
      'seccion.mejor-proyecto': 'Mejor Proyecto',
      'seccion.servicios': '¿En qué te puedo ayudar?',
      'servicio.oficina.titulo': 'Automatización de tareas de oficina',
      'servicio.oficina.desc': 'Scripts en Python que mueven datos entre Excel, PDFs y correo electrónico para que no tengas que hacerlo a mano.',
      'servicio.pymes.titulo': 'Panel de administración para PYMES',
      'servicio.pymes.desc': 'Panel web ligero para consultar ventas, gestionar clientes y exportar a CSV. Sin ERP pesado, solo lo que necesitas.',
      'servicio.datos.titulo': 'Limpieza y migración de datos',
      'servicio.datos.desc': 'Arreglo bases de datos con filas duplicadas, fechas mal formateadas o columnas vacías antes de pasarlas a un sistema nuevo.',
      'servicio.internas.titulo': 'Herramientas internas de línea de comandos',
      'servicio.internas.desc': 'Utilidades para revisar logs, renombrar archivos por lotes o verificar archivos antes de desplegar.',
      'servicio.sitios.titulo': 'Páginas web para negocios',
      'servicio.sitios.desc': 'Páginas que cargan rápido, se ven bien en el celular y tienen formulario de contacto. Sin gestores de contenido pesados.',
      'servicio.conexion.titulo': 'Conexión entre servicios',
      'servicio.conexion.desc': 'Integraciones pequeñas para que dos programas intercambien datos, como avisar por correo cuando hay una venta nueva.',
      'sobre-mi.p1': 'Soy desarrollador de software con interés en crear soluciones prácticas para problemas concretos. Mi experiencia abarca scripting en Python, desarrollo web con JavaScript/TypeScript, y herramientas de automatización para entornos creativos como Blender.',
      'sobre-mi.p2': 'Me especializo en escribir código limpio, mantener repositorios organizados en Git y entregar prototipos funcionales que puedan evolucionar hacia productos reales.',
      'sobre-mi.freelance': 'Ver mi trabajo en Freelance (incluye proyecto de Blender) →',
      'skills.lenguajes': 'Lenguajes',
      'skills.frontend': 'Frontend',
      'skills.backend': 'Backend & DevOps',
      'skills.creativas': 'Herramientas creativas',
      'skills.movil': 'Desarrollo móvil',
      'skill.python': 'Python',
      'skill.javascript': 'JavaScript',
      'skill.typescript': 'TypeScript',
      'skill.sql': 'SQL',
      'skill.cpp': 'C++',
      'skill.c': 'C',
      'skill.csharp': 'C#',
      'skill.rust': 'Rust',
      'skill.react': 'React',
      'skill.htmlcss': 'HTML5 / CSS3',
      'skill.tailwind': 'Tailwind CSS',
      'skill.githubpages': 'GitHub Pages',
      'skill.nodejs': 'Node.js',
      'skill.express': 'Express.js',
      'skill.docker': 'Docker',
      'skill.git': 'Git',
      'skill.cicd': 'CI/CD básico',
      'skill.blender': 'Blender (Python API)',
      'skill.pipelines': 'Automatización de pipelines',
      'skill.logs': 'Análisis de logs',
      'skill.brainjs': 'Brain.js',
      'skill.canvas': 'Canvas 2D',
      'skill.fetch': 'Fetch API',
      'skill.localstorage': 'LocalStorage',
      'skill.android': 'Android',
      'skill.kotlin': 'Kotlin',
      'skill.ocr': 'OCR',
      'proyecto1.titulo': 'Validador de assets para motor de juegos',
      'proyecto1.desc': 'Herramienta en Python para validar archivos de motor (.inc, .ext, .mdl) y detectar errores comunes antes de instalar mods en el juego.',
      'proyecto2.titulo': 'Analizador de game.log para Proton/Wine',
      'proyecto2.desc': 'Utilidad que lee logs de juegos ejecutados bajo Proton y traduce errores del motor a pasos de solución para modders.',
      'proyecto3.titulo': 'Panel de administración Full Stack',
      'proyecto3.desc': 'Panel web con autenticación JWT, gestión de usuarios, subida de imágenes y exportación a CSV.',
      'proyecto3.demo': 'Ver demo en vivo →',
      'mejor-proyecto.desc': 'Herramienta completa en Python diseñada para validar archivos de motor de juegos (.inc, .ext, .mdl) antes de instalarlos. Detecta errores comunes en includes SDL, rutas mal formadas, CRLF incorrecto en archivos .inc, y problemas de jerarquía de huesos en modelos 3D. Ideal para modders que quieren evitar CTD (crash to desktop) y asegurar la compatibilidad de sus assets con el motor GEM2.',
      'proyecto1.github': 'Ver código en GitHub →',
      'proyecto2.github': 'Ver código en GitHub →',
      'proyecto4.titulo': 'EscanerCSV — App Android de escaneo con OCR',
      'proyecto4.desc': 'Aplicación Android para escanear documentos con OCR (Google ML Kit y Tesseract) y exportar los resultados a CSV, HTML y XLSX. Incluye historial de escaneos y modo sin conexión.',
      'proyecto4.github': 'Ver código en GitHub →',
      'proyecto5.titulo': 'Auralis — Reproductor de música móvil',
      'proyecto5.desc': 'Reproductor de música para Android sin anuncios y sin necesidad de internet. Reproduce archivos locales, crea listas de reproducción, guarda favoritos, registra tu historial de escucha, escanea carpetas del dispositivo y busca por título, artista o etiqueta.',
      'proyecto5.github': 'Ver código en GitHub →',
      'proyecto6.titulo': 'Por agregar',
      'proyecto6.desc': 'Próximamente...',
      'tag.python': 'Python',
      'tag.cli': 'CLI',
      'tag.modding': 'Modding',
      'tag.linux': 'Linux',
      'tag.proton': 'Proton',
      'tag.android': 'Android',
      'tag.kotlin': 'Kotlin',
      'tag.ocr': 'OCR',
      'tag.react': 'React',
      'tag.nodejs': 'Node.js',
      'tag.typescript': 'TypeScript',
      'contacto.p1': '¿Tienes un proyecto en mente? Escríbeme:',
      'contacto.email': 'mauriciogorilluberas@gmail.com',
      'contacto.github': 'GitHub',
      'contacto.telegram': 'Telegram',
      'contacto.telegram-lema': 'Escríbeme por Telegram',
      'contacto.qr-instruccion': 'Escanea o hazle click al QR',
      'contacto.btn.enviar': 'Enviar mensaje',
      'contacto.btn.reintentar': 'Reintentar',
      'contacto.formulario-agotado': 'Formulario agotado, usar las otras opciones',
      'contacto.directo': '¿Quieres contactarme más directamente?',
      'footer.copyright': '© <span id="year"></span> Mauricio · Construido con código abierto',
      'chat.qr.quien_es': '¿Quién es Mauricio?',
      'chat.qr.proyectos': '¿Qué proyectos tiene?',
      'chat.qr.habilidades': '¿Qué habilidades tiene?',
      'chat.qr.contacto': '¿Cómo contacto a Mauricio?',
      'chat.qr.servicios': '¿Cómo podría él ayudarme a mí?',
      'chat.qr.mejor-proyecto': '¿Cuál es su Mejor Proyecto?',
      'chat.qr.idiomas': '¿Qué idiomas tiene el sitio?',
      'chat.qr.como_funcionas': '¿Cómo funcionas, bot?',
      'chat.qr.precios': '¿Qué precios tiene?',
      'chat.qr.derechos': '¿Quién tiene los derechos del código?',
      'chat.header': 'Chatbot simple',
      'chat.bienvenida': '¡Hola! Soy el asistente virtual de Mauricio. Pregúntame sobre sus proyectos, habilidades o cómo contactarlo.',
      'chat.input.placeholder': 'Escribe un mensaje...',
      'chat.btn.enviar': 'Enviar',
      'chat.btn.borrar': 'Borrar chat',
      'chat.aria.abrir': 'Abrir asistente IA',
      'page.title': 'Portafolio — Desarrollo de Software',
      'chat.enseñar.abrir': 'Enseñarle al bot',
      'chat.enseñar.titulo': 'Enseñarle al bot',
      'chat.enseñar.pregunta': '¿Pregunta? (ej: ¿cómo estás?)',
      'chat.enseñar.respuesta': 'Respuesta (ej: estoy bien)',
      'chat.enseñar.btn.guardar': 'Guardar',
      'chat.enseñar.btn.cerrar': 'Cerrar',
      'chat.enseñar.campos_vacios': 'Completá ambos campos.'
    },
    en: {
      'nav.sobre-mi': 'About me',
      'nav.habilidades': 'Skills',
      'nav.proyectos': 'Projects',
      'nav.contacto': 'Contact',
      'hero.titulo': 'Software Developer',
      'hero.subtitulo': 'Software Developer',
      'hero.enfoque': 'Focus on Python, JavaScript and creative automation',
      'hero.descripcion': 'Building tools that solve real problems. Focused on technology stacks in demand by the current market.',
      'hero.badge': 'Open source · Constantly learning',
      'cta.hero': 'View my projects →',
      'seccion.sobre-mi': 'About me',
      'seccion.habilidades': 'Skills',
      'seccion.proyectos': 'Projects',
      'seccion.contacto': 'Contact',
      'seccion.mejor-proyecto': 'Best Project',
      'seccion.servicios': 'How can I help you?',
      'servicio.oficina.titulo': 'Office task automation',
      'servicio.oficina.desc': 'Python scripts that move data between Excel, PDFs and email so you do not have to do it by hand.',
      'servicio.pymes.titulo': 'Lightweight admin panel for SMEs',
      'servicio.pymes.desc': 'Web panel to check sales, manage customers and export to CSV. No heavy ERP, just what you need.',
      'servicio.datos.titulo': 'Data cleaning and migration',
      'servicio.datos.desc': 'Fix databases with duplicate rows, bad dates or empty columns before moving them to a new system.',
      'servicio.internas.titulo': 'Internal command-line tools',
      'servicio.internas.desc': 'Utilities to check logs, batch-rename files or verify files before deploying.',
      'servicio.sitios.titulo': 'Business websites',
      'servicio.sitios.desc': 'Pages that load fast, look good on mobile and have a contact form. No heavy content managers.',
      'servicio.conexion.titulo': 'Connection between services',
      'servicio.conexion.desc': 'Small integrations so two programs exchange data, like sending an email when there is a new sale.',
      'sobre-mi.p1': 'I am a software developer interested in creating practical solutions for concrete problems. My experience covers Python scripting, web development with JavaScript/TypeScript, and automation tools for creative environments like Blender.',
      'sobre-mi.p2': 'I specialize in writing clean code, keeping Git repositories organized, and delivering functional prototypes that can evolve into real products.',
      'sobre-mi.freelance': 'View my work on Freelance (includes Blender project) →',
      'skills.lenguajes': 'Languages',
      'skills.frontend': 'Frontend',
      'skills.backend': 'Backend & DevOps',
      'skills.creativas': 'Creative tools',
      'skills.movil': 'Mobile development',
      'skill.python': 'Python',
      'skill.javascript': 'JavaScript',
      'skill.typescript': 'TypeScript',
      'skill.sql': 'SQL',
      'skill.cpp': 'C++',
      'skill.c': 'C',
      'skill.csharp': 'C#',
      'skill.rust': 'Rust',
      'skill.react': 'React',
      'skill.htmlcss': 'HTML5 / CSS3',
      'skill.tailwind': 'Tailwind CSS',
      'skill.githubpages': 'GitHub Pages',
      'skill.nodejs': 'Node.js',
      'skill.express': 'Express.js',
      'skill.docker': 'Docker',
      'skill.git': 'Git',
      'skill.cicd': 'Basic CI/CD',
      'skill.blender': 'Blender (Python API)',
      'skill.pipelines': 'Pipeline automation',
      'skill.logs': 'Log analysis',
      'skill.brainjs': 'Brain.js',
      'skill.canvas': 'Canvas 2D',
      'skill.fetch': 'Fetch API',
      'skill.localstorage': 'LocalStorage',
      'skill.android': 'Android',
      'skill.kotlin': 'Kotlin',
      'skill.ocr': 'OCR',
      'proyecto1.titulo': 'Game engine asset validator',
      'proyecto1.desc': 'Python tool to validate engine files (.inc, .ext, .mdl) and detect common errors before installing mods in the game.',
      'proyecto2.titulo': 'game.log analyzer for Proton/Wine',
      'proyecto2.desc': 'Utility that reads logs from games running under Proton and translates engine errors into troubleshooting steps for modders.',
      'proyecto3.titulo': 'Full Stack administration panel',
      'proyecto3.desc': 'Web panel with JWT authentication, user management, image upload and CSV export.',
      'proyecto3.demo': 'View live demo →',
      'mejor-proyecto.desc': 'Complete Python tool designed to validate game engine files (.inc, .ext, .mdl) before installing them. Detects common errors in SDL includes, malformed paths, incorrect CRLF in .inc files, and bone hierarchy issues in 3D models. Ideal for modders who want to avoid CTD (crash to desktop) and ensure compatibility of their assets with the GEM2 engine.',
      'proyecto1.github': 'View code on GitHub →',
      'proyecto2.github': 'View code on GitHub →',
      'proyecto4.titulo': 'EscanerCSV — Android OCR scanner app',
      'proyecto4.desc': 'Android app to scan documents using OCR (Google ML Kit and Tesseract) and export results to CSV, HTML and XLSX. Includes scan history and offline mode.',
      'proyecto4.github': 'View code on GitHub →',
      'proyecto5.titulo': 'Auralis — Mobile music player',
      'proyecto5.desc': 'Ad-free offline music player for Android. Play local files, create playlists, save favorites, track listening history, scan device folders, and search by title, artist, or tag.',
      'proyecto5.github': 'View code on GitHub →',
      'proyecto6.titulo': 'Coming soon',
      'proyecto6.desc': 'Coming soon...',
      'tag.python': 'Python',
      'tag.cli': 'CLI',
      'tag.modding': 'Modding',
      'tag.linux': 'Linux',
      'tag.proton': 'Proton',
      'tag.android': 'Android',
      'tag.kotlin': 'Kotlin',
      'tag.ocr': 'OCR',
      'tag.react': 'React',
      'tag.nodejs': 'Node.js',
      'tag.typescript': 'TypeScript',
      'contacto.p1': 'Do you have a project in mind? Write to me:',
      'contacto.email': 'mauriciogorilluberas@gmail.com',
      'contacto.github': 'GitHub',
      'contacto.telegram': 'Telegram',
      'contacto.telegram-lema': 'Write to me on Telegram',
      'contacto.qr-instruccion': 'Scan or tap the QR',
      'contacto.btn.enviar': 'Send message',
      'contacto.btn.reintentar': 'Retry',
      'contacto.formulario-agotado': 'Form out of submissions, use the other contact options',
      'contacto.directo': 'Prefer to contact me more directly?',
      'footer.copyright': '© <span id="year"></span> Mauricio · Built with open source code',
      'chat.qr.quien_es': 'Who is Mauricio?',
      'chat.qr.proyectos': 'What projects does he have?',
      'chat.qr.habilidades': 'What skills does he have?',
      'chat.qr.contacto': 'How do I contact Mauricio?',
      'chat.qr.servicios': 'How could he help me?',
      'chat.qr.mejor-proyecto': "What's his Best Project?",
      'chat.qr.idiomas': 'What languages does the site have?',
      'chat.qr.como_funcionas': 'How do you work, bot?',
      'chat.qr.precios': 'What are the prices?',
      'chat.qr.derechos': 'Who owns the code rights?',
      'chat.header': 'Simple chatbot',
      'chat.bienvenida': "Hello! I am Mauricio's virtual assistant. Ask me about his projects, skills or how to contact him.",
      'chat.input.placeholder': 'Write a message...',
      'chat.btn.enviar': 'Send',
      'chat.btn.borrar': 'Clear chat',
      'chat.aria.abrir': 'Open AI assistant',
      'page.title': 'Portfolio — Software Development',
      'chat.enseñar.abrir': 'Teach the bot',
      'chat.enseñar.titulo': 'Teach the bot',
      'chat.enseñar.pregunta': 'Question? (e.g. how are you?)',
      'chat.enseñar.respuesta': 'Answer (e.g. I am fine)',
      'chat.enseñar.btn.guardar': 'Save',
      'chat.enseñar.btn.cerrar': 'Close',
      'chat.enseñar.campos_vacios': 'Fill in both fields.'
    },
    ru: {
      'nav.sobre-mi': 'Обо мне',
      'nav.habilidades': 'Навыки',
      'nav.proyectos': 'Проекты',
      'nav.contacto': 'Контакты',
      'hero.titulo': 'Разработчик ПО',
      'hero.subtitulo': 'Разработчик ПО',
      'hero.enfoque': 'Фокус на Python, JavaScript и креативная автоматизация',
      'hero.descripcion': 'Создаю инструменты, которые решают реальные задачи. Сосредоточен на технологических стеках, востребованных на текущем рынке.',
      'hero.badge': 'Открытый код · Постоянное обучение',
      'cta.hero': 'Посмотреть мои проекты →',
      'seccion.sobre-mi': 'Обо мне',
      'seccion.habilidades': 'Навыки',
      'seccion.proyectos': 'Проекты',
      'seccion.contacto': 'Контакты',
      'seccion.mejor-proyecto': 'Лучший проект',
      'seccion.servicios': 'Чем я могу помочь?',
      'servicio.oficina.titulo': 'Автоматизация задач в офисе',
      'servicio.oficina.desc': 'Скрипты, которые копируют данные между Excel, PDF и почтой, чтобы вы не делали это вручную.',
      'servicio.pymes.titulo': 'Панели администрирования для МСП',
      'servicio.pymes.desc': 'Панель для просмотра продаж, управления клиентами и экспорта в CSV. Без тяжёлой системы ERP, только необходимое.',
      'servicio.datos.titulo': 'Очистка и перенос данных',
      'servicio.datos.desc': 'Исправляем базы данных с дублирующимися строками, некорректными датами или пустыми столбцами перед переносом в новую систему.',
      'servicio.internas.titulo': 'Внутренние инструменты',
      'servicio.internas.desc': 'Утилиты командной строки для проверки логов, пакетного переименования файлов или проверки файлов перед развёртыванием.',
      'servicio.sitios.titulo': 'Сайты для бизнеса',
      'servicio.sitios.desc': 'Страницы, которые быстро загружаются, хорошо выглядят на мобильных и имеют форму обратной связи. Без тяжёлых систем управления контентом.',
      'servicio.conexion.titulo': 'Связь между сервисами',
      'servicio.conexion.desc': 'Маленькие интеграции, чтобы две программы обменивались данными, например отправлять письмо при новой продаже.',
      'sobre-mi.p1': 'Я разработчик ПО, интересующийся созданием практических решений для конкретных задач. Мой опыт включает скрипты на Python, веб-разработку на JavaScript/TypeScript и инструменты автоматизации для креативных сред, таких как Blender.',
      'sobre-mi.p2': 'Специализируюсь на написании чистого кода, организации репозиториев Git и создании рабочих прототипов, которые могут эволюционировать в реальные продукты.',
      'sobre-mi.freelance': 'Посмотрите мою работу на Freelance (включает проект Blender) →',
      'skills.lenguajes': 'Языки',
      'skills.frontend': 'Фронтенд',
      'skills.backend': 'Бэкенд & DevOps',
      'skills.creativas': 'Креативные инструменты',
      'skills.movil': 'Мобильная разработка',
      'skill.python': 'Python',
      'skill.javascript': 'JavaScript',
      'skill.typescript': 'TypeScript',
      'skill.sql': 'SQL',
      'skill.cpp': 'C++',
      'skill.c': 'C',
      'skill.csharp': 'C#',
      'skill.rust': 'Rust',
      'skill.react': 'React',
      'skill.htmlcss': 'HTML5 / CSS3',
      'skill.tailwind': 'Tailwind CSS',
      'skill.githubpages': 'GitHub Pages',
      'skill.nodejs': 'Node.js',
      'skill.express': 'Express.js',
      'skill.docker': 'Docker',
      'skill.git': 'Git',
      'skill.cicd': 'Базовый CI/CD',
      'skill.blender': 'Blender (Python API)',
      'skill.pipelines': 'Автоматизация конвейеров',
      'skill.logs': 'Анализ логов',
      'skill.brainjs': 'Brain.js',
      'skill.canvas': 'Canvas 2D',
      'skill.fetch': 'Fetch API',
      'skill.localstorage': 'LocalStorage',
      'skill.android': 'Android',
      'skill.kotlin': 'Kotlin',
      'skill.ocr': 'OCR',
      'proyecto1.titulo': 'Валидатор ассетов игрового движка',
      'proyecto1.desc': 'Инструмент на Python для валидации файлов движка (.inc, .ext, .mdl) и обнаружения общих ошибок перед установкой модов в игру.',
      'proyecto2.titulo': 'Анализатор game.log для Proton/Wine',
      'proyecto2.desc': 'Утилита, которая читает логи игр, запущенных под Proton, и переводит ошибки движка в шаги по устранению неполадок для моддеров.',
      'proyecto3.titulo': 'Полноценная панель администрирования',
      'proyecto3.desc': 'Веб-панель с аутентификацией JWT, управлением пользователями, загрузкой изображений и экспортом в CSV.',
      'proyecto3.demo': 'Посмотреть живую демо-версию →',
      'mejor-proyecto.desc': 'Полный инструмент на Python для проверки файлов игрового движка (.inc, .ext, .mdl) перед их установкой. Выявляет частые ошибки в include SDL, неправильные пути, некорректный CRLF в файлах .inc и проблемы с иерархией костей в 3D-моделях. Идеально для моддеров, которые хотят избежать CTD (вылет на рабочий стол) и обеспечить совместимость своих ассетов с движком GEM2.',
      'proyecto1.github': 'Посмотреть код на GitHub →',
      'proyecto2.github': 'Посмотреть код на GitHub →',
      'proyecto4.titulo': 'EscanerCSV — приложение для Android со сканированием OCR',
      'proyecto4.desc': 'Приложение для Android для сканирования документов с помощью OCR (Google ML Kit и Tesseract) и экспорта результатов в CSV, HTML и XLSX. Включает историю сканирований и офлайн-режим.',
      'proyecto4.github': 'Посмотреть код на GitHub →',
      'proyecto5.titulo': 'Auralis — Мобильный проигрыватель музыки',
      'proyecto5.desc': 'Музыкальный проигрыватель для Android без рекламы и без интернета. Воспроизводит локальные файлы, создаёт плейлисты, добавляет в избранное, ведёт историю прослушиваний, сканирует папки устройства и ищет по названию, исполнителю или тегу.',
      'proyecto5.github': 'Посмотреть код на GitHub →',
      'proyecto6.titulo': 'Скоро',
      'proyecto6.desc': 'Скоро...',
      'tag.python': 'Python',
      'tag.cli': 'CLI',
      'tag.modding': 'Моддинг',
      'tag.linux': 'Linux',
      'tag.proton': 'Proton',
      'tag.android': 'Android',
      'tag.kotlin': 'Kotlin',
      'tag.ocr': 'OCR',
      'tag.react': 'React',
      'tag.nodejs': 'Node.js',
      'tag.typescript': 'TypeScript',
      'contacto.p1': 'Есть проект? Напишите мне:',
      'contacto.email': 'mauriciogorilluberas@gmail.com',
      'contacto.github': 'GitHub',
      'contacto.telegram': 'Телеграм',
      'contacto.telegram-lema': 'Напишите мне в Телеграм',
      'contacto.btn.enviar': 'Отправить сообщение',
      'contacto.formulario-agotado': 'Форма исчерпана, используйте другие способы связи',
      'contacto.directo': 'Хотите связаться со мной напряму?',
      'contacto.qr-instruccion': 'Отсканируйте QR-код или нажмите на него',
      'contacto.btn.reintentar': 'Попробовать снова',
      'footer.copyright': '© <span id="year"></span> Mauricio · Сделано с открытым исходным кодом',
      'chat.qr.quien_es': 'Кто такой Маурисио?',
      'chat.qr.proyectos': 'Какие у него проекты?',
      'chat.qr.habilidades': 'Какие у него навыки?',
      'chat.qr.contacto': 'Как связаться с Маурисио?',
      'chat.qr.servicios': 'Как он может мне помочь?',
      'chat.qr.mejor-proyecto': 'Какой у него лучший проект?',
      'chat.qr.contratar': 'Доступен ли он для найма?',
      'chat.qr.idiomas': 'На каких языках сайт?',
      'chat.qr.como_funcionas': 'Как ты работаешь, бот?',
      'chat.qr.precios': 'Какие цены?',
      'chat.qr.derechos': 'Кому принадлежат права на код?',
      'chat.header': 'Простой чат-бот',
      'chat.bienvenida': 'Привет! Я виртуальный ассистент Маурисио. Спросите о его проектах, навыках или как с ним связаться.',
      'chat.input.placeholder': 'Напишите сообщение...',
      'chat.btn.enviar': 'Отправить',
      'chat.btn.borrar': 'Очистить чат',
      'chat.aria.abrir': 'Открыть помощника ИИ',
      'page.title': 'Портфолио — Разработка ПО',
      'chat.enseñar.abrir': 'Научить бота',
      'chat.enseñar.titulo': 'Научить бота',
      'chat.enseñar.pregunta': 'Вопрос? (например, как дела?)',
      'chat.enseñar.respuesta': 'Ответ (например, я в порядке)',
      'chat.enseñar.btn.guardar': 'Сохранить',
      'chat.enseñar.btn.cerrar': 'Закрыть',
      'chat.enseñar.campos_vacios': 'Заполните оба поля.'
    },
    hi: {
      'nav.sobre-mi': 'मेरे बारे में',
      'nav.habilidades': 'कौशल',
      'nav.proyectos': 'परियोजनाएं',
      'nav.contacto': 'संपर्क',
      'hero.titulo': 'सॉफ्टवेयर डेवलपर',
      'hero.subtitulo': 'सॉफ्टवेयर डेवलपर',
      'hero.enfoque': 'फोकस पायथन, जावास्क्रिप्ट और रचनात्मक ऑटोमेशन पर',
      'hero.descripcion': 'वास्तविक समस्याओं को हल करने वाले टूल बना रहे हैं। वर्तमान बाजार की मांग के अनुसार प्रौद्योगिकी स्टैक पर ध्यान केंद्रित किया गया है।',
      'hero.badge': 'ओपन सोर्स · लगातार सीख रहे हैं',
      'cta.hero': 'अपने प्रोजेक्ट देखें →',
      'seccion.sobre-mi': 'मेरे बारे में',
      'seccion.habilidades': 'कौशल',
      'seccion.proyectos': 'परियोजनाएं',
      'seccion.contacto': 'संपर्क',
      'seccion.mejor-proyecto': 'सर्वश्रेष्ठ परियोजना',
      'seccion.servicios': 'मैं आपकी कैसे मदद कर सकता हूँ?',
      'servicio.oficina.titulo': 'कार्यालय कार्यों का ऑटोमेशन',
      'servicio.oficina.desc': 'स्क्रिप्ट्स जो डेटा को एक्सेल, पीडीएफ और ईमेल के बीच कॉपी करते हैं ताकि आपको इसे हाथ से न करना पड़े।',
      'servicio.pymes.titulo': 'एसएमई के लिए प्रशासन पैनल',
      'servicio.pymes.desc': 'बिक्री देखने, ग्राहक प्रबंधित करने और सीएसवी निर्यात करने के लिए पैनल। भारी ईआरपी सिस्टम के बिना, केवल वह जो आपको चाहिए।',
      'servicio.datos.titulo': 'डेटा सफाई और प्रवासन',
      'servicio.datos.desc': 'नई प्रणाली में ले जाने से पहले डुप्लिकेट पंक्तियां, गलत तिथियां या खाली कॉलम वाले डेटाबेस को ठीक करना।',
      'servicio.internas.titulo': 'आंतरिक उपकरण',
      'servicio.internas.desc': 'लॉग जांचने, बैच में फाइलों का नाम बदलने या तैनात करने से पहले फाइलें सत्यापित करने के लिए कमांड-लाइन उपयोगिताएं।',
      'servicio.sitios.titulo': 'व्यवसाय के लिए वेबसाइट',
      'servicio.sitios.desc': 'तेज़ लोड होने वाले पेज, मोबाइल पर अच्छे दिखने वाले और संपर्क फॉर्म वाले। भारी कंटेंट मैनेजर के बिना।',
      'servicio.conexion.titulo': 'सेवाओं के बीच कनेक्शन',
      'servicio.conexion.desc': 'छोटे एकीकरण ताकि दो प्रोग्राम डेटा का आदान-प्रदान कर सकें, जैसे नई बिक्री पर ईमेल भेजना।',
      'sobre-mi.p1': 'मैं एक सॉफ्टवेयर डेवलपर हूं जो ठोस समस्याओं के लिए व्यावहारिक समाधान बनाने में रुचि रखता हूं। मेरा अनुभव पायथन स्क्रिप्टिंग, जावास्क्रिप्ट/टाइपस्क्रिप्ट के साथ वेब विकास, और ब्लेंडर जैसे रचनात्मक वातावरण के लिए स्वचालन उपकरणों को कवर करता है।',
      'sobre-mi.p2': 'मैं स्वच्छ कोड लिखने, गिट रिपॉजिटरी को व्यवस्थित रखने और कार्यात्मक प्रोटोटाइप देने में विशेषज्ञता रखता हूं जो वास्तविक उत्पादों में विकसित हो सकते हैं।',
      'sobre-mi.freelance': 'फ्रीलांसर पर मेरा काम देखें (ब्लेंडर प्रोजेक्ट शामिल है) →',
      'skills.lenguajes': 'भाषाएं',
      'skills.frontend': 'फ्रंटएंड',
      'skills.backend': 'बैकएंड और डेवऑप्स',
      'skills.creativas': 'रचनात्मक उपकरण',
      'skills.movil': 'मोबाइल विकास',
      'skill.python': 'Python',
      'skill.javascript': 'JavaScript',
      'skill.typescript': 'TypeScript',
      'skill.sql': 'SQL',
      'skill.cpp': 'C++',
      'skill.c': 'C',
      'skill.csharp': 'C#',
      'skill.rust': 'Rust',
      'skill.react': 'React',
      'skill.htmlcss': 'HTML5 / CSS3',
      'skill.tailwind': 'Tailwind CSS',
      'skill.githubpages': 'GitHub Pages',
      'skill.nodejs': 'Node.js',
      'skill.express': 'Express.js',
      'skill.docker': 'Docker',
      'skill.git': 'Git',
      'skill.cicd': 'CI/CD',
      'skill.blender': 'Blender (Python API)',
      'skill.pipelines': 'Pipeline automation',
      'skill.logs': 'Log analysis',
      'skill.brainjs': 'Brain.js',
      'skill.canvas': 'Canvas 2D',
      'skill.fetch': 'Fetch API',
      'skill.localstorage': 'LocalStorage',
      'skill.android': 'एंड्रॉइड',
      'skill.kotlin': 'कोटलín',
      'skill.ocr': 'OCR',
      'proyecto1.titulo': 'गेम इंजन एसेट वैलिडेटर',
      'proyecto1.desc': 'पायथन टूल जो इंजन फाइलों (.inc, .ext, .mdl) को वैलिडेट करता है और गेम में मोड इंस्टॉल करने से पहले सामान्य त्रुटियों का पता लगाता है।',
      'proyecto2.titulo': 'प्रोटॉन/वाइन के लिए गेम.लॉग विश्लेषक',
      'proyecto2.desc': 'एक उपयोगिता जो प्रोटॉन के तहत चलने वाले गेम के लॉग को पढ़ती है और मॉडर्स के लिए समस्या निवारण चरणों में इंजन त्रुटियों का अनुवाद करती है।',
      'proyecto3.titulo': 'फुल स्टैक प्रशासन पैनल',
      'proyecto3.desc': 'वेब पैनल जेडब्ल्यूटी प्रमाणीकरण, उपयोगकर्ता प्रबंधन, छवि अपलोड और सीएसवी निर्यात के साथ।',
      'proyecto3.demo': 'लाइव डेमो देखें →',
      'mejor-proyecto.desc': 'गेम इंजन फाइलों (.inc, .ext, .mdl) को इंस्टॉल करने से पहले मान्य करने के लिए पायथन में डिज़ाइन किया गया एक पूरा टूल। यह SDL में शामिल करने में सामान्य त्रुटियों, गलत रास्तों, .inc फाइलों में गलत CRLF और 3D मॉडल में हड्डी पदानुक्रम मुद्दों का पता लगाता है। सीटीडी (क्रैश टू डेस्कटॉप) से बचने के लिए और जीईएम2 इंजन के साथ अपनी संपत्तियों की अनुकूलता सुनिश्चित करने के लिए मोडर्स के लिए आदर्श।',
      'proyecto1.github': 'गिटहब पर कोड देखें →',
      'proyecto2.github': 'गिटहब पर कोड देखें →',
      'proyecto4.titulo': 'EscanerCSV — एंड्रॉइड OCR स्कैनर ऐप',
      'proyecto4.desc': 'एंड्रॉइड ऐप जो दस्तावेज़ों को OCR (Google ML Kit और Tesseract) से स्कैन करता है और परिणामों को CSV, HTML और XLSX में एक्सपोर्ट करता है। इसमें स्कैन इतिहास और ऑफलाइन मोड शामिल है।',
      'proyecto4.github': 'गिटहब पर कोड देखें →',
      'proyecto5.titulo': 'Auralis — मोबाइल म्यूज़िक प्लेयर',
      'proyecto5.desc': 'विज्ञापन-मुक्त और ऑफ़लाइन संगीत प्लेयर एंड्रॉइड के लिए। स्थानीय फ़ाइलें चलाएं, प्लेलिस्ट बनाएं, पसंदीदा सहेजें, सुनने का इतिहास ट्रैक करें, डिवाइस फ़ोल्डर स्कैन करें और शीर्षक, कलाकार या टैग से खोजें।',
      'proyecto5.github': 'गिटहब पर कोड देखें →',
      'proyecto6.titulo': 'जल्द आ रहा है',
      'proyecto6.desc': 'जल्द आ रहा है...',
      'tag.python': 'पायथन',
      'tag.cli': 'सीएलआई',
      'tag.modding': 'मॉडिंग',
      'tag.linux': 'लिनक्स',
      'tag.proton': 'प्रोटॉन',
      'tag.android': 'एंड्रॉइड',
      'tag.kotlin': 'कोटलिन',
      'tag.ocr': 'OCR',
      'tag.react': 'रिएクト',
      'tag.nodejs': 'नोड.जेएस',
      'tag.typescript': 'टाइपस्क्रिप्ट',
      'contacto.p1': 'क्या आपके मन में कोई परियोजना है? मुझे लिखें:',
      'contacto.email': 'mauriciogorilluberas@gmail.com',
      'contacto.github': 'गिटहब',
      'contacto.telegram': 'टेलीग्राम',
      'contacto.telegram-lema': 'मुझसे टेलीग्राम पर बात करें',
      'contacto.btn.enviar': 'भेजें संदेश',
      'contacto.formulario-agotado': 'फॉर्म समाप्त हो गया है, संपर्क के अन्य विकल्पों का उपयोग करें',
      'contacto.directo': 'क्या आप मुझसे सीधे संपर्क करना चाहेंगे?',
      'contacto.qr-instruccion': 'QR कोड स्कैन करें या उस पर क्लिक करें',
      'contacto.btn.reintentar': 'फिर से प्रयास करें',
      'footer.copyright': '© <span id="year"></span> Mauricio · ओपन सोर्स कोड के साथ बनाया गया',
      'chat.qr.quien_es': 'मॉरिसियो कौन हैं?',
      'chat.qr.proyectos': 'उनके पास क्या प्रोजेक्ट्स हैं?',
      'chat.qr.habilidades': 'उनके पास क्या कौशल हैं?',
      'chat.qr.contacto': 'मैं मॉरिसियो से कैसे संपर्क करूँ?',
      'chat.qr.servicios': 'वह मेरी कैसे मदद कर सकता है?',
      'chat.qr.mejor-proyecto': 'उनका सर्वश्रेष्ठ प्रोजेक्ट क्या है?',
      'chat.qr.contratar': 'क्या वे काम के लिए उपलब्ध हैं?',
      'chat.qr.idiomas': 'साइट पर कौन सी भाषा है?',
      'chat.qr.como_funcionas': 'बॉट कैसे काम करता है?',
      'chat.qr.precios': 'कीमतें क्या हैं?',
      'chat.qr.derechos': 'कोड के अधिकार किसके पास हैं?',
      'chat.header': 'सरल चैटबॉट',
      'chat.bienvenida': 'नमस्ते! मैं मॉरिसियो का वर्चुअल असिस्टेंट हूँ। उसके प्रोजेक्ट्स, स्किल्स या संपर्क के बारे में पूछें।',
      'chat.input.placeholder': 'संदेश लिखें...',
      'chat.btn.enviar': 'भेजें',
      'chat.btn.borrar': 'चैट साफ़ करें',
      'chat.aria.abrir': 'एआई सहायक खोलें',
      'page.title': 'पोर्टफोलियो — सॉफ्टवेयर विकास',
      'chat.enseñar.abrir': 'बॉट को सिखाएं',
      'chat.enseñar.titulo': 'बॉट को सिखाएं',
      'chat.enseñar.pregunta': 'प्रश्न? (उदाहरण: आप कैसे हैं?)',
      'chat.enseñar.respuesta': 'उत्तर (उदाहरण: मैं ठीक हूँ)',
      'chat.enseñar.btn.guardar': 'सहेजें',
      'chat.enseñar.btn.cerrar': 'बंद करें',
      'chat.enseñar.campos_vacios': 'दोनों फ़ील्ड भरें।'
    }
  };

  // ── Función uwu: inserta "wu" después de cada "u" o "U", y "OwO" antes de cada punto ──
  function uwuify(texto) {
    return texto
      .replace(/u/g, 'uwu')
      .replace(/U/g, 'Uwu')
      .replace(/\./g, ' OwO.');
  }

  // Aplica uwu solo a nodos de texto (evita romper etiquetas HTML como <a>)
  function applyUwuToElement(el) {
    for (let i = 0; i < el.childNodes.length; i++) {
      const node = el.childNodes[i];
      if (node.nodeType === Node.TEXT_NODE) {
        node.textContent = uwuify(node.textContent);
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        applyUwuToElement(node);
      }
    }
  }

  const selector = document.getElementById('idioma-selector');
  let idiomaActual = localStorage.getItem('idioma') || 'es';

  // Si el idioma guardado es eswu/uwuen pero el tema actual NO es femboy, revertir a base
  if ((idiomaActual === 'eswu' || idiomaActual === 'uwuen') &&
      !document.body.classList.contains('tema-femboy')) {
    idiomaActual = idiomaActual === 'eswu' ? 'es' : 'en';
    localStorage.setItem('idioma', idiomaActual);
  }

  function render(idioma) {
    let baseIdioma = idioma;
    let esUwu = false;

    if (idioma === 'eswu') {
      baseIdioma = 'es';
      esUwu = true;
    } else if (idioma === 'uwuen') {
      baseIdioma = 'en';
      esUwu = true;
    }

    const t = TRADUCCIONES[baseIdioma];
    if (!t) return;

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const clave = el.getAttribute('data-i18n');
      const texto = t[clave];
      if (texto !== undefined) {
        const attr = el.getAttribute('data-i18n-attr');
        const textoFinal = esUwu ? uwuify(texto) : texto;
        if (attr) {
          el.setAttribute(attr, textoFinal);
        } else {
          el.innerHTML = texto;
          if (esUwu) {
            applyUwuToElement(el);
          }
        }
      }
    });

    // Actualizar data-q de los quick replies del chat con el texto traducido
    document.querySelectorAll('.qr[data-q-key]').forEach(function (btn) {
      const key = btn.getAttribute('data-q-key');
      const texto = t[key];
      if (texto !== undefined) {
        btn.setAttribute('data-q', esUwu ? uwuify(texto) : texto);
      }
    });

    // Actualizar data-text del h2 de Mejor Proyecto para que el glitch muestre el idioma actual
    const mejorProyectoH2 = document.querySelector('#mejor-proyecto h2[data-i18n]');
    if (mejorProyectoH2) {
      const clave = mejorProyectoH2.getAttribute('data-i18n');
      const texto = t[clave];
      if (texto !== undefined) {
        mejorProyectoH2.setAttribute('data-text', esUwu ? uwuify(texto) : texto);
      }
    }

    // Actualizar lang del <html> y title de la página
    const htmlEl = document.documentElement;
    if (htmlEl) htmlEl.lang = baseIdioma;

    const titleEl = document.querySelector('title');
    if (titleEl && t['page.title']) {
      titleEl.textContent = esUwu ? uwuify(t['page.title']) : t['page.title'];
    }

    if (selector) selector.value = idioma;
    localStorage.setItem('idioma', idioma);
    idiomaActual = idioma;
  }

  if (selector) {
    selector.value = idiomaActual;
    selector.addEventListener('change', function (e) {
      render(e.target.value);
    });
  }

  render(idiomaActual);
  window.cambiarIdiomaPortfolio = render;

  // Volver a poner el año tras cada render (el innerHTML recrea el span)
  const yearSpan = document.getElementById('year');
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();
})();
