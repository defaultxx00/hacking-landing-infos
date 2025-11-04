// Mr. Robot themed WiFi Security Education - Script

document.addEventListener('DOMContentLoaded', function() {
    // Matrix background effect
    createMatrixEffect();
    
    // Terminal typing effect for cards
    initTerminalEffects();
    
    // Brute force simulator
    initBruteForceSimulator();
    
    // WiFi Attack Simulation
    initWifiAttackSimulation();
    
    // Ransomware Simulation
    initRansomwareSimulation();
    
    // Add glitch effects randomly
    setInterval(createRandomGlitch, 5000);
});

function createMatrixEffect() {
    const container = document.createElement('div');
    container.style.position = 'fixed';
    container.style.top = '0';
    container.style.left = '0';
    container.style.width = '100%';
    container.style.height = '100%';
    container.style.pointerEvents = 'none';
    container.style.zIndex = '-1';
    container.style.overflow = 'hidden';
    
    for (let i = 0; i < 25; i++) {
        createMatrixColumn(container);
    }
    
    document.body.appendChild(container);
}

function createMatrixColumn(container) {
    const column = document.createElement('div');
    column.style.position = 'absolute';
    column.style.top = '-100px';
    column.style.left = Math.random() * 100 + 'vw';
    column.style.color = 'rgba(0, 204, 153, ' + (Math.random() * 0.3 + 0.1) + ')';
    column.style.fontSize = (Math.random() * 10 + 10) + 'px';
    column.style.fontFamily = 'Courier New, monospace';
    column.style.whiteSpace = 'nowrap';
    column.style.animation = `matrixFall ${Math.random() * 10 + 5}s linear infinite`;
    column.style.animationDelay = Math.random() * 5 + 's';
    
    const text = Array(30).fill(0).map(() => 
        Math.random() > 0.5 ? '0' : '1'
    ).join('');
    
    column.textContent = text;
    container.appendChild(column);
}

function initTerminalEffects() {
    const cards = document.querySelectorAll('.terminal-card');
    
    cards.forEach(card => {
        const paragraphs = card.querySelectorAll('p');
        
        paragraphs.forEach(p => {
            const originalText = p.textContent;
            p.textContent = '';
            
            let i = 0;
            const typeWriter = setInterval(() => {
                if (i < originalText.length) {
                    p.textContent += originalText.charAt(i);
                    i++;
                } else {
                    clearInterval(typeWriter);
                }
            }, 20);
        });
    });
}

