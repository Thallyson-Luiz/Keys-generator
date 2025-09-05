// Password Generator Class
class PasswordGenerator {
    constructor() {
        // Character sets
        this.CHARSETS = {
            lowercase: 'abcdefghijklmnopqrstuvwxyz',
            uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
            numbers: '0123456789',
            symbols: '!@#$%^&*()_+-=[]{}|;:,.<>?'
        };
        
        this.initializeElements();
        this.bindEvents();
        this.setupInitialState();
    }

    initializeElements() {
        // Main elements
        this.passwordTypeSelect = document.getElementById('passwordType');
        this.passwordLengthSlider = document.getElementById('passwordLength');
        this.lengthValueSpan = document.getElementById('lengthValue');
        this.generateBtn = document.getElementById('generateBtn');
        this.passwordResult = document.getElementById('passwordResult');
        this.generatedPasswordInput = document.getElementById('generatedPassword');
        this.copyBtn = document.getElementById('copyBtn');
        this.strengthBar = document.getElementById('strengthBar');
        this.strengthText = document.getElementById('strengthText');
        this.passwordLengthInfo = document.getElementById('passwordLengthInfo');
        this.passwordEntropy = document.getElementById('passwordEntropy');

        // Theme toggle
        this.themeToggle = document.getElementById('themeToggle');
        this.themeIcon = this.themeToggle?.querySelector('i');

        // Option panels
        this.customOptions = document.getElementById('customOptions');
        this.alphabeticOptions = document.getElementById('alphabeticOptions');
        this.pinOptions = document.getElementById('pinOptions');
        this.passphraseOptions = document.getElementById('passphraseOptions');

        // Custom checkboxes
        this.includeLowercase = document.getElementById('includeLowercase');
        this.includeUppercase = document.getElementById('includeUppercase');
        this.includeNumbers = document.getElementById('includeNumbers');
        this.includeSymbols = document.getElementById('includeSymbols');

        // Passphrase options
        this.wordCount = document.getElementById('wordCount');
        this.separator = document.getElementById('separator');
        this.includeNumbersInPassphrase = document.getElementById('includeNumbersInPassphrase');

        // Toast
        this.copyToast = document.getElementById('copyToast');

        // Validate critical elements
        this.validateElements();
    }

    validateElements() {
        const criticalElements = [
            'passwordTypeSelect', 'passwordLengthSlider', 'lengthValueSpan',
            'generateBtn', 'passwordResult', 'generatedPasswordInput',
            'copyBtn', 'strengthBar', 'strengthText', 'themeToggle'
        ];

        const missingElements = criticalElements.filter(element => !this[element]);
        
        if (missingElements.length > 0) {
            console.error('Missing critical elements:', missingElements);
            throw new Error(`Missing critical elements: ${missingElements.join(', ')}`);
        }
    }

