// TASK1
const containsOnlyDigits = (str) => /^\d+$/.test(str);

const input1 = document.getElementById('input1');
const checkBtn = document.getElementById('checkBtn');
const result1 = document.getElementById('result1');

checkBtn.addEventListener('click', () => {
    const value = input1.value;
    result1.textContent = containsOnlyDigits(value)
        ? "Строка состоит только из цифр"
        : "Строка содержит другие символы";
});



// TASK2

let sec = 1;
setInterval(() => {
    console.log(`Прошла секунда // ${sec++}`);
}, 1000);



// TASK3

const counter3 = document.getElementById('counter3');
let i = 1;
const interval3 = setInterval(() => {
    counter3.textContent = i;
    if (i === 10) clearInterval(interval3);
    i++;
}, 1000);



// TASK4

const box = document.getElementById('box');
box.addEventListener('click', () => {
    box.classList.toggle('active');
});