// WiFi Attack Simulation
function initWifiAttackSimulation() {
    const networkOptions = document.querySelectorAll('.network-option');
    const startButton = document.getElementById('start-simulation');
    const attackLine = document.getElementById('attack-line');
    const clientLine = document.getElementById('client-line');
    const routerName = document.getElementById('router-name');
    const attackLog = document.getElementById('attack-log');
    
    let selectedNetwork = null;
    let simulationRunning = false;

    // Network selection
    networkOptions.forEach(option => {
        option.addEventListener('click', function() {
            if (simulationRunning) return;
            
            networkOptions.forEach(opt => opt.classList.remove('active'));
            this.classList.add('active');
            selectedNetwork = this.getAttribute('data-network');
            routerName.textContent = selectedNetwork;
            
            addLogEntry(`[INFO] Rede selecionada: ${selectedNetwork}`);
        });
    });

    // Start simulation
    startButton.addEventListener('click', function() {
        if (!selectedNetwork) {
            addLogEntry('[ERRO] Selecione uma rede primeiro!');
            return;
        }
        
        if (simulationRunning) return;
        
        simulationRunning = true;
        startButton.disabled = true;
        networkOptions.forEach(opt => opt.style.pointerEvents = 'none');
        
        addLogEntry('[INICIANDO] Simulação de ataque WiFi...');
        
        simulateWifiAttack(selectedNetwork);
    });

    function simulateWifiAttack(network) {
        const networkConfig = {
            'Casa_Segura': { security: 'WPA2', strength: 'high', password: 'complexa' },
            'Escritorio_Corp': { security: 'WPA2', strength: 'medium', password: 'media' },
            'Cafe_Publico': { security: 'WEP', strength: 'low', password: 'fraca' },
            'Vizinha_123': { security: 'WPA', strength: 'very-low', password: 'fraca' }
        };

        const config = networkConfig[network];
        
        setTimeout(() => {
            addLogEntry('[SCAN] Varrendo redes disponíveis...');
            addLogEntry(`[ALVO] ${network} (${config.security}) detectada`);
            
            // Start attack line animation
            attackLine.classList.add('active');
            
            setTimeout(() => {
                addLogEntry('[CAPTURA] Iniciando captura de handshake...');
                
                setTimeout(() => {
                    addLogEntry('[HANDSHAKE] Handshake capturado com sucesso!');
                    
                    // Start client line animation
                    clientLine.classList.add('active');
                    
                    setTimeout(() => {
                        addLogEntry('[ANÁLISE] Analisando handshake capturado...');
                        
                        if (config.security === 'WEP') {
                            addLogEntry('[VULNERABILIDADE] WEP detectado - vulnerabilidade crítica');
                            simulateWEPCrack();
                        } else {
                            addLogEntry('[CRIPTOGRAFIA] Iniciando ataque de força bruta...');
                            simulateBruteForceAttack(config);
                        }
                    }, 2000);
                }, 3000);
            }, 2000);
        }, 1000);
    }

    function simulateWEPCrack() {
        setTimeout(() => {
            addLogEntry('[EXPLOIT] Explorando vulnerabilidade RC4...');
            
            setTimeout(() => {
                addLogEntry('[SUCESSO] Chave WEP recuperada: A1:B2:C3:D4:E5');
                addLogEntry('[ACESSO] Conectado à rede com sucesso!');
                finishSimulation(true);
            }, 3000);
        }, 2000);
    }

    function simulateBruteForceAttack(config) {
        const wordlists = {
            'high': ['senha_muito_forte_2024', 'C0mpl3x!P@ssw0rd', 'M#st3rK3y!2024'],
            'medium': ['empresa2024', 'Admin123!', 'Corp@2024'],
            'low': ['cafe123', 'wifi2024', 'publico'],
            'very-low': ['12345678', 'vizinh@', 'minhasenha']
        };

        const attempts = wordlists[config.strength];
        let currentAttempt = 0;

        const attemptInterval = setInterval(() => {
            if (currentAttempt < attempts.length) {
                addLogEntry(`[TENTATIVA] Testando: "${attempts[currentAttempt]}"`);
                currentAttempt++;
            } else {
                clearInterval(attemptInterval);
                
                if (config.strength === 'very-low' || config.strength === 'low') {
                    addLogEntry('[SUCESSO] Senha encontrada! Acesso concedido.');
                    finishSimulation(true);
                } else {
                    addLogEntry('[FALHA] Senha não encontrada. Ataque falhou.');
                    finishSimulation(false);
                }
            }
        }, 1500);
    }

    function finishSimulation(success) {
        setTimeout(() => {
            attackLine.classList.remove('active');
            clientLine.classList.remove('active');
            
            if (success) {
                addLogEntry('[FINALIZADO] Ataque bem-sucedido!');
                addLogEntry('[ALERTA] Esta rede está vulnerável!');
            } else {
                addLogEntry('[FINALIZADO] Ataque falhou - rede segura');
            }
            
            simulationRunning = false;
            startButton.disabled = false;
            networkOptions.forEach(opt => opt.style.pointerEvents = 'auto');
        }, 2000);
    }

    function addLogEntry(message) {
        const logEntry = document.createElement('div');
        logEntry.className = 'log-entry';
        logEntry.textContent = message;
        attackLog.appendChild(logEntry);
        attackLog.scrollTop = attackLog.scrollHeight;
    }
}

