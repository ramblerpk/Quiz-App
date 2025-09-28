 
        class QuizApp {
            constructor() {
                this.questions = [
                    {
                        category: "Science",
                        question: "What is the chemical symbol for gold?",
                        options: ["Au", "Go", "Gd", "Ag"],
                        correct: 0
                    },
                    {
                        category: "Geography",
                        question: "Which country has the most time zones?",
                        options: ["Russia", "USA", "China", "Canada"],
                        correct: 0
                    },
                    {
                        category: "History",
                        question: "In which year did World War II end?",
                        options: ["1944", "1945", "1946", "1947"],
                        correct: 1
                    },
                    {
                        category: "Literature",
                        question: "Who wrote 'Pride and Prejudice'?",
                        options: ["Charlotte Brontë", "Emily Dickinson", "Jane Austen", "Virginia Woolf"],
                        correct: 2
                    },
                    {
                        category: "Science",
                        question: "What is the hardest natural substance on Earth?",
                        options: ["Quartz", "Diamond", "Granite", "Steel"],
                        correct: 1
                    },
                    {
                        category: "Geography",
                        question: "What is the capital of Australia?",
                        options: ["Sydney", "Melbourne", "Canberra", "Perth"],
                        correct: 2
                    },
                    {
                        category: "Movies",
                        question: "Which movie won the Academy Award for Best Picture in 2020?",
                        options: ["1917", "Joker", "Parasite", "Once Upon a Time in Hollywood"],
                        correct: 2
                    },
                    {
                        category: "Sports",
                        question: "How many players are on a basketball team on the court at one time?",
                        options: ["4", "5", "6", "7"],
                        correct: 1
                    },
                    {
                        category: "Science",
                        question: "What gas makes up about 78% of Earth's atmosphere?",
                        options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"],
                        correct: 2
                    },
                    {
                        category: "History",
                        question: "Who was the first person to walk on the moon?",
                        options: ["Buzz Aldrin", "Neil Armstrong", "John Glenn", "Alan Shepard"],
                        correct: 1
                    },
                    {
                        category: "Art",
                        question: "Who painted 'The Starry Night'?",
                        options: ["Pablo Picasso", "Claude Monet", "Vincent van Gogh", "Leonardo da Vinci"],
                        correct: 2
                    },
                    {
                        category: "Technology",
                        question: "What does 'HTTP' stand for?",
                        options: ["HyperText Transfer Protocol", "High Tech Transfer Process", "Home Tool Transfer Protocol", "Hyperlink Text Transfer Process"],
                        correct: 0
                    },
                    {
                        category: "Music",
                        question: "Which instrument has 88 keys?",
                        options: ["Organ", "Harp", "Piano", "Accordion"],
                        correct: 2
                    },
                    {
                        category: "Geography",
                        question: "Which is the largest ocean on Earth?",
                        options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
                        correct: 3
                    },
                    {
                        category: "Food",
                        question: "What spice is derived from the Crocus flower?",
                        options: ["Turmeric", "Saffron", "Paprika", "Cinnamon"],
                        correct: 1
                    }
                ];

                this.currentQuestionIndex = 0;
                this.score = 0;
                this.correctAnswers = 0;
                this.incorrectAnswers = 0;
                this.skippedAnswers = 0;
                this.selectedAnswer = null;
                this.timeLeft = 30;
                this.timer = null;
                this.totalQuestions = 10;
                this.shuffledQuestions = [];

                this.initializeElements();
                this.startQuiz();
            }

            initializeElements() {
                this.progressFill = document.getElementById('progressFill');
                this.currentQuestionEl = document.getElementById('currentQuestion');
                this.totalQuestionsEl = document.getElementById('totalQuestions');
                this.currentScoreEl = document.getElementById('currentScore');
                this.timerEl = document.getElementById('timer');
                this.categoryBadge = document.getElementById('categoryBadge');
                this.questionText = document.getElementById('questionText');
                this.optionsContainer = document.getElementById('optionsContainer');
                this.nextBtn = document.getElementById('nextBtn');
                this.skipBtn = document.getElementById('skipBtn');
                this.quizScreen = document.getElementById('quizScreen');
                this.resultScreen = document.getElementById('resultScreen');
                this.finalScore = document.getElementById('finalScore');
                this.resultMessage = document.getElementById('resultMessage');
                this.correctCount = document.getElementById('correctCount');
                this.incorrectCount = document.getElementById('incorrectCount');
                this.skippedCount = document.getElementById('skippedCount');
                this.restartBtn = document.getElementById('restartBtn');

                this.nextBtn.addEventListener('click', () => this.nextQuestion());
                this.skipBtn.addEventListener('click', () => this.skipQuestion());
                this.restartBtn.addEventListener('click', () => this.restartQuiz());
            }

            startQuiz() {
                this.shuffleQuestions();
                this.totalQuestionsEl.textContent = this.totalQuestions;
                this.displayQuestion();
                this.startTimer();
            }

            shuffleQuestions() {
                const shuffled = [...this.questions].sort(() => Math.random() - 0.5);
                this.shuffledQuestions = shuffled.slice(0, this.totalQuestions);
            }

            displayQuestion() {
                const question = this.shuffledQuestions[this.currentQuestionIndex];
                
                this.categoryBadge.textContent = question.category;
                this.questionText.textContent = question.question;
                this.currentQuestionEl.textContent = this.currentQuestionIndex + 1;
                
                this.updateProgress();
                
                this.optionsContainer.innerHTML = '';
                question.options.forEach((option, index) => {
                    const optionElement = document.createElement('div');
                    optionElement.className = 'option';
                    optionElement.textContent = option;
                    optionElement.addEventListener('click', () => this.selectOption(index, optionElement));
                    this.optionsContainer.appendChild(optionElement);
                });

                this.selectedAnswer = null;
                this.nextBtn.disabled = true;
                this.resetTimer();
                this.startTimer();
            }

            selectOption(index, element) {
                document.querySelectorAll('.option').forEach(opt => opt.classList.remove('selected'));
                element.classList.add('selected');
                this.selectedAnswer = index;
                this.nextBtn.disabled = false;
                this.stopTimer();
            }

            nextQuestion() {
                this.checkAnswer();
                
                if (this.currentQuestionIndex < this.totalQuestions - 1) {
                    this.currentQuestionIndex++;
                    setTimeout(() => this.displayQuestion(), 1000);
                } else {
                    setTimeout(() => this.showResults(), 1000);
                }
            }

            skipQuestion() {
                this.skippedAnswers++;
                this.stopTimer();
                
                if (this.currentQuestionIndex < this.totalQuestions - 1) {
                    this.currentQuestionIndex++;
                    this.displayQuestion();
                } else {
                    this.showResults();
                }
            }

            checkAnswer() {
                const question = this.shuffledQuestions[this.currentQuestionIndex];
                const options = document.querySelectorAll('.option');
                
                options.forEach((option, index) => {
                    if (index === question.correct) {
                        option.classList.add('correct');
                    } else if (index === this.selectedAnswer && index !== question.correct) {
                        option.classList.add('incorrect');
                    }
                });

                if (this.selectedAnswer === question.correct) {
                    this.score += 10;
                    this.correctAnswers++;
                } else if (this.selectedAnswer !== null) {
                    this.incorrectAnswers++;
                }

                this.updateScore();
            }

            startTimer() {
                this.timer = setInterval(() => {
                    this.timeLeft--;
                    this.timerEl.textContent = this.timeLeft;
                    
                    if (this.timeLeft <= 0) {
                        this.timeUp();
                    }
                }, 1000);
            }

            stopTimer() {
                clearInterval(this.timer);
            }

            resetTimer() {
                this.timeLeft = 30;
                this.timerEl.textContent = this.timeLeft;
            }

            timeUp() {
                this.stopTimer();
                this.skipQuestion();
            }

            updateScore() {
                this.currentScoreEl.textContent = this.score;
            }

            updateProgress() {
                const progress = ((this.currentQuestionIndex + 1) / this.totalQuestions) * 100;
                this.progressFill.style.width = progress + '%';
            }

            showResults() {
                this.quizScreen.style.display = 'none';
                this.resultScreen.classList.add('active');
                
                this.finalScore.textContent = `${this.correctAnswers}/${this.totalQuestions}`;
                this.correctCount.textContent = this.correctAnswers;
                this.incorrectCount.textContent = this.incorrectAnswers;
                this.skippedCount.textContent = this.skippedAnswers;
                
                const percentage = (this.correctAnswers / this.totalQuestions) * 100;
                let message = '';
                
                if (percentage >= 90) {
                    message = '🏆 Outstanding! You\'re a quiz master!';
                } else if (percentage >= 70) {
                    message = '🎯 Great job! Well done!';
                } else if (percentage >= 50) {
                    message = '👍 Good effort! Keep learning!';
                } else {
                    message = '📚 Keep studying and try again!';
                }
                
                this.resultMessage.textContent = message;
            }

            restartQuiz() {
                this.currentQuestionIndex = 0;
                this.score = 0;
                this.correctAnswers = 0;
                this.incorrectAnswers = 0;
                this.skippedAnswers = 0;
                this.selectedAnswer = null;
                
                this.updateScore();
                this.resultScreen.classList.remove('active');
                this.quizScreen.style.display = 'block';
                
                this.startQuiz();
            }
        }

        // Initialize the quiz when the page loads
        document.addEventListener('DOMContentLoaded', () => {
            new QuizApp();
        });
