const btnHome = document.querySelector(".btnHome");
const btnHabit = document.querySelector(".btnHabit");
const btnGoal = document.querySelector(".btnGoal");
const btnProgrets = document.querySelector(".btnProgreso");

btnHome.addEventListener("click", () => {
  btnHome.classList.add("active");
  btnHabit.classList.remove("active");
  btnGoal.classList.remove("active");
  btnProgrets.classList.remove("active");
});
