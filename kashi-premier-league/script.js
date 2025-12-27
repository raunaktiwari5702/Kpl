// COUNTDOWN TIMER
const targetDate = new Date("January 1, 2026 00:00:00").getTime();

setInterval(() => {
    const now = new Date().getTime();
    const diff = targetDate - now;

    document.getElementById("days").innerText = Math.floor(diff / (1000 * 60 * 60 * 24));
    document.getElementById("hours").innerText = Math.floor((diff / (1000 * 60 * 60)) % 24);
    document.getElementById("minutes").innerText = Math.floor((diff / (1000 * 60)) % 60);
    document.getElementById("seconds").innerText = Math.floor((diff / 1000) % 60);
}, 1000);

// REGISTRATION FORM SAVE
document.getElementById("registrationForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const formData = {
        name: this[0].value,
        owner: this[1].value,
        mobile: this[2].value,
        email: this[3].value,
        category: this[4].value
    };

    let registrations = JSON.parse(localStorage.getItem("kplRegistrations")) || [];
    registrations.push(formData);
    localStorage.setItem("kplRegistrations", JSON.stringify(registrations));

    alert("Registration Successful!");
    this.reset();
});
