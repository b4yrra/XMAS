const snowContainer = document.getElementById("snowContainer");
const snowflakeCount = 100;

for (let i = 0; i < snowflakeCount; i++) {
  const snowflake = document.createElement("div");
  snowflake.className = "snowflake";
  snowflake.innerHTML = "❄";
  snowflake.style.left = Math.random() * 100 + "%";
  snowflake.style.animationDuration = Math.random() * 3 + 2 + "s";
  snowflake.style.animationDelay = Math.random() * 5 + "s";
  snowflake.style.fontSize = Math.random() * 10 + 10 + "px";
  snowflake.style.opacity = Math.random() * 0.6 + 0.4;
  snowContainer.appendChild(snowflake);
}

const showChristmasPage = () => {
  document.getElementById("homePage").classList.add("hidden");
  setTimeout(() => {
    document.getElementById("homePage").style.display = "none";
    document.getElementById("christmasPage").classList.add("visible");
  }, 500);
};

setInterval(createSnowflake, 300);

const wiggle = (element) => {
  element.style.animation = "none";
  setTimeout(() => {
    element.style.animation = "fadeIn 0.5s ease-out";
  }, 10);
};
