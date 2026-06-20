/* ==========================================
   Quantum Calc - Premium Interactivity Logic
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. DOM Elements ---
    const body = document.body;
    const calculator = document.getElementById('calculator');
    const expressionDisplay = document.getElementById('expression-display');
    const resultDisplay = document.getElementById('result-display');
    const themeToggle = document.getElementById('theme-toggle');
    const sciToggle = document.getElementById('sci-toggle');
    const historyToggle = document.getElementById('history-toggle');
    const scientificPanel = document.getElementById('scientific-panel');
    const historyTray = document.getElementById('history-tray');
    const historyList = document.getElementById('history-list');
    const clearHistoryBtn = document.getElementById('clear-history');
    
    // Keypad Buttons
    const buttons = document.querySelectorAll('.btn');

    // --- 2. State Variables ---
    let currentExpression = '';
    let lastResult = null;
    let isCalculated = false;
    let history = JSON.parse(localStorage.getItem('calc_history')) || [];

    // --- 3. Sound Effects (Web Audio API) ---
    let audioCtx = null;
    
    function playClickSound() {
        try {
            if (!audioCtx) {
                audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            }
            
            if (audioCtx.state === 'suspended') {
                audioCtx.resume();
            }

            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            
            osc.type = 'sine';
            osc.frequency.setValueAtTime(900, audioCtx.currentTime); // High pitch short beep
            
            gain.gain.setValueAtTime(0.04, audioCtx.currentTime); // Low volume
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.05); // Fade out quickly
            
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            
            osc.start();
            osc.stop(audioCtx.currentTime + 0.06);
        } catch (e) {
            console.log('AudioContext not supported or blocked: ', e);
        }
    }

    // --- 4. History Functions ---
    function saveHistory() {
        localStorage.setItem('calc_history', JSON.stringify(history));
        renderHistory();
    }

    function renderHistory() {
        if (!historyList) return;
        
        if (history.length === 0) {
            historyList.innerHTML = '<div class="history-empty">No calculations logged yet</div>';
            return;
        }

        historyList.innerHTML = '';
        history.forEach((item, index) => {
            const historyItem = document.createElement('div');
            historyItem.className = 'history-item';
            historyItem.setAttribute('data-expr', item.expression);
            historyItem.setAttribute('data-res', item.result);
            
            historyItem.innerHTML = `
                <span class="history-expr">${item.expression} =</span>
                <span class="history-res">${item.result}</span>
            `;
            
            historyItem.addEventListener('click', () => {
                playClickSound();
                currentExpression = item.result;
                isCalculated = false;
                updateDisplay();
                toggleHistoryTray(false);
            });
            
            historyList.appendChild(historyItem);
        });
    }

    function addHistoryItem(expr, res) {
        // Avoid duplicate consecutive entries
        if (history.length > 0 && history[0].expression === expr) return;

        history.unshift({ expression: expr, result: res });
        if (history.length > 50) history.pop(); // Cap at 50 items
        saveHistory();
    }

    function toggleHistoryTray(show) {
        if (show) {
            historyTray.classList.remove('hidden');
            historyToggle.classList.add('active');
            renderHistory();
        } else {
            historyTray.classList.add('hidden');
            historyToggle.classList.remove('active');
        }
    }

    // --- 5. Theme and Scientific Toggles ---
    function initTheme() {
        const savedTheme = localStorage.getItem('calc_theme') || 'dark';
        if (savedTheme === 'light') {
            body.classList.remove('dark-theme');
            body.classList.add('light-theme');
            themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
        } else {
            body.classList.remove('light-theme');
            body.classList.add('dark-theme');
            themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
        }
    }

    themeToggle.addEventListener('click', () => {
        playClickSound();
        if (body.classList.contains('dark-theme')) {
            body.classList.remove('dark-theme');
            body.classList.add('light-theme');
            themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
            localStorage.setItem('calc_theme', 'light');
        } else {
            body.classList.remove('light-theme');
            body.classList.add('dark-theme');
            themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
            localStorage.setItem('calc_theme', 'dark');
        }
    });

    sciToggle.addEventListener('click', () => {
        playClickSound();
        const isSci = calculator.classList.toggle('scientific');
        sciToggle.classList.toggle('active', isSci);
        
        if (isSci) {
            scientificPanel.classList.remove('collapsed');
        } else {
            scientificPanel.classList.add('collapsed');
        }
    });

    historyToggle.addEventListener('click', () => {
        playClickSound();
        const isHidden = historyTray.classList.contains('hidden');
        toggleHistoryTray(isHidden);
    });

    clearHistoryBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        playClickSound();
        if (confirm('Clear all calculation logs?')) {
            history = [];
            saveHistory();
        }
    });

    // Close history tray when clicking outside
    document.addEventListener('click', (e) => {
        if (!historyTray.classList.contains('hidden') && 
            !historyTray.contains(e.target) && 
            e.target !== historyToggle && 
            !historyToggle.contains(e.target)) {
            toggleHistoryTray(false);
        }
    });

    // --- 6. Calculator Engine ---
    function updateDisplay() {
        // Format display values for readability
        let formattedExpr = currentExpression
            .replace(/\*/g, ' × ')
            .replace(/\//g, ' ÷ ')
            .replace(/-/g, ' − ')
            .replace(/\+/g, ' + ')
            .replace(/sin\(/g, 'sin(')
            .replace(/cos\(/g, 'cos(')
            .replace(/tan\(/g, 'tan(')
            .replace(/log\(/g, 'log(')
            .replace(/ln\(/g, 'ln(')
            .replace(/sqrt\(/g, '√(')
            .replace(/PI/g, 'π')
            .replace(/E/g, 'e')
            .replace(/\*\*/g, '^');

        expressionDisplay.textContent = formattedExpr;
        
        // Auto-scale text size for result to avoid overflow
        const length = resultDisplay.textContent.length;
        if (length > 16) {
            resultDisplay.style.fontSize = '1.4rem';
        } else if (length > 10) {
            resultDisplay.style.fontSize = '1.9rem';
        } else {
            resultDisplay.style.fontSize = '2.5rem';
        }
    }

    function clearAll() {
        currentExpression = '';
        resultDisplay.textContent = '0';
        isCalculated = false;
        updateDisplay();
    }

    function deleteLast() {
        if (isCalculated) {
            clearAll();
            return;
        }

        // Handle deleting multi-character scientific functions like sin(, cos(, ln(, log(, sqrt(
        const scientificWords = ['sin(', 'cos(', 'tan(', 'log(', 'sqrt(', 'ln('];
        let deleted = false;

        for (const word of scientificWords) {
            if (currentExpression.endsWith(word)) {
                currentExpression = currentExpression.substring(0, currentExpression.length - word.length);
                deleted = true;
                break;
            }
        }

        if (!deleted) {
            currentExpression = currentExpression.slice(0, -1);
        }

        if (currentExpression === '') {
            resultDisplay.textContent = '0';
        }
        
        updateDisplay();
    }

    function appendValue(value) {
        // If calculation was just performed, start new or continue
        if (isCalculated) {
            if (['+', '-', '*', '/', '%', '**', 'pow', 'pow2'].includes(value)) {
                // Continue with last result
                currentExpression = resultDisplay.textContent;
            } else {
                // Clear and start new
                currentExpression = '';
            }
            isCalculated = false;
        }

        // Standard operators check
        if (value === 'clear') {
            clearAll();
            return;
        }
        if (value === 'backspace') {
            deleteLast();
            return;
        }
        
        // Map values to internal math operators
        if (value === 'divide') {
            currentExpression += '/';
        } else if (value === 'multiply') {
            currentExpression += '*';
        } else if (value === 'subtract') {
            currentExpression += '-';
        } else if (value === 'add') {
            currentExpression += '+';
        } else if (value === 'decimal') {
            // Prevent double decimals in the current number segment
            const parts = currentExpression.split(/[\+\-\*\/\(\)]/);
            const currentNumber = parts[parts.length - 1];
            if (!currentNumber.includes('.')) {
                currentExpression += currentExpression === '' || /[\+\-\*\/]$/.test(currentExpression) ? '0.' : '.';
            }
        } else if (value === 'percent') {
            currentExpression += '/100';
        } else if (value === 'toggle-sign') {
            toggleSign();
        } else if (value === 'sin') {
            currentExpression += 'sin(';
        } else if (value === 'cos') {
            currentExpression += 'cos(';
        } else if (value === 'tan') {
            currentExpression += 'tan(';
        } else if (value === 'log') {
            currentExpression += 'log(';
        } else if (value === 'ln') {
            currentExpression += 'ln(';
        } else if (value === 'sqrt') {
            currentExpression += 'sqrt(';
        } else if (value === 'pi') {
            currentExpression += 'PI';
        } else if (value === 'e') {
            currentExpression += 'E';
        } else if (value === 'pow2') {
            currentExpression += '**2';
        } else if (value === 'pow') {
            currentExpression += '**';
        } else if (value === 'open-paren') {
            currentExpression += '(';
        } else if (value === 'close-paren') {
            currentExpression += ')';
        } else {
            // Numbers
            currentExpression += value;
        }

        updateDisplay();
    }

    function toggleSign() {
        // Find last number in the expression and toggle its sign
        const regex = /([+-]?\d*\.?\d+)$/;
        const match = currentExpression.match(regex);
        
        if (match) {
            const num = match[0];
            const startIdx = currentExpression.lastIndexOf(num);
            let toggledNum = num;
            
            if (num.startsWith('-')) {
                toggledNum = num.slice(1);
            } else if (num.startsWith('+')) {
                toggledNum = '-' + num.slice(1);
            } else {
                toggledNum = '-' + num;
            }
            
            currentExpression = currentExpression.slice(0, startIdx) + toggledNum;
        } else {
            // If empty, toggle result display
            let currentRes = resultDisplay.textContent;
            if (currentRes !== '0') {
                if (currentRes.startsWith('-')) {
                    resultDisplay.textContent = currentRes.slice(1);
                } else {
                    resultDisplay.textContent = '-' + currentRes;
                }
            }
        }
    }

    // Safe mathematical calculation evaluator
    function calculate() {
        if (!currentExpression) return;

        let expressionToEvaluate = currentExpression;

        // Auto-close open parentheses
        const openParenthesesCount = (expressionToEvaluate.match(/\(/g) || []).length;
        const closeParenthesesCount = (expressionToEvaluate.match(/\)/g) || []).length;
        
        if (openParenthesesCount > closeParenthesesCount) {
            expressionToEvaluate += ')'.repeat(openParenthesesCount - closeParenthesesCount);
        }

        // Map math terms to JavaScript Math functions
        let processedExpr = expressionToEvaluate
            .replace(/sin\(/g, 'Math.sin(')
            .replace(/cos\(/g, 'Math.cos(')
            .replace(/tan\(/g, 'Math.tan(')
            // Math.log10 for base 10 log, Math.log for natural log ln
            .replace(/log\(/g, 'Math.log10(')
            .replace(/ln\(/g, 'Math.log(')
            .replace(/sqrt\(/g, 'Math.sqrt(')
            .replace(/PI/g, 'Math.PI')
            .replace(/E/g, 'Math.E');

        // Regex check for safety (numbers, arithmetic operators, parentheses, decimal, powers, and Math functions)
        const safePattern = /^[0-9+\-*/().\s|Math.sinMath.cosMath.tanMath.log10Math.logMath.sqrtMath.PIMath.E**]*$/;
        
        // Remove spaces and function prefixes for simple regex matching
        const cleanPatternStr = processedExpr.replace(/Math\.(sin|cos|tan|log10|log|sqrt|PI|E)/g, '');
        const basicCheck = /^[0-9+\-*/().\s**]*$/;

        if (basicCheck.test(cleanPatternStr)) {
            try {
                // Use Function instead of eval to avoid scope leakage
                let result = new Function(`return ${processedExpr}`)();
                
                // Handle divisions by zero or float precision rounding
                if (result === Infinity || result === -Infinity) {
                    resultDisplay.textContent = 'Error: Div by 0';
                } else if (isNaN(result)) {
                    resultDisplay.textContent = 'Error';
                } else {
                    // Fix floating point issues (e.g. 0.1 + 0.2 = 0.30000000000000004)
                    result = parseFloat(result.toFixed(10));
                    resultDisplay.textContent = result.toString();
                    
                    // Add calculation to log
                    addHistoryItem(expressionToEvaluate, result);
                }
                
                isCalculated = true;
                currentExpression = expressionToEvaluate;
                updateDisplay();
                
            } catch (err) {
                console.error(err);
                resultDisplay.textContent = 'Error';
                isCalculated = true;
            }
        } else {
            resultDisplay.textContent = 'Invalid Input';
            isCalculated = true;
        }
    }

    // --- 7. Event Listeners ---
    
    // Keypad Click Listeners
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            playClickSound();
            
            // Visual feedback transition
            button.classList.add('btn-press');
            setTimeout(() => button.classList.remove('btn-press'), 100);

            const val = button.getAttribute('data-val');
            if (val === 'equals') {
                calculate();
            } else {
                appendValue(val);
            }
        });
    });

    // Desktop Keyboard support
    window.addEventListener('keydown', (e) => {
        let key = e.key;

        // Prevent browser scrolling default actions for spacebar and arrow keys inside calculator window context
        if (['Space', 'ArrowUp', 'ArrowDown'].includes(e.code) && document.activeElement === body) {
            e.preventDefault();
        }

        // Map physical key to data-val logic
        let buttonToHighlight = null;

        if (key >= '0' && key <= '9') {
            appendValue(key);
            buttonToHighlight = Array.from(buttons).find(b => b.getAttribute('data-val') === key);
        } else if (key === '.') {
            appendValue('decimal');
            buttonToHighlight = Array.from(buttons).find(b => b.getAttribute('data-val') === 'decimal');
        } else if (key === '+') {
            appendValue('add');
            buttonToHighlight = Array.from(buttons).find(b => b.getAttribute('data-val') === 'add');
        } else if (key === '-') {
            appendValue('subtract');
            buttonToHighlight = Array.from(buttons).find(b => b.getAttribute('data-val') === 'subtract');
        } else if (key === '*') {
            appendValue('multiply');
            buttonToHighlight = Array.from(buttons).find(b => b.getAttribute('data-val') === 'multiply');
        } else if (key === '/') {
            e.preventDefault();
            appendValue('divide');
            buttonToHighlight = Array.from(buttons).find(b => b.getAttribute('data-val') === 'divide');
        } else if (key === '%') {
            appendValue('percent');
            buttonToHighlight = Array.from(buttons).find(b => b.getAttribute('data-val') === 'percent');
        } else if (key === 'Enter' || key === '=') {
            e.preventDefault();
            calculate();
            buttonToHighlight = document.getElementById('btn-equals');
        } else if (key === 'Backspace') {
            appendValue('backspace');
            buttonToHighlight = document.getElementById('btn-backspace');
        } else if (key === 'Escape') {
            appendValue('clear');
            buttonToHighlight = document.getElementById('btn-clear');
        } else if (key === '(') {
            appendValue('open-paren');
            buttonToHighlight = Array.from(buttons).find(b => b.getAttribute('data-val') === 'open-paren');
        } else if (key === ')') {
            appendValue('close-paren');
            buttonToHighlight = Array.from(buttons).find(b => b.getAttribute('data-val') === 'close-paren');
        } else if (key.toLowerCase() === 'c') {
            appendValue('clear');
            buttonToHighlight = document.getElementById('btn-clear');
        }

        // Trigger visual button press feedback
        if (buttonToHighlight) {
            playClickSound();
            buttonToHighlight.classList.add('btn-press');
            setTimeout(() => buttonToHighlight.classList.remove('btn-press'), 100);
        }
    });

    // --- 8. Initialization ---
    initTheme();
    renderHistory();
});
