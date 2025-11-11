function updateClock() {
   const time = document.getElementById("time")
   const date = document.getElementById("date")

   const now = new Date();
   let hours = now.getHours() % 12 || 12;
   hours = hours.toString().padStart(2, "0");
   const minutes = now.getMinutes().toString().padStart(2, "0");
   const seconds = now.getSeconds().toString().padStart(2, "0")
   const ampm = now.getHours() >= 12 ? "PM" : "AM"

   const options = {
    weekday : "long",
    year: "numeric",
    month: "long",
    day: "numeric"
   }

   const dateString = now.toLocaleDateString(undefined, options)

   time.textContent = `${hours} : ${minutes} : ${seconds} ${ampm}`

   date.textContent = dateString

}


setInterval(updateClock, 1000)

updateClock()