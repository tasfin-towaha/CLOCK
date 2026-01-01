const hrsElm = document.getElementById("hrs");
const minElm = document.getElementById("min");
const secElm = document.getElementById("sec");

setInterval(() => {
  let currentTime = new Date();

  hrsElm.innerText =
    (currentTime.getHours() < 10 ? "0" : "") + currentTime.getHours();
  minElm.innerHTML =
    (currentTime.getMinutes() < 10 ? "0" : "") + currentTime.getMinutes();
  secElm.innerHTML =
    (currentTime.getSeconds() < 10 ? "0" : "") + currentTime.getSeconds();
});
