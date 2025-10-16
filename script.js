// script.js
document.addEventListener('DOMContentLoaded', function() {
    // ===== VARIABLES GLOBALES =====
    let currentQuestion = 0;
    let score = 0;
    let userAnswers = [];
    
    // ===== DATOS DE LA APLICACIÓN =====
    const valores = [
        {
            id: 1,
            nombre: "Respeto",
            categoria: "social",
            color: "#4361ee",
            descripcion: "El respeto es la consideración y valoración hacia los demás, sus derechos, opiniones y propiedades. Es fundamental para la convivencia armónica, promoviendo el diálogo y la tolerancia en la sociedad.",
            ejemplos: ["Escuchar atentamente cuando otros hablan", "Tratar a todos con educación", "Respetar las diferencias culturales y personales"],
            importancia: "Fundamental para la convivencia armónica en sociedad, reduce conflictos y fomenta la inclusión."
        },
        {
            id: 2,
            nombre: "Responsabilidad",
            categoria: "personal",
            color: "#7209b7",
            descripcion: "Cumplir con nuestros deberes y obligaciones de manera consciente y comprometida. Implica asumir las consecuencias de nuestras acciones y contribuir positivamente al entorno.",
            ejemplos: ["Hacer las tareas a tiempo", "Cumplir promesas", "Asumir consecuencias de nuestros actos", "Cuidar el medio ambiente"],
            importancia: "Desarrolla la confianza y la autonomía personal, esencial para el éxito en la vida adulta."
        },
        {
            id: 3,
            nombre: "Honestidad",
            categoria: "moral",
            color: "#f72585",
            descripcion: "Actuar con sinceridad, transparencia y veracidad en todas nuestras acciones. Es la base de relaciones auténticas y de una sociedad ética.",
            ejemplos: ["Decir la verdad siempre", "No tomar lo que no es nuestro", "Ser transparente en nuestras intenciones", "Admitir errores"],
            importancia: "Base de la confianza en las relaciones humanas, previene el engaño y promueve la integridad."
        },
        {
            id: 4,
            nombre: "Solidaridad",
            categoria: "social",
            color: "#4cc9f0",
            descripcion: "Apoyar y ayudar a quienes lo necesitan, mostrando empatía y compromiso. Fortalece los lazos comunitarios y contribuye al bienestar colectivo.",
            ejemplos: ["Ayudar a un compañero con dificultades", "Participar en actividades comunitarias", "Apoyar causas justas", "Compartir recursos con los necesitados"],
            importancia: "Fortalecimiento del tejido social y sentido de comunidad, esencial en tiempos de crisis."
        },
        {
            id: 5,
            nombre: "Perseverancia",
            categoria: "personal",
            color: "#f8961e",
            descripcion: "Mantener el esfuerzo y la constancia para alcanzar nuestros objetivos, superando obstáculos y aprendiendo de los fracasos.",
            ejemplos: ["Seguir intentando ante las dificultades", "No rendirse fácilmente", "Mantener la disciplina", "Entrenar regularmente para mejorar en un deporte"],
            importancia: "Clave para el éxito personal y profesional, fomenta la resiliencia."
        },
        {
            id: 6,
            nombre: "Tolerancia",
            categoria: "social",
            color: "#2a9d8f",
            descripcion: "Aceptar y respetar las diferencias de opinión, cultura, religión y formas de vida. Promueve la diversidad y la paz social.",
            ejemplos: ["Escuchar opiniones diferentes", "Respetar diversas culturas", "Aceptar que no todos piensan igual", "Evitar prejuicios"],
            importancia: "Esencial para la convivencia en sociedades diversas, reduce discriminación."
        },
        {
            id: 7,
            nombre: "Empatía",
            categoria: "social",
            color: "#e9c46a",
            descripcion: "Capacidad de ponerse en el lugar del otro y comprender sus sentimientos. Mejora las relaciones y fomenta el apoyo mutuo.",
            ejemplos: ["Escuchar activamente", "Mostrar comprensión", "Ofrecer apoyo emocional", "Ayudar a alguien en distress"],
            importancia: "Mejora las relaciones interpersonales y reduce conflictos, clave para la inteligencia emocional."
        },
        {
            id: 8,
            nombre: "Gratitud",
            categoria: "personal",
            color: "#e76f51",
            descripcion: "Reconocer y agradecer las cosas buenas que recibimos de los demás. Fomenta el positivismo y fortalece los lazos afectivos.",
            ejemplos: ["Dar las gracias", "Reconocer el esfuerzo ajeno", "Valorar lo que tenemos", "Escribir notas de agradecimiento"],
            importancia: "Fomenta relaciones positivas y bienestar emocional, aumenta la felicidad."
        },
        {
            id: 9,
            nombre: "Humildad",
            categoria: "moral",
            color: "#2a9d8f",
            descripcion: "Reconocer nuestras limitaciones y virtudes sin soberbia ni falsa modestia. Permite el aprendizaje continuo y relaciones auténticas.",
            ejemplos: ["Aceptar errores", "Reconocer el mérito ajeno", "Aprender de los demás", "No presumir logros"],
            importancia: "Permite el crecimiento personal y las relaciones auténticas, evita arrogancia."
        },
        {
            id: 10,
            nombre: "Paciencia",
            categoria: "personal",
            color: "#8ac926",
            descripcion: "Capacidad de esperar con calma y tolerar las dificultades sin quejas. Ayuda en la toma de decisiones y reduce el estrés.",
            ejemplos: ["Esperar turno pacíficamente", "Mantener la calma en situaciones difíciles", "No desesperarse", "Trabajar en proyectos largos"],
            importancia: "Reduce el estrés y mejora la toma de decisiones, esencial en la vida diaria."
        },
        {
            id: 11,
            nombre: "Justicia",
            categoria: "moral",
            color: "#118ab2",
            descripcion: "Actuar con equidad y dar a cada quien lo que le corresponde. Promueve sociedades igualitarias y éticas.",
            ejemplos: ["Tratar a todos por igual", "Defender derechos", "Ser imparcial en decisiones", "Luchar contra injusticias"],
            importancia: "Base para una sociedad equitativa y ordenada, fomenta la paz social."
        },
        {
            id: 12,
            nombre: "Cooperación",
            categoria: "social",
            color: "#9b5de5",
            descripcion: "Trabajar en equipo para lograr objetivos comunes. Multiplica los resultados y fortalece las relaciones.",
            ejemplos: ["Colaborar en proyectos grupales", "Compartir recursos", "Apoyar el trabajo en equipo", "Participar en voluntariados"],
            importancia: "Multiplica los resultados y fortalece las relaciones, clave en entornos laborales y sociales."
        }
    ];

    const quizQuestions = [
        {
            pregunta: "¿Qué valor demuestras cuando escuchas atentamente a un compañero que tiene una opinión diferente a la tuya?",
            opciones: [
                "Respeto",
                "Responsabilidad",
                "Honestidad",
                "Perseverancia"
            ],
            respuestaCorrecta: 0,
            explicacion: "El respeto implica valorar y considerar las opiniones de los demás, incluso cuando son diferentes a las nuestras."
        },
        {
            pregunta: "Si encuentras una cartera con dinero en la calle y decides buscar al dueño para devolvérsela, ¿qué valor estás practicando?",
            opciones: [
                "Solidaridad",
                "Honestidad",
                "Tolerancia",
                "Cooperación"
            ],
            respuestaCorrecta: 1,
            explicacion: "La honestidad consiste en actuar con integridad y devolver lo que no nos pertenece."
        },
        {
            pregunta: "Cuando continúas intentando resolver un problema difícil aunque te hayas equivocado varias veces, ¿qué valor demuestras?",
            opciones: [
                "Paciencia",
                "Perseverancia",
                "Gratitud",
                "Empatía"
            ],
            respuestaCorrecta: 1,
            explicacion: "La perseverancia es mantener el esfuerzo constante a pesar de las dificultades o fracasos."
        },
        {
            pregunta: "¿Qué valor practicas cuando ayudas a un compañero que está teniendo dificultades con una tarea escolar?",
            opciones: [
                "Responsabilidad",
                "Solidaridad",
                "Justicia",
                "Humildad"
            ],
            respuestaCorrecta: 1,
            explicacion: "La solidaridad implica apoyar y ayudar a quienes lo necesitan, mostrando empatía y compromiso."
        },
        {
            pregunta: "Si reconoces que te has equivocado y pides disculpas sinceramente, ¿qué valor estás demostrando?",
            opciones: [
                "Honestidad",
                "Humildad",
                "Respeto",
                "Tolerancia"
            ],
            respuestaCorrecta: 1,
            explicacion: "La humildad nos permite reconocer nuestros errores y aprender de ellos."
        },
        {
            pregunta: "¿Qué son los valores?",
            opciones: [
                "Reglas de conducta y actitudes",
                "Ideas abstractas sin impacto",
                "Actividades recreativas",
                "Objetos materiales"
            ],
            respuestaCorrecta: 0,
            explicacion: "Los valores son reglas de conducta y actitudes que guían nuestro comportamiento."
        },
        {
            pregunta: "El profesor llega temprano a la escuela todos los días. ¿Qué valor demuestra?",
            opciones: [
                "Perseverancia",
                "Responsabilidad",
                "Gratitud",
                "Tolerancia"
            ],
            respuestaCorrecta: 1,
            explicacion: "Llegar temprano demuestra responsabilidad y compromiso."
        },
        {
            pregunta: "¿Qué es la educación en valores?",
            opciones: [
                "Proceso que inculca pautas morales",
                "Enseñanza de matemáticas",
                "Actividades deportivas",
                "Lectura de libros"
            ],
            respuestaCorrecta: 0,
            explicacion: "La educación en valores inculca pautas morales para crear una sociedad mejor."
        },
        {
            pregunta: "¿Por qué se deben aprender valores en el hogar?",
            opciones: [
                "Para formar carácter desde temprana edad",
                "Para ganar premios",
                "Para jugar más",
                "Para ver televisión"
            ],
            respuestaCorrecta: 0,
            explicacion: "Los valores se forman en el hogar para guiar el comportamiento futuro."
        },
        {
            pregunta: "¿Cuáles son valores morales que guían el comportamiento humano?",
            opciones: [
                "Honestidad, respeto, justicia",
                "Comer, dormir, jugar",
                "Correr, saltar, nadar",
                "Leer, escribir, calcular"
            ],
            respuestaCorrecta: 0,
            explicacion: "Valores morales como honestidad y respeto guían nuestras acciones."
        }
    ];

    const riddles = [
        {
            question: "Soy el que te hace escuchar sin interrumpir, valorar al otro y no herir. ¿Qué soy?",
            answer: "respeto"
        },
        {
            question: "Cumplo lo que digo, aunque cueste trabajo, soy fiel a mis deberes, sin buscar atajo. ¿Qué soy?",
            answer: "responsabilidad"
        },
        {
            question: "Digo siempre la verdad, no engaño ni miento, soy clara como el agua, en todo momento. ¿Qué soy?",
            answer: "honestidad"
        },
        {
            question: "Ayudo al que lo necesita, comparto lo que tengo, en las buenas y malas, siempre estoy presente. ¿Qué soy?",
            answer: "solidaridad"
        },
        {
            question: "No me rindo fácilmente, sigo intentando una y otra vez, hasta lograr mi meta, eso es lo que ves. ¿Qué soy?",
            answer: "perseverancia"
        },
        {
            question: "Acepto las diferencias, respeto las opiniones, promuevo la paz en todas las naciones. ¿Qué soy?",
            answer: "tolerancia"
        },
        {
            question: "Me pongo en tu lugar, comprendo tu sentir, ofrezco apoyo sin pedir. ¿Qué soy?",
            answer: "empatía"
        },
        {
            question: "Agradezco lo recibido, valoro lo que tengo, con positivismo vivo. ¿Qué soy?",
            answer: "gratitud"
        },
        {
            question: "Reconozco mis límites, aprendo de los demás, sin soberbia ni falsedad. ¿Qué soy?",
            answer: "humildad"
        },
        {
            question: "Espero con calma, tolero las demoras, reduzco el estrés en todas horas. ¿Qué soy?",
            answer: "paciencia"
        },
        {
            question: "Actúo con equidad, doy lo que corresponde, promuevo sociedades justas. ¿Qué soy?",
            answer: "justicia"
        },
        {
            question: "Trabajo en equipo, comparto objetivos, multiplico resultados. ¿Qué soy?",
            answer: "cooperación"
        }
    ];

    // ===== FUNCIONES DE NAVEGACIÓN =====
    function initNavigation() {
        const navLinks = document.querySelectorAll('.nav-link');
        const sections = document.querySelectorAll('.section');
        
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Remover clase active de todos los enlaces y secciones
                navLinks.forEach(l => l.classList.remove('active'));
                sections.forEach(s => s.classList.remove('active'));
                
                // Agregar clase active al enlace clickeado
                this.classList.add('active');
                
                // Mostrar sección correspondiente
                const targetSection = this.getAttribute('data-section');
                document.getElementById(targetSection).classList.add('active');
                
                // Cerrar menú móvil si está abierto
                document.querySelector('.nav').classList.remove('active');
                document.querySelector('.menu-toggle').classList.remove('active');
            });
        });
        
        // Menú móvil
        const menuToggle = document.getElementById('menuToggle');
        const nav = document.querySelector('.nav');
        
        menuToggle.addEventListener('click', function() {
            nav.classList.toggle('active');
            this.classList.toggle('active');
        });
        
        // Botón "Comenzar Aprendizaje"
        document.getElementById('startLearning').addEventListener('click', function() {
            document.querySelector('.nav-link[data-section="valores"]').click();
        });
    }

    // ===== FUNCIONALIDAD DE LA SECCIÓN VALORES =====
    function initValoresSection() {
        const valuesContainer = document.getElementById('valuesContainer');
        const filterButtons = document.querySelectorAll('.filter-btn');
        
        // Cargar valores en la grid
        function loadValues(filter = 'all') {
            valuesContainer.innerHTML = '';
            
            const filteredValues = filter === 'all' 
                ? valores 
                : valores.filter(valor => valor.categoria === filter);
            
            filteredValues.forEach(valor => {
                const valueCard = document.createElement('div');
                valueCard.className = 'value-card';
                valueCard.innerHTML = `
                    <div class="value-header" style="background-color: ${valor.color}">
                        <i class="fas fa-${getValueIcon(valor.nombre)} fa-3x"></i>
                        <h3>${valor.nombre}</h3>
                    </div>
                    <div class="value-body">
                        <p>${valor.descripcion}</p>
                        <div class="value-tags">
                            <span class="value-tag" style="background-color: ${valor.color}20; color: ${valor.color}">
                                ${valor.categoria.charAt(0).toUpperCase() + valor.categoria.slice(1)}
                            </span>
                        </div>
                    </div>
                `;
                
                valueCard.addEventListener('click', () => openValueModal(valor));
                valuesContainer.appendChild(valueCard);
            });
        }
        
        // Filtrar valores
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                filterButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                loadValues(this.getAttribute('data-filter'));
            });
        });
        
        // Cargar valores inicialmente
        loadValues();
    }
    
    function getValueIcon(valueName) {
        const icons = {
            'Respeto': 'handshake',
            'Responsabilidad': 'check-circle',
            'Honestidad': 'user-shield',
            'Solidaridad': 'hands-helping',
            'Perseverancia': 'trophy',
            'Tolerancia': 'users',
            'Empatía': 'heart',
            'Gratitud': 'thanks',
            'Humildad': 'user-friends',
            'Paciencia': 'clock',
            'Justicia': 'balance-scale',
            'Cooperación': 'people-carry'
        };
        return icons[valueName] || 'star';
    }
    
    function openValueModal(valor) {
        const modal = document.getElementById('valueModal');
        const modalBody = document.getElementById('modalBody');
        
        modalBody.innerHTML = `
            <div class="modal-header" style="background-color: ${valor.color}; color: white; padding: 2rem; text-align: center;">
                <i class="fas fa-${getValueIcon(valor.nombre)} fa-4x"></i>
                <h2>${valor.nombre}</h2>
            </div>
            <div class="modal-content" style="padding: 2rem;">
                <h3>Descripción</h3>
                <p>${valor.descripcion}</p>
                
                <h3>Importancia</h3>
                <p>${valor.importancia}</p>
                
                <h3>Ejemplos prácticos</h3>
                <ul>
                    ${valor.ejemplos.map(ejemplo => `<li>${ejemplo}</li>`).join('')}
                </ul>
                
                <div class="modal-actions" style="margin-top: 2rem; text-align: center;">
                    <button class="btn btn-primary" onclick="closeModal()">Cerrar</button>
                </div>
            </div>
        `;
        
        modal.style.display = 'flex';
    }
    
    function closeModal() {
        document.getElementById('valueModal').style.display = 'none';
    }

    // ===== FUNCIONALIDAD DE LA SECCIÓN ENSEÑANZAS =====
    function initEnsenanzasSection() {
        const tabButtons = document.querySelectorAll('.tab-btn');
        const tabPanels = document.querySelectorAll('.tab-panel');
        
        tabButtons.forEach(button => {
            button.addEventListener('click', function() {
                const targetTab = this.getAttribute('data-tab');
                
                // Remover active de todos los botones y paneles
                tabButtons.forEach(btn => btn.classList.remove('active'));
                tabPanels.forEach(panel => panel.classList.remove('active'));
                
                // Agregar active al botón clickeado
                this.classList.add('active');
                
                // Mostrar panel correspondiente
                document.getElementById(targetTab).classList.add('active');
            });
        });
        
        // Manejar botones de respuesta
        document.addEventListener('click', function(e) {
            if (e.target.classList.contains('show-answer-btn')) {
                const button = e.target;
                const answer = button.nextElementSibling;
                
                if (answer && answer.classList.contains('answer')) {
                    const isVisible = answer.style.display === 'block';
                    answer.style.display = isVisible ? 'none' : 'block';
                    button.textContent = isVisible ? 'Ver respuesta sugerida' : 'Ocultar respuesta';
                }
            }
        });

        // Manejar guardado de reflexiones (simulado con alert)
        document.addEventListener('click', function(e) {
            if (e.target.classList.contains('save-reflection')) {
                const textarea = e.target.previousElementSibling;
                if (textarea.value.trim() !== '') {
                    alert('Tu reflexión ha sido guardada: ' + textarea.value);
                    textarea.value = '';
                } else {
                    alert('Por favor escribe tu reflexión antes de guardar.');
                }
            }
        });
    }

    // ===== FUNCIONALIDAD DE LA SECCIÓN EVALUACIÓN =====
    function initEvaluacionSection() {
        const quizContent = document.getElementById('quizContent');
        const quizResults = document.getElementById('quizResults');
        const totalQuestions = document.getElementById('totalQuestions');
        
        totalQuestions.textContent = quizQuestions.length;
        
        function loadQuestion() {
            if (currentQuestion >= quizQuestions.length) {
                showResults();
                return;
            }
            
            const question = quizQuestions[currentQuestion];
            quizContent.innerHTML = `
                <div class="question">
                    <h3>${question.pregunta}</h3>
                </div>
                <div class="options">
                    ${question.opciones.map((opcion, index) => `
                        <div class="option" data-index="${index}">
                            ${opcion}
                        </div>
                    `).join('')}
                </div>
                <div class="quiz-actions" style="margin-top: 2rem; text-align: center;">
                    <button class="btn btn-primary" id="nextQuestion" ${currentQuestion === quizQuestions.length - 1 ? 'style="display: none;"' : ''}>
                        Siguiente pregunta
                    </button>
                    <button class="btn btn-primary" id="showResults" ${currentQuestion < quizQuestions.length - 1 ? 'style="display: none;"' : ''}>
                        Ver resultados
                    </button>
                </div>
            `;
            
            updateProgress();
            
            document.querySelectorAll('.option').forEach(option => {
                option.addEventListener('click', function() {
                    document.querySelectorAll('.option').forEach(opt => opt.classList.remove('selected'));
                    this.classList.add('selected');
                    userAnswers[currentQuestion] = parseInt(this.getAttribute('data-index'));
                });
            });
            
            document.getElementById('nextQuestion')?.addEventListener('click', nextQuestion);
            document.getElementById('showResults')?.addEventListener('click', showResults);
        }
        
        function nextQuestion() {
            if (userAnswers[currentQuestion] === undefined) {
                alert('Por favor selecciona una respuesta antes de continuar.');
                return;
            }
            
            currentQuestion++;
            loadQuestion();
        }
        
        function showResults() {
            if (userAnswers[currentQuestion] === undefined && currentQuestion < quizQuestions.length) {
                alert('Por favor selecciona una respuesta antes de ver los resultados.');
                return;
            }
            
            score = 0;
            quizQuestions.forEach((question, index) => {
                if (userAnswers[index] === question.respuestaCorrecta) {
                    score++;
                }
            });
            
            const percentage = Math.round((score / quizQuestions.length) * 100);
            
            quizContent.style.display = 'none';
            quizResults.style.display = 'block';
            quizResults.innerHTML = `
                <h3>Resultados del Quiz</h3>
                <div class="score-circle" style="width: 150px; height: 150px; border-radius: 50%; background: conic-gradient(var(--primary) ${percentage}%, var(--gray-light) 0); display: flex; align-items: center; justify-content: center; margin: 2rem auto; position: relative;">
                    <div style="width: 120px; height: 120px; background: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-direction: column;">
                        <span style="font-size: 2rem; font-weight: bold;">${percentage}%</span>
                        <span style="font-size: 0.8rem;">${score}/${quizQuestions.length}</span>
                    </div>
                </div>
                <p>${getResultMessage(percentage)}</p>
                <div class="results-actions" style="margin-top: 2rem;">
                    <button class="btn btn-primary" id="restartQuiz">Intentar de nuevo</button>
                </div>
            `;
            
            document.getElementById('restartQuiz').addEventListener('click', restartQuiz);
        }
        
        function getResultMessage(percentage) {
            if (percentage >= 90) return '¡Excelente! Demuestras un gran entendimiento de los valores.';
            if (percentage >= 70) return '¡Muy bien! Tienes un buen conocimiento de los valores.';
            if (percentage >= 50) return 'Bien, pero puedes mejorar. Sigue aprendiendo sobre los valores.';
            return 'No te rindas. Sigue practicando y aprendiendo sobre los valores.';
        }
        
        function restartQuiz() {
            currentQuestion = 0;
            score = 0;
            userAnswers = [];
            quizContent.style.display = 'block';
            quizResults.style.display = 'none';
            loadQuestion();
        }
        
        function updateProgress() {
            const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;
            document.getElementById('quizProgress').style.width = `${progress}%`;
            document.getElementById('currentQuestion').textContent = currentQuestion + 1;
        }
        
        // Inicializar quiz
        loadQuestion();
    }

    // ===== FUNCIONALIDAD DE LA SECCIÓN JUEGOS =====
    function initJuegosSection() {
        const gameButtons = document.querySelectorAll('.game-card button');
        const gameArea = document.getElementById('gameArea');
        
        gameButtons.forEach(button => {
            button.addEventListener('click', function() {
                const gameType = this.getAttribute('data-game');
                loadGame(gameType);
            });
        });
        
        function loadGame(gameType) {
            gameArea.innerHTML = '';
            
            switch(gameType) {
                case 'memory':
                    loadMemoryGame();
                    break;
                case 'sorting':
                    loadSortingGame();
                    break;
                case 'riddles':
                    loadRiddlesGame();
                    break;
            }
        }
        
        function loadMemoryGame() {
            const shuffledValues = [...valores].sort(() => Math.random() - 0.5).slice(0, 8);
            const cards = [...shuffledValues, ...shuffledValues].sort(() => Math.random() - 0.5);
            let flippedCards = [];
            let matchedPairs = 0;
            let score = 0;
            
            const board = document.createElement('div');
            board.className = 'memory-board';
            gameArea.appendChild(board);
            
            cards.forEach((card, index) => {
                const cardElement = document.createElement('div');
                cardElement.className = 'memory-card';
                cardElement.innerHTML = `
                    <div class="front">${card.nombre}</div>
                    <div class="back"><i class="fas fa-question"></i></div>
                `;
                
                cardElement.addEventListener('click', () => flipCard(cardElement, card.nombre, index));
                board.appendChild(cardElement);
            });
            
            function flipCard(card, value, index) {
                if (flippedCards.length < 2 && !card.classList.contains('flipped') && !card.classList.contains('matched')) {
                    card.classList.add('flipped');
                    flippedCards.push({ card, value, index });
                    
                    if (flippedCards.length === 2) {
                        setTimeout(checkMatch, 1000);
                    }
                }
            }
            
            function checkMatch() {
                const [card1, card2] = flippedCards;
                
                if (card1.value === card2.value) {
                    card1.card.classList.add('matched');
                    card2.card.classList.add('matched');
                    matchedPairs++;
                    score += 10;
                } else {
                    card1.card.classList.remove('flipped');
                    card2.card.classList.remove('flipped');
                    score -= 2;
                }
                
                flippedCards = [];
                updateScore();
                
                if (matchedPairs === shuffledValues.length) {
                    setTimeout(() => alert(`¡Juego completado! Puntuación final: ${score}`), 500);
                }
            }
            
            function updateScore() {
                const scoreDisplay = document.createElement('div');
                scoreDisplay.id = 'gameScore';
                scoreDisplay.textContent = `Puntuación: ${score}`;
                gameArea.appendChild(scoreDisplay);
            }
            
            updateScore();
        }
        
        function loadSortingGame() {
            const categories = {
                'social': [],
                'personal': [],
                'moral': []
            };
            
            valores.forEach(valor => categories[valor.categoria].push(valor.nombre));
            
            const gameContent = document.createElement('div');
            gameContent.className = 'sorting-game';
            gameContent.innerHTML = `
                <div class="category">
                    <h4>Valores Sociales</h4>
                    <div class="drop-zone" data-category="social"></div>
                </div>
                <div class="category">
                    <h4>Valores Personales</h4>
                    <div class="drop-zone" data-category="personal"></div>
                </div>
                <div class="category">
                    <h4>Valores Morales</h4>
                    <div class="drop-zone" data-category="moral"></div>
                </div>
            `;
            
            const dragItems = document.createElement('div');
            dragItems.style = 'display: flex; flex-wrap: wrap; gap: 1rem; justify-content: center; margin-top: 1rem;';
            
            const shuffledValues = [...valores].sort(() => Math.random() - 0.5).slice(0, 6);
            shuffledValues.forEach(valor => {
                const item = document.createElement('div');
                item.className = 'value-item';
                item.setAttribute('draggable', true);
                item.textContent = valor.nombre;
                item.setAttribute('data-category', valor.categoria);
                dragItems.appendChild(item);
            });
            
            gameContent.appendChild(dragItems);
            gameArea.appendChild(gameContent);
            
            const dragZones = document.querySelectorAll('.drop-zone');
            
            dragItems.querySelectorAll('.value-item').forEach(item => {
                item.addEventListener('dragstart', dragStart);
            });
            
            dragZones.forEach(zone => {
                zone.addEventListener('dragover', dragOver);
                zone.addEventListener('drop', drop);
            });
            
            function dragStart(e) {
                e.dataTransfer.setData('text/plain', e.target.textContent);
                e.dataTransfer.setData('category', e.target.getAttribute('data-category'));
            }
            
            function dragOver(e) {
                e.preventDefault();
            }
            
            function drop(e) {
                e.preventDefault();
                const value = e.dataTransfer.getData('text/plain');
                const originalCategory = e.dataTransfer.getData('category');
                const targetCategory = e.target.getAttribute('data-category');
                
                if (originalCategory === targetCategory) {
                    const item = document.createElement('div');
                    item.className = 'value-item';
                    item.textContent = value;
                    e.target.appendChild(item);
                    score += 5;
                } else {
                    score -= 2;
                }
                
                updateScore();
            }
            
            function updateScore() {
                const scoreDisplay = document.createElement('div');
                scoreDisplay.id = 'gameScore';
                scoreDisplay.textContent = `Puntuación: ${score}`;
                gameArea.appendChild(scoreDisplay);
            }
            
            updateScore();
        }
        
        function loadRiddlesGame() {
            const shuffledRiddles = [...riddles].sort(() => Math.random() - 0.5).slice(0, 5);
            let currentRiddle = 0;
            
            function displayRiddle() {
                const riddle = shuffledRiddles[currentRiddle];
                gameArea.innerHTML = `
                    <div class="riddles-game">
                        <div class="riddle">
                            <h3>Adivinanza ${currentRiddle + 1}/5</h3>
                            <p>${riddle.question}</p>
                            <input type="text" id="riddleAnswer" placeholder="Escribe tu respuesta...">
                            <button class="btn btn-primary" id="checkAnswer">Verificar</button>
                        </div>
                        <div id="gameScore">Puntuación: 0</div>
                    </div>
                `;
                
                document.getElementById('checkAnswer').addEventListener('click', checkAnswer);
            }
            
            function checkAnswer() {
                const userAnswer = document.getElementById('riddleAnswer').value.toLowerCase().trim();
                const correctAnswer = riddles.find(r => r.question === shuffledRiddles[currentRiddle].question).answer;
                
                if (userAnswer === correctAnswer) {
                    score += 10;
                    alert('¡Correcto! +10 puntos.');
                } else {
                    alert(`Incorrecto. La respuesta correcta era "${correctAnswer}".`);
                }
                
                currentRiddle++;
                if (currentRiddle < shuffledRiddles.length) {
                    displayRiddle();
                } else {
                    gameArea.innerHTML = `
                        <div class="riddles-game" style="text-align: center;">
                            <h3>¡Juego completado!</h3>
                            <p>Puntuación final: ${score}</p>
                            <button class="btn btn-primary" id="restartRiddles">Jugar de nuevo</button>
                        </div>
                    `;
                    document.getElementById('restartRiddles').addEventListener('click', () => {
                        currentRiddle = 0;
                        score = 0;
                        loadRiddlesGame();
                    });
                }
                
                updateScore();
            }
            
            function updateScore() {
                const scoreDisplay = document.getElementById('gameScore');
                if (scoreDisplay) scoreDisplay.textContent = `Puntuación: ${score}`;
            }
            
            displayRiddle();
        }
    }

    // ===== INICIALIZACIÓN =====
    initNavigation();
    initValoresSection();
    initEnsenanzasSection();
    initEvaluacionSection();
    initJuegosSection();
});