// Ransomware Simulation
function initRansomwareSimulation() {
    const simulateButton = document.getElementById('simulate-ransomware');
    const steps = document.querySelectorAll('.step');
    const files = document.querySelectorAll('.file');
    
    let simulationActive = false;

    simulateButton.addEventListener('click', function() {
        if (simulationActive) return;
        
        simulationActive = true;
        simulateButton.disabled = true;
        
        // Reset previous simulation
        steps.forEach(step => step.classList.remove('active'));
        files.forEach(file => file.classList.remove('encrypted'));
        
        simulateRansomwareAttack();
    });

    function simulateRansomwareAttack() {
        // Step 1: Infecção Inicial
        setTimeout(() => {
            steps[0].classList.add('active');
            addRansomwareLog('[FASE 1] Executando payload malicioso...');
            
            // Step 2: Propagação
            setTimeout(() => {
                steps[1].classList.add('active');
                addRansomwareLog('[FASE 2] Explorando vulnerabilidades do sistema...');
                addRansomwareLog('[FASE 2] Elevando privilégios...');
                
                // Step 3: Criptografia
                setTimeout(() => {
                    steps[2].classList.add('active');
                    addRansomwareLog('[FASE 3] Iniciando criptografia de arquivos...');
                    
                    // Encrypt files one by one
                    encryptFilesSequentially();
                    
                }, 3000);
            }, 3000);
        }, 1000);
    }

    function encryptFilesSequentially() {
        let currentFile = 0;
        
        const encryptInterval = setInterval(() => {
            if (currentFile < files.length) {
                files[currentFile].classList.add('encrypted');
                addRansomwareLog(`[CRIPTOGRAFIA] ${files[currentFile].getAttribute('data-file')} -> ENCRYPTED`);
                currentFile++;
            } else {
                clearInterval(encryptInterval);
                
                // Step 4: Resgate
                setTimeout(() => {
                    steps[3].classList.add('active');
                    addRansomwareLog('[FASE 4] Todos os arquivos foram criptografados!');
                    addRansomwareLog('[RESGATE] Seus arquivos foram criptografados!');
                    addRansomwareLog('[RESGATE] Pagamento exigido: 0.5 BTC');
                    addRansomwareLog('[RESGATE] Envie para: bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh');
                    
                    showRansomNote();
                    simulationActive = false;
                    simulateButton.disabled = false;
                }, 2000);
            }
        }, 800);
    }

    function addRansomwareLog(message) {
        // Create a temporary log in the ransomware section
        const ransomwareCard = document.querySelector('.ransomware-simulation').closest('.card');
        let logContainer = ransomwareCard.querySelector('.ransomware-log');
        
        if (!logContainer) {
            logContainer = document.createElement('div');
            logContainer.className = 'attack-log ransomware-log';
            ransomwareCard.querySelector('.ransomware-simulation').appendChild(logContainer);
        }
        
        const logEntry = document.createElement('div');
        logEntry.className = 'log-entry';
        logEntry.textContent = message;
        logContainer.appendChild(logEntry);
        logContainer.scrollTop = logContainer.scrollHeight;
    }

    function showRansomNote() {
        const ransomNote = document.createElement('div');
        ransomNote.className = 'danger-box';
        ransomNote.innerHTML = `
            <h4 style="color: var(--accent); margin-bottom: 1rem;">⚠️ SEUS ARQUIVOS FORAM CRIPTOGRAFADOS! ⚠️</h4>
            <p><strong>O que aconteceu?</strong></p>
            <p>Seus arquivos importantes foram criptografados usando RSA-2048.</p>
            <p><strong>Como recuperar?</strong></p>
            <p>Envie 0.5 Bitcoin para: <code>bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh</code></p>
            <p><strong>Prazo:</strong> 72 horas ou os arquivos serão perdidos permanentemente.</p>
            <p style="margin-top: 1rem; font-size: 0.9rem; color: var(--text-dim);">
                Esta é uma simulação educacional. Nenhum arquivo real foi criptografado.
            </p>
        `;
        
        const ransomwareSection = document.querySelector('.ransomware-simulation');
        ransomwareSection.appendChild(ransomNote);
    }
}

// Brute Force Simulator
function initBruteForceSimulator() {
    const startBtn = document.getElementById('start-attack');
    const resetBtn = document.getElementById('reset-attack');
    const passwordInput = document.getElementById('password-input');
    const output = document.getElementById('attack-output');
    
    let attackInProgress = false;
    let attackInterval;
    
    startBtn.addEventListener('click', function() {
        if (attackInProgress) return;
        
        const password = passwordInput.value.trim();
        if (!password) {
            output.innerHTML = '<span class="comment">// Erro: Nenhuma senha especificada</span>';
            return;
        }
        
        attackInProgress = true;
        startBtn.disabled = true;
        resetBtn.disabled = true;
        
        output.innerHTML = '<span class="info-text">[!] Inicializando ataque de força bruta...</span>\n';
        output.innerHTML += '<span class="info-text">[!] Capturando handshake WPA...</span>\n';
        
        setTimeout(() => {
            output.innerHTML += '<span class="success-text">[√] Handshake capturado com sucesso</span>\n';
            output.innerHTML += '<span class="info-text">[!] Iniciando ataque de dicionário...</span>\n\n';
            
            simulateBruteForce(password, output, () => {
                attackInProgress = false;
                startBtn.disabled = false;
                resetBtn.disabled = false;
            });
        }, 1000);
    });
    
    resetBtn.addEventListener('click', function() {
        if (attackInterval) {
            clearInterval(attackInterval);
        }
        attackInProgress = false;
        startBtn.disabled = false;
        resetBtn.disabled = false;
        output.innerHTML = '<span class="comment">// Aguardando início do ataque...</span>';
        passwordInput.value = '';
    });
}

