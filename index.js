let firstOperand = '';
let secondOperand = '';
let currentOperator = '';
let shouldResetScreen = false;
let result;

const myDisplay = document.getElementById("myDisplay");

const btnOne = document.getElementById("btnOne");
const btnTwo = document.getElementById("btnTwo");
const btnThree = document.getElementById("btnThree");
const btnFour = document.getElementById("btnFour");
const btnFive = document.getElementById("btnFive");
const btnSix = document.getElementById("btnSix");
const btnSeven = document.getElementById("btnSeven");
const btnEight = document.getElementById("btnEight");
const btnNine = document.getElementById("btnNine");

const addBtn = document.getElementById("addBtn");
const subtractBtn = document.getElementById("subtractBtn");
const multiplyBtn = document.getElementById("multiplyBtn");
const divideBtn = document.getElementById("divisionBtn");
const equalsBtn = document.getElementById("equalsBtn");
const clearBtn = document.getElementById("clearBtn");

const numberBtns = document.querySelectorAll(".numberBtn");
numberBtns.forEach(number => {
    number.addEventListener('click', () => {
        if (shouldResetScreen === true) {
            myDisplay.textContent = '0';
            shouldResetScreen = false;
        }

        if (myDisplay.textContent === '0') {
            myDisplay.textContent = number.textContent;
        } else {
            myDisplay.textContent += number.textContent;
        }
    });  
});

const operatorBtns = document.querySelectorAll('.operator');
operatorBtns.forEach(operator => {
    operator.addEventListener('click', ()=>{
        firstOperand = Number(myDisplay.textContent);
        currentOperator = operator.textContent;
        shouldResetScreen = true;
    });
});

clearBtn.addEventListener('click', () => {
    myDisplay.textContent = '0';
    firstOperand = '';
    secondOperand = '';
    currentOperator = '';
});

equalsBtn.addEventListener('click', () => {
    secondOperand = Number(myDisplay.textContent);
    if (currentOperator === '+') {
        result = firstOperand + secondOperand;
    } else if (currentOperator === '-') {
        result = firstOperand - secondOperand;
    } else if (currentOperator === 'x') {
        result = firstOperand * secondOperand;
    } else if (currentOperator === '/') {
        result = firstOperand / secondOperand;
    }
    myDisplay.textContent = result;
});