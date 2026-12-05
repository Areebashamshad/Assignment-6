
const days = document.querySelectorAll(".day");

const saveBtn = document.getElementById("saveBtn");
const noThanks = document.getElementById("noThanks");
const message = document.getElementById("message");


days.forEach(day => {

    day.addEventListener("click", () => {
        day.classList.toggle("active");
    });

});

saveBtn.addEventListener("click", () => {

    const hour = document.getElementById("hour").value;
    const minute = document.getElementById("minute").value;
    const ampm = document.getElementById("ampm").value;

    const selectedDays = [];

    days.forEach(day => {
        if (day.classList.contains("active")) {
            selectedDays.push(day.dataset.day);
        }
    });

    if (selectedDays.length === 0) {
        message.textContent = "Please select at least one day!";
        return;
    }

    const schedule = {
        time: `${hour}:${minute} ${ampm}`,
        days: selectedDays
    };

    
    localStorage.setItem(
        "meditationSchedule",
        JSON.stringify(schedule)
    );

    message.textContent =
        `Saved Succesfully!: ${schedule.time}`;

    console.log("Saved Schedule:", schedule);

});


noThanks.addEventListener("click", () => {

    document.querySelector(".card").innerHTML = `
        <h2>Maybe Next Time!</h2>
        <p class="description">
            You can set your meditation schedule.
        </p>
    `;

});
