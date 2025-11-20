 // Dados do Jogo (Lista Expandida)
        const library = [
            // Originais
            { word: "BOLA", emoji: "⚽", syllables: ["BO", "LA"] },
            { word: "CASA", emoji: "🏠", syllables: ["CA", "SA"] },
            { word: "GATO", emoji: "🐱", syllables: ["GA", "TO"] },
            { word: "PATO", emoji: "🦆", syllables: ["PA", "TO"] },
            { word: "DADO", emoji: "🎲", syllables: ["DA", "DO"] },
            { word: "UVA", emoji: "🍇", syllables: ["U", "VA"] },
            { word: "SAPO", emoji: "🐸", syllables: ["SA", "PO"] },
            { word: "MALA", emoji: "💼", syllables: ["MA", "LA"] },
            { word: "BOCA", emoji: "👄", syllables: ["BO", "CA"] },
            { word: "LUA", emoji: "🌙", syllables: ["LU", "A"] },
            { word: "SOL", emoji: "☀️", syllables: ["SOL"] },
            { word: "PEIXE", emoji: "🐟", syllables: ["PEI", "XE"] },
            { word: "LEÃO", emoji: "🦁", syllables: ["LE", "ÃO"] },
            { word: "ROBÔ", emoji: "🤖", syllables: ["RO", "BÔ"] },
            { word: "AVIÃO", emoji: "✈️", syllables: ["A", "VI", "ÃO"] },
            
            // Novas Palavras
            { word: "VACA", emoji: "🐄", syllables: ["VA", "CA"] },
            { word: "RATO", emoji: "🐭", syllables: ["RA", "TO"] },
            { word: "OVO", emoji: "🥚", syllables: ["O", "VO"] },
            { word: "PÉ", emoji: "🦶", syllables: ["PÉ"] },
            { word: "FOCA", emoji: "🦭", syllables: ["FO", "CA"] },
            { word: "URSO", emoji: "🐻", syllables: ["UR", "SO"] },
            { word: "GIRAFA", emoji: "🦒", syllables: ["GI", "RA", "FA"] },
            { word: "ZEBRA", emoji: "🦓", syllables: ["ZE", "BRA"] },
            { word: "TREM", emoji: "🚂", syllables: ["TREM"] },
            { word: "FLOR", emoji: "🌸", syllables: ["FLOR"] },
            { word: "PIPOCA", emoji: "🍿", syllables: ["PI", "PO", "CA"] },
            { word: "CAIXA", emoji: "📦", syllables: ["CAI", "XA"] },
            { word: "DEDO", emoji: "👆", syllables: ["DE", "DO"] },
            { word: "JANELA", emoji: "🪟", syllables: ["JA", "NE", "LA"] },
            { word: "SUCO", emoji: "🧃", syllables: ["SU", "CO"] },
            { word: "VELA", emoji: "🕯️", syllables: ["VE", "LA"] },
            { word: "XÍCARA", emoji: "☕", syllables: ["XÍ", "CA", "RA"] },
            { word: "MEIA", emoji: "🧦", syllables: ["MEI", "A"] },
            { word: "LEITE", emoji: "🥛", syllables: ["LEI", "TE"] },
            { word: "BOLO", emoji: "🎂", syllables: ["BO", "LO"] }
        ];

        let currentWordIndex = 0;
        let currentLetterIndex = 0;
        let isGameActive = false;
        let voices = [];

        // Elementos DOM
        const wordContainer = document.getElementById('word-container');
        const wordImage = document.getElementById('word-image');
        const keyboard = document.getElementById('keyboard');
        const messageArea = document.getElementById('message-area');
        const startScreen = document.getElementById('start-screen');
        const synth = window.speechSynthesis;

        function loadVoices() {
            voices = synth.getVoices();
        }

        if (speechSynthesis.onvoiceschanged !== undefined) {
            speechSynthesis.onvoiceschanged = loadVoices;
        }

        function speak(text, rate = 0.9, pitch = 1.1) {
            if (synth.speaking) synth.cancel();
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = 'pt-BR';
            utterance.rate = rate;
            utterance.pitch = pitch;
            const brVoice = voices.find(v => v.lang.includes('pt-BR') || v.lang.includes('pt_BR'));
            if (brVoice) utterance.voice = brVoice;
            synth.speak(utterance);
        }

        function startGame() {
            loadVoices();
            startScreen.style.display = 'none';
            isGameActive = true;
            library.sort(() => Math.random() - 0.5);
            currentWordIndex = 0;
            speak("Vamos começar! Digite as letras.");
            loadWord();
            createKeyboard();
        }

        function createKeyboard() {
            keyboard.innerHTML = '';
            // Apenas letras básicas
            const mainKeys = "QWERTYUIOPASDFGHJKLÇZXCVBNM".split('');

            mainKeys.forEach(char => {
                const btn = document.createElement('button');
                btn.innerText = char;
                btn.className = `key-btn bg-white text-gray-700 font-bold text-xl md:text-2xl p-2 md:p-4 rounded-lg border-2 border-gray-200 hover:bg-blue-50 select-none active:bg-blue-200 touch-manipulation w-full`;
                btn.onclick = () => handleInput(char);
                btn.setAttribute('data-key', char);
                keyboard.appendChild(btn);
            });
        }

        function loadWord() {
            currentLetterIndex = 0;
            const data = library[currentWordIndex];
            
            wordImage.innerText = data.emoji;
            wordImage.className = "text-9xl md:text-[10rem] drop-shadow-2xl transition-transform duration-500 hover:scale-110 cursor-pointer";
            
            wordContainer.innerHTML = '';
            const cleanWord = data.word.toUpperCase();
            
            for (let i = 0; i < cleanWord.length; i++) {
                const slot = document.createElement('div');
                // Alteração: O texto já é exibido (cleanWord[i]), mas com a cor definida no CSS (.letter-slot)
                slot.className = `letter-slot w-12 h-16 md:w-20 md:h-24 bg-white border-4 border-gray-300 rounded-xl flex items-center justify-center text-4xl md:text-6xl font-bold select-none ${i === 0 ? 'active' : ''}`;
                slot.innerText = cleanWord[i]; // Letra já visível
                
                slot.dataset.letter = cleanWord[i];
                slot.dataset.simple = removeAccents(cleanWord[i]);
                slot.id = `slot-${i}`;
                wordContainer.appendChild(slot);
            }
        }

        function removeAccents(str) {
            return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        }

        function handleInput(inputChar) {
            if (!isGameActive) return;

            const data = library[currentWordIndex];
            const targetLetterWithAccent = data.word[currentLetterIndex].toUpperCase();
            const targetSimple = removeAccents(targetLetterWithAccent);
            
            if (inputChar === targetSimple) {
                successMove(targetLetterWithAccent);
            } else {
                errorMove(inputChar);
            }
        }

        function successMove(char) {
            const slot = document.getElementById(`slot-${currentLetterIndex}`);
            
            // Visual: Muda classes para estado 'preenchido'
            slot.classList.remove('active');
            slot.classList.add('filled', 'pop-in'); 
            
            speak(char.toLowerCase()); 

            checkSyllable();

            currentLetterIndex++;

            if (currentLetterIndex >= library[currentWordIndex].word.length) {
                finishWord();
            } else {
                const nextSlot = document.getElementById(`slot-${currentLetterIndex}`);
                if (nextSlot) nextSlot.classList.add('active');
            }
        }

        function errorMove(char) {
            const keyBtn = document.querySelector(`button[data-key="${char}"]`);
            if (keyBtn) {
                keyBtn.classList.add('wrong');
                setTimeout(() => keyBtn.classList.remove('wrong'), 500);
            }
            
            // Opcional: Feedback visual no slot atual também (treme)
            const currentSlot = document.getElementById(`slot-${currentLetterIndex}`);
            if(currentSlot) {
                currentSlot.style.borderColor = '#fca5a5';
                setTimeout(() => currentSlot.style.borderColor = '', 300);
            }
        }

        function checkSyllable() {
            const data = library[currentWordIndex];
            let letterCount = 0;
            
            for (let syll of data.syllables) {
                const start = letterCount;
                const end = letterCount + syll.length;
                
                if (currentLetterIndex === end - 1) {
                    setTimeout(() => {
                        showMessage(syll);
                        speak(syll, 0.8);
                    }, 600);
                    return;
                }
                letterCount += syll.length;
            }
        }

        function finishWord() {
            isGameActive = false;
            const data = library[currentWordIndex];

            wordImage.classList.add('bounce');
            document.body.classList.add('bg-green-50');
            
            setTimeout(() => {
                speak(data.word + "! Muito bem!");
                showMessage(`✨ ${data.word} ✨`);
                createConfetti();
            }, 1200);

            setTimeout(() => {
                document.body.classList.remove('bg-green-50');
                nextLevel();
            }, 4000);
        }

        function nextLevel() {
            currentWordIndex++;
            if (currentWordIndex >= library.length) {
                currentWordIndex = 0;
            }
            isGameActive = true;
            loadWord();
        }

        function showMessage(text) {
            messageArea.innerText = text;
            messageArea.style.opacity = 1;
            setTimeout(() => {
                messageArea.style.opacity = 0;
            }, 2000);
        }
        
        function speakCurrentWord() {
             if(isGameActive) {
                 const data = library[currentWordIndex];
                 speak(data.word);
             }
        }

        document.addEventListener('keydown', (e) => {
            if (!isGameActive) return;
            const key = e.key.toUpperCase();
            const validKeys = "ABCDEFGHIJKLMNOPQRSTUVWXYZÇ";
            if (validKeys.includes(key)) {
                const btn = document.querySelector(`button[data-key="${key}"]`);
                if (btn) {
                    btn.classList.add('active:bg-blue-200');
                    setTimeout(() => btn.classList.remove('active:bg-blue-200'), 100);
                }
                handleInput(key);
            }
        });

        function createConfetti() {
            for(let i=0; i<30; i++) {
                const conf = document.createElement('div');
                conf.style.position = 'fixed';
                conf.style.left = Math.random() * 100 + 'vw';
                conf.style.top = '-10px';
                conf.style.width = '10px';
                conf.style.height = '10px';
                conf.style.backgroundColor = ['#ff0', '#f00', '#0f0', '#00f', '#f0f'][Math.floor(Math.random()*5)];
                conf.style.zIndex = 100;
                conf.style.transition = 'top 2s ease-in, transform 2s linear';
                document.body.appendChild(conf);
                
                setTimeout(() => {
                    conf.style.top = '110vh';
                    conf.style.transform = `rotate(${Math.random()*360}deg)`;
                }, 10);

                setTimeout(() => conf.remove(), 2100);
            }
        }