let btn = document.querySelector("button");
let color = document.querySelector("#color");
let h1 = document.querySelector("#realh1");

let grow = 0;

btn.addEventListener("click", function () {
  btn.style.pointerEvents = "none";
  let r = Math.floor(Math.random() * 101);
  let interval = setInterval(function () {
    grow++;
    color.style.width = grow + "%";
    h1.textContent = grow + "%";
  }, r);

  setTimeout(function () {
    clearInterval(interval);
    btn.style.opacity = 0.5;
    btn.textContent= "Downloaded"
  }, r * 100);
  console.log(r / 10);
});
