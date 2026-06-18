let time = document.querySelector("#time");

setInterval(() => {
    let date = new Date();

    let hours = date.getHours();
    let minutes = String(date.getMinutes()).padStart(2, "0");
    let seconds = String(date.getSeconds()).padStart(2, "0");

    let ampm = hours >= 12 ? "PM" : "AM";

    hours = hours % 12;
    hours = hours ? hours : 12; 

    hours = String(hours).padStart(2, "0");

    time.innerHTML = `${hours}:${minutes}:${seconds} ${ampm}`;
}, 1000);