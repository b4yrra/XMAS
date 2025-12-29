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
