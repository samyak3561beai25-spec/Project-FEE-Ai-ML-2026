
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href"))
            .scrollIntoView({ behavior: "smooth" });
    });
});



document.getElementById("search").addEventListener("input", function() {
    let val = this.value.toLowerCase();

    document.querySelectorAll(".card").forEach(card => {
        let city = card.dataset.city;
        card.style.display = city.includes(val) ? "block" : "none";
    });
});



const prices = {
    paris: { flights: 20000, hotel: 5000, food: 2000, activities: 10000 },
    tokyo: { flights: 25000, hotel: 4500, food: 2500, activities: 13500 },
    newyork: { flights: 30000, hotel: 5500, food: 3000, activities: 17500 },
    thailand: { flights: 18000, hotel: 3000, food: 1500, activities: 8000 },
    italy: { flights: 24000, hotel: 4800, food: 2400, activities: 12000 }
};



document.getElementById("destinationSelect").addEventListener("change", function() {
    let data = prices[this.value];

    if (!data) return;

    flights.value = data.flights;
    hotel.value = data.hotel;
    food.value = data.food;
    activities.value = data.activities;
});



function calculateBudget() {
    let total =
        (+flights.value || 0) +
        (+hotel.value || 0) +
        (+food.value || 0) +
        (+activities.value || 0);

    document.getElementById("totalBudget").innerText =
        "Total Budget: ₹" + total;
}



function addTask() {
    let input = document.getElementById("taskInput");

    if (!input.value) return;

    let li = document.createElement("li");
    li.innerText = input.value;

    li.onclick = () => {
        li.style.textDecoration = "line-through";
        updateProgress();
    };

    taskList.appendChild(li);
    input.value = "";

    updateProgress();
}



function updateProgress() {
    let tasks = document.querySelectorAll("#taskList li");
    let done = document.querySelectorAll("#taskList li[style*='line-through']");

    let percent = tasks.length ? (done.length / tasks.length) * 100 : 0;

    document.getElementById("progressBar").style.width = percent + "%";
}



document.querySelectorAll(".fav").forEach(btn => {
    btn.onclick = () => showToast("Added to favorites ⭐");
});



function showToast(msg) {
    let t = document.getElementById("toast");
    t.innerText = msg;
    t.style.opacity = 1;

    setTimeout(() => t.style.opacity = 0, 2000);
}



function saveItinerary() {
    let tasks = [];
    document.querySelectorAll("#taskList li").forEach(li => {
        tasks.push(li.innerText);
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
    showToast("Trip Saved!");
}



function toggleDarkMode() {
    document.body.classList.toggle("dark");
}