const template = document.createElement('template');
template.innerHTML = `
    <style>
        .container {
            text-align: center;
            background-color: var(--container-bg);
            padding: 40px;
            border-radius: 10px;
            box-shadow: 0 4px 8px var(--container-shadow);
            transition: background-color 0.3s, box-shadow 0.3s;
        }

        h1 {
            color: var(--text-color);
            margin-bottom: 20px;
            transition: color 0.3s;
        }

        button {
            background-color: var(--button-bg);
            color: var(--button-text);
            padding: 15px 32px;
            text-align: center;
            text-decoration: none;
            display: inline-block;
            font-size: 16px;
            margin: 4px 2px;
            cursor: pointer;
            border: none;
            border-radius: 5px;
            transition: background-color 0.3s, color 0.3s;
        }

        button:hover {
            background-color: var(--button-hover);
        }

        .numbers-container {
            margin-top: 20px;
            display: flex;
            justify-content: center;
            gap: 10px;
        }

        .number {
            width: 50px;
            height: 50px;
            background-color: var(--number-bg);
            border-radius: 50%;
            display: flex;
            justify-content: center;
            align-items: center;
            font-size: 24px;
            font-weight: bold;
            color: var(--number-text);
            transition: background-color 0.3s, color 0.3s;
        }
    </style>
    <div class="container">
        <h1>Toto Random Number Generator</h1>
        <button id="generateBtn">Generate Numbers</button>
        <div class="numbers-container"></div>
    </div>
`;

class TotoGenerator extends HTMLElement {
    constructor() {
        super();
        const shadowRoot = this.attachShadow({ mode: 'open' });
        shadowRoot.appendChild(template.content.cloneNode(true));

        this.generateBtn = shadowRoot.querySelector('#generateBtn');
        this.numbersContainer = shadowRoot.querySelector('.numbers-container');

        this.generateBtn.addEventListener('click', () => this.generateNumbers());
    }

    generateNumbers() {
        this.numbersContainer.innerHTML = '';
        const numbers = new Set();
        while (numbers.size < 6) {
            numbers.add(Math.floor(Math.random() * 49) + 1);
        }
        const sortedNumbers = Array.from(numbers).sort((a, b) => a - b);
        sortedNumbers.forEach(number => {
            const numberDiv = document.createElement('div');
            numberDiv.classList.add('number');
            numberDiv.textContent = number;
            this.numbersContainer.appendChild(numberDiv);
        });
    }
}

customElements.define('toto-generator', TotoGenerator);

// Theme Toggle Logic
const toggleSwitch = document.querySelector('.theme-switch input[type="checkbox"]');
const currentTheme = localStorage.getItem('theme');

if (currentTheme) {
    document.body.classList.add(currentTheme);

    if (currentTheme === 'dark-theme') {
        toggleSwitch.checked = true;
    }
}

function switchTheme(e) {
    if (e.target.checked) {
        document.body.classList.add('dark-theme');
        localStorage.setItem('theme', 'dark-theme');
    } else {
        document.body.classList.remove('dark-theme');
        localStorage.setItem('theme', 'light-theme');
    }
}

toggleSwitch.addEventListener('change', switchTheme, false);