    bindEvents() {
        // Password type change
        this.passwordTypeSelect.addEventListener('change', () => this.handlePasswordTypeChange());
        
        // Length slider
        this.passwordLengthSlider.addEventListener('input', () => this.updateLengthDisplay());
        this.passwordLengthSlider.addEventListener('change', () => this.updateLengthDisplay());
        
        // Generate button
        this.generateBtn.addEventListener('click', () => this.generatePassword());
        
        // Copy button
        this.copyBtn.addEventListener('click', () => this.copyPassword());
        
        // Theme toggle
        this.themeToggle.addEventListener('click', () => this.toggleTheme());
        
        // System theme change listener
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
            // Only apply system preference if user hasn't manually set a preference
            if (!localStorage.getItem('theme')) {
                this.setTheme(e.matches ? 'dark' : 'light');
            }
        });
        
        // PIN length change
        document.querySelectorAll('input[name="pinLength"]').forEach(radio => {
            radio.addEventListener('change', () => this.handlePinLengthChange());
        });
    }

    setupInitialState() {
        // Ensure elements are loaded before initializing
        setTimeout(() => {
            this.initializeTheme();
            this.updateLengthDisplay();
            this.handlePasswordTypeChange();
        }, 100);
    }

    initializeTheme() {
        // Check for saved theme preference, otherwise use system preference
        const savedTheme = localStorage.getItem('theme');
        
        if (savedTheme) {
            this.setTheme(savedTheme);
        } else {
            // Use system preference
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            this.setTheme(prefersDark ? 'dark' : 'light');
        }
    }

    toggleTheme() {
        const currentTheme = document.body.classList.contains('dark-theme') ? 'dark' : 'light';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        this.setTheme(newTheme);
    }

    setTheme(theme) {
        if (theme === 'dark') {
            document.body.classList.add('dark-theme');
            this.themeIcon.className = 'fas fa-moon';
            localStorage.setItem('theme', 'dark');
        } else {
            document.body.classList.remove('dark-theme');
            this.themeIcon.className = 'fas fa-sun';
            localStorage.setItem('theme', 'light');
        }
    }

    handlePasswordTypeChange() {
        const type = this.passwordTypeSelect.value;
        
        // Hide all option panels
        this.customOptions.classList.add('d-none');
        this.alphabeticOptions.classList.add('d-none');
        this.pinOptions.classList.add('d-none');
        this.passphraseOptions.classList.add('d-none');

        // Password type configurations
        const typeConfigs = {
            'custom': { panel: this.customOptions, min: 4, max: 128, value: 12 },
            'numeric': { panel: null, min: 4, max: 32, value: 8 },
            'alphabetic-simple': { panel: this.alphabeticOptions, min: 4, max: 32, value: 8 },
            'alphanumeric': { panel: null, min: 4, max: 32, value: 12 },
            'with-symbols': { panel: null, min: 6, max: 32, value: 12 },
            'complex-rules': { panel: null, min: 8, max: 32, value: 12 },
            'readable': { panel: null, min: 6, max: 20, value: 10 },
            'passphrase': { panel: this.passphraseOptions, min: 4, max: 20, value: 8 },
            'pin': { panel: this.pinOptions, min: 4, max: 8, value: 4 },
            'wifi-style': { panel: null, min: 12, max: 32, value: 16 }
        };

        const config = typeConfigs[type];
        if (config) {
            if (config.panel) {
                config.panel.classList.remove('d-none');
            }
            this.passwordLengthSlider.min = config.min;
            this.passwordLengthSlider.max = config.max;
            this.passwordLengthSlider.value = config.value;
        }
        
        this.updateLengthDisplay();
    }

    handlePinLengthChange() {
        const selectedPin = document.querySelector('input[name="pinLength"]:checked');
        if (selectedPin) {
            this.passwordLengthSlider.value = selectedPin.value;
            this.updateLengthDisplay();
        }
    }

    updateLengthDisplay() {
        if (this.lengthValueSpan && this.passwordLengthSlider) {
            this.lengthValueSpan.textContent = this.passwordLengthSlider.value;
        }
    }

    generatePassword() {
        const type = this.passwordTypeSelect.value;
        const length = parseInt(this.passwordLengthSlider.value);
        
        this.generateBtn.classList.add('loading');
        
        // Password generation methods mapping
        const generators = {
            'numeric': () => this.generateNumeric(length),
            'alphabetic-simple': () => this.generateAlphabeticSimple(length),
            'alphanumeric': () => this.generateAlphanumeric(length),
            'with-symbols': () => this.generateWithSymbols(length),
            'complex-rules': () => this.generateComplexRules(length),
            'readable': () => this.generateReadable(length),
            'passphrase': () => this.generatePassphrase(),
            'custom': () => this.generateCustom(length),
            'pin': () => this.generatePin(length),
            'wifi-style': () => this.generateWifiStyle(length)
        };
        
        // Simulate processing time for better UX
        setTimeout(() => {
            const generator = generators[type];
            const password = generator ? generator() : '';
            
            this.displayPassword(password);
            this.generateBtn.classList.remove('loading');
        }, 300);
    }

    generateNumeric(length) {
        return this.getRandomString(this.CHARSETS.numbers, length);
    }

    generateAlphabeticSimple(length) {
        const alphabeticType = document.querySelector('input[name="alphabeticType"]:checked').value;
        const chars = alphabeticType === 'lowercase' ? this.CHARSETS.lowercase : this.CHARSETS.uppercase;
        return this.getRandomString(chars, length);
    }

    generateAlphanumeric(length) {
        const chars = this.CHARSETS.lowercase + this.CHARSETS.uppercase + this.CHARSETS.numbers;
        return this.getRandomString(chars, length);
    }

    generateWithSymbols(length) {
        const chars = this.CHARSETS.lowercase + this.CHARSETS.uppercase + this.CHARSETS.numbers + this.CHARSETS.symbols;
        return this.getRandomString(chars, length);
    }

    generateComplexRules(length) {
        // Ensure at least one character from each category
        let password = '';
        password += this.getRandomChar(this.CHARSETS.lowercase);
        password += this.getRandomChar(this.CHARSETS.uppercase);
        password += this.getRandomChar(this.CHARSETS.numbers);
        password += this.getRandomChar(this.CHARSETS.symbols);
        
        // Fill the rest randomly
        const allChars = this.CHARSETS.lowercase + this.CHARSETS.uppercase + this.CHARSETS.numbers + this.CHARSETS.symbols;
        for (let i = 4; i < length; i++) {
            password += this.getRandomChar(allChars);
        }
        
        return this.shuffleString(password);
    }

    generateReadable(length) {
        const syllables = [
            'ba', 'be', 'bi', 'bo', 'bu', 'ca', 'ce', 'ci', 'co', 'cu',
            'da', 'de', 'di', 'do', 'du', 'fa', 'fe', 'fi', 'fo', 'fu',
            'ga', 'ge', 'gi', 'go', 'gu', 'ha', 'he', 'hi', 'ho', 'hu',
            'ja', 'je', 'ji', 'jo', 'ju', 'ka', 'ke', 'ki', 'ko', 'ku',
            'la', 'le', 'li', 'lo', 'lu', 'ma', 'me', 'mi', 'mo', 'mu',
            'na', 'ne', 'ni', 'no', 'nu', 'pa', 'pe', 'pi', 'po', 'pu',
            'ra', 're', 'ri', 'ro', 'ru', 'sa', 'se', 'si', 'so', 'su',
            'ta', 'te', 'ti', 'to', 'tu', 'va', 've', 'vi', 'vo', 'vu',
            'wa', 'we', 'wi', 'wo', 'wu', 'xa', 'xe', 'xi', 'xo', 'xu',
            'ya', 'ye', 'yi', 'yo', 'yu', 'za', 'ze', 'zi', 'zo', 'zu'
        ];
        
        let password = '';
        const syllableCount = Math.ceil(length / 2);
        
        for (let i = 0; i < syllableCount; i++) {
            password += syllables[Math.floor(Math.random() * syllables.length)];
        }
        
        // Add some numbers randomly
        const numCount = Math.floor(length * 0.2);
        for (let i = 0; i < numCount; i++) {
            const pos = Math.floor(Math.random() * password.length);
            password = password.slice(0, pos) + this.getRandomChar(this.CHARSETS.numbers) + password.slice(pos);
        }
        
        return password.slice(0, length);
    }

    generatePassphrase() {
        const words = [
            'casa', 'gato', 'livro', 'sol', 'lua', 'mar', 'flor', 'arvore',
            'cachorro', 'passaro', 'peixe', 'elefante', 'leao', 'tigre',
            'montanha', 'rio', 'oceano', 'floresta', 'deserto', 'neve',
            'chuva', 'vento', 'fogo', 'agua', 'terra', 'ceu', 'estrela',
            'planeta', 'universo', 'galaxia', 'cometa', 'meteoro',
            'computador', 'telefone', 'carro', 'bicicleta', 'aviao',
            'navio', 'trem', 'onibus', 'moto', 'caminhao'
        ];
        
        const wordCount = parseInt(this.wordCount.value);
        const separator = this.separator.value;
        const includeNumbers = this.includeNumbersInPassphrase.checked;
        
        let passphrase = '';
        for (let i = 0; i < wordCount; i++) {
            if (i > 0) passphrase += separator;
            passphrase += words[Math.floor(Math.random() * words.length)];
        }
        
        if (includeNumbers) {
            const numCount = Math.floor(Math.random() * 3) + 1;
            for (let i = 0; i < numCount; i++) {
                passphrase += this.getRandomChar(this.CHARSETS.numbers);
            }
        }
        
        return passphrase;
    }

    generateCustom(length) {
        let chars = '';
        
        if (this.includeLowercase.checked) chars += this.CHARSETS.lowercase;
        if (this.includeUppercase.checked) chars += this.CHARSETS.uppercase;
        if (this.includeNumbers.checked) chars += this.CHARSETS.numbers;
        if (this.includeSymbols.checked) chars += this.CHARSETS.symbols;
        
        if (chars === '') {
            chars = this.CHARSETS.lowercase + this.CHARSETS.uppercase + this.CHARSETS.numbers;
        }
        
        return this.getRandomString(chars, length);
    }

    generatePin(length) {
        return this.generateNumeric(length);
    }

    generateWifiStyle(length) {
        // Ensure at least 3 characters from each category for WiFi style
        let password = '';
        password += this.getRandomString(this.CHARSETS.lowercase, 3);
        password += this.getRandomString(this.CHARSETS.uppercase, 3);
        password += this.getRandomString(this.CHARSETS.numbers, 3);
        password += this.getRandomString(this.CHARSETS.symbols, 3);
        
        // Fill the rest randomly
        const allChars = this.CHARSETS.lowercase + this.CHARSETS.uppercase + this.CHARSETS.numbers + this.CHARSETS.symbols;
        for (let i = 12; i < length; i++) {
            password += this.getRandomChar(allChars);
        }
        
        return this.shuffleString(password);
    }

    getRandomString(chars, length) {
        let result = '';
        for (let i = 0; i < length; i++) {
            result += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return result;
    }

    getRandomChar(chars) {
        return chars.charAt(Math.floor(Math.random() * chars.length));
    }

    shuffleString(str) {
        const array = str.split('');
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array.join('');
    }

    displayPassword(password) {
        this.generatedPasswordInput.value = password;
        this.passwordResult.classList.remove('d-none');
        this.passwordResult.classList.add('show');
        
        // Update password info
        this.passwordLengthInfo.textContent = password.length;
        this.passwordEntropy.textContent = this.calculateEntropy(password) + ' bits';
        
        // Update strength indicator
        this.updateStrengthIndicator(password);
        
        // Scroll to result
        this.passwordResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    calculateEntropy(password) {
        let charsetSize = 0;
        const hasLowercase = /[a-z]/.test(password);
        const hasUppercase = /[A-Z]/.test(password);
        const hasNumbers = /[0-9]/.test(password);
        const hasSymbols = /[^a-zA-Z0-9]/.test(password);
        
        if (hasLowercase) charsetSize += 26;
        if (hasUppercase) charsetSize += 26;
        if (hasNumbers) charsetSize += 10;
        if (hasSymbols) charsetSize += 32; // Approximate symbol count
        
        return Math.round(password.length * Math.log2(charsetSize));
    }

    updateStrengthIndicator(password) {
        const entropy = this.calculateEntropy(password);
        const length = password.length;
        
        let strength = 0;
        let strengthText = '';
        let strengthClass = '';
        
        // Calculate strength based on entropy and length
        if (entropy < 30 || length < 6) {
            strength = 20;
            strengthText = 'Muito Fraca';
            strengthClass = 'strength-weak';
        } else if (entropy < 50 || length < 8) {
            strength = 40;
            strengthText = 'Fraca';
            strengthClass = 'strength-fair';
        } else if (entropy < 70 || length < 12) {
            strength = 60;
            strengthText = 'Boa';
            strengthClass = 'strength-good';
        } else if (entropy < 90 || length < 16) {
            strength = 80;
            strengthText = 'Forte';
            strengthClass = 'strength-strong';
        } else {
            strength = 100;
            strengthText = 'Muito Forte';
            strengthClass = 'strength-very-strong';
        }
        
        this.strengthBar.style.width = strength + '%';
        this.strengthBar.className = 'progress-bar ' + strengthClass;
        this.strengthText.textContent = strengthText;
    }

    async copyPassword() {
        const password = this.generatedPasswordInput.value;
        
        if (!password) {
            console.warn('No password to copy');
            return;
        }
        
        try {
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(password);
            } else {
                // Fallback for older browsers or non-secure contexts
                this.generatedPasswordInput.select();
                document.execCommand('copy');
            }
            this.showToast();
        } catch (err) {
            console.error('Failed to copy password:', err);
            // Still show toast for user feedback
            this.showToast();
        }
    }

    showToast() {
        const toast = new bootstrap.Toast(this.copyToast);
        toast.show();
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    try {
        new PasswordGenerator();
    } catch (error) {
        console.error('Failed to initialize PasswordGenerator:', error);
        // Show user-friendly error message
        const errorDiv = document.createElement('div');
        errorDiv.className = 'alert alert-danger m-3';
        errorDiv.innerHTML = `
            <h4>Erro de Inicialização</h4>
            <p>Ocorreu um erro ao carregar o gerador de senhas. Por favor, recarregue a página.</p>
            <button class="btn btn-outline-danger btn-sm" onclick="location.reload()">Recarregar Página</button>
        `;
        document.body.insertBefore(errorDiv, document.body.firstChild);
    }
});