function simulateBruteForce(password, output, onComplete) {
    let attempts = 0;
    const maxAttempts = 15000;
    const commonPasswords = [
        "123456", "password", "12345678", "qwerty", "123456789",
        "12345", "1234", "111111", "1234567", "dragon",
        "123123", "baseball", "abc123", "football", "monkey",
        "letmein", "696969", "shadow", "master", "666666",
        "admin", "password1", "1234567890", "superman", "iloveyou"
    ];
    
    // Add some fsociety themed passwords
    const fsocietyPasswords = [
        "elliot", "mrrobot", "fsociety", "evilcorp", "hello friend",
        "darlene", "whiterose", "ecorp", "allsafe", "shayla"
    ];
    
    const allPasswords = [...commonPasswords, ...fsocietyPasswords];
    
    attackInterval = setInterval(() => {
        attempts += Math.floor(Math.random() * 100) + 50;
        
        if (attempts >= maxAttempts) {
            clearInterval(attackInterval);
            output.innerHTML += `\n<span class="danger-text">[X] Ataque falhou após ${maxAttempts.toLocaleString()} tentativas</span>\n`;
            output.innerHTML += '<span class="danger-text">[X] Senha não encontrada no dicionário</span>\n';
            onComplete();
            return;
        }
        
        // Check if password is in our list
        if (allPasswords.includes(password.toLowerCase())) {
            clearInterval(attackInterval);
            output.innerHTML += `\n<span class="success-text">[√] SENHA QUEBRADA após ${attempts.toLocaleString()} tentativas!</span>\n`;
            output.innerHTML += `<span class="success-text">[√] Senha: "${password}"</span>\n\n`;
            output.innerHTML += '<span class="warning-text">[!] AVISO: Esta senha é extremamente comum</span>\n';
            output.innerHTML += '<span class="warning-text">[!] Altere imediatamente para proteger sua rede</span>\n';
            onComplete();
            return;
        }
        
        // Show progress
        if (attempts % 1000 === 0) {
            const randomPassword = allPasswords[Math.floor(Math.random() * allPasswords.length)];
            output.innerHTML += `<span class="comment">// Tentando: ${randomPassword}</span>\n`;
            output.scrollTop = output.scrollHeight;
        }
        
        // Update attempts counter
        const progressElement = output.querySelector('.attempts-counter');
        if (!progressElement) {
            output.innerHTML += `<span class="attempts-counter info-text">[!] Tentativas: ${attempts.toLocaleString()}/${maxAttempts.toLocaleString()}</span>\n`;
        } else {
            progressElement.textContent = `[!] Tentativas: ${attempts.toLocaleString()}/${maxAttempts.toLocaleString()}`;
        }
        
        output.scrollTop = output.scrollHeight;
    }, 50);
}

function createRandomGlitch() {
    const elements = document.querySelectorAll('h1, h2, h3, .card');
    if (elements.length === 0) return;
    
    const randomElement = elements[Math.floor(Math.random() * elements.length)];
    
    randomElement.style.transform = 'translateX(' + (Math.random() * 10 - 5) + 'px)';
    randomElement.style.opacity = '0.9';
    
    setTimeout(() => {
        randomElement.style.transform = 'translateX(0)';
        randomElement.style.opacity = '1';
    }, 100);
}

// Add CSS for matrix falling animation
const style = document.createElement('style');
style.textContent = `
    @keyframes matrixFall {
        0% {
            transform: translateY(-100px);
            opacity: 0;
        }
        10% {
            opacity: 1;
        }
        90% {
            opacity: 1;
        }
        100% {
            transform: translateY(100vh);
            opacity: 0;
        }
    }
    
    @keyframes dataFlow {
        0% { width: 0; left: 0; }
        50% { width: 100%; left: 0; }
        100% { width: 0; left: 100%; }
    }
    
    .ransomware-log {
        margin-top: 1rem;
        max-height: 200px;
    }
`;
document.head.appendChild(style);