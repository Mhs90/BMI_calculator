const heightEl = document.querySelector(".height");
const weightEl = document.querySelector(".weight");
const answerEl = document.querySelector(".answer");
const btn = calculateBtnEl = document.querySelector(".calculateBtn");
const conditionEl = document.querySelector(".condition");

const clickHandler = (e) => {
    e.preventDefault()
    const height = Number(heightEl.value) / 100;
    const weight = Number(weightEl.value);
    const answer = weight / (height ** 2);
    answerEl.value = answer;
    conditionEl.textContent = answer < 18.5 ? 'Under Weight' : answer > 25 ? 'Obesity' : 'Normal Weight';
}

btn.addEventListener("click", clickHandler);