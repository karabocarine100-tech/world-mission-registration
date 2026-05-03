const form = document.getElementById("form");
const message = document.getElementById("message");
const submitBtn = form.querySelector("button[type='submit']");

let editIndex = null;

function getData() {
    return JSON.parse(localStorage.getItem("data")) || [];
}

function saveData(data) {
    localStorage.setItem("data", JSON.stringify(data));
}

// On page load: check if we came from Participants with an edit request
window.addEventListener("DOMContentLoaded", function () {
    const stored = localStorage.getItem("editIndex");
    if (stored === null) return;

    editIndex = parseInt(stored);
    localStorage.removeItem("editIndex");

    const user = getData()[editIndex];
    if (!user) return;

    document.getElementById("name").value = user.name || "";
    document.getElementById("email").value = user.email || "";
    document.getElementById("phone").value = user.phone || "";
    document.getElementById("country").value = user.country || "";
    document.getElementById("type").value = user.type || "";
    document.getElementById("requests").value = user.requests || "";

    if (user.gender) {
        const radio = document.querySelector(`input[name='gender'][value='${user.gender}']`);
        if (radio) radio.checked = true;
    }

    // Check terms so the form can be submitted
    document.getElementById("terms").checked = true;

    submitBtn.textContent = "Update Registration";
    submitBtn.style.background = "linear-gradient(135deg, #16a34a, #15803d)";
    message.textContent = "Editing: " + user.name;
    message.style.color = "#f59e0b";

    // Scroll to form
    form.scrollIntoView({ behavior: "smooth" });
});

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const country = document.getElementById("country").value.trim();
    const type = document.getElementById("type").value;
    const terms = document.getElementById("terms").checked;
    const requests = document.getElementById("requests").value.trim();
    const genderEl = document.querySelector("input[name='gender']:checked");

    if (!name || !email || !phone || !country || !type || !genderEl) {
        message.textContent = "Please fill all fields!";
        message.style.color = "#dc2626";
        return;
    }

    if (!email.includes("@")) {
        message.textContent = "Invalid email!";
        message.style.color = "#dc2626";
        return;
    }

    if (isNaN(phone)) {
        message.textContent = "Phone must be numbers!";
        message.style.color = "#dc2626";
        return;
    }

    if (!terms) {
        message.textContent = "Please accept the terms!";
        message.style.color = "#dc2626";
        return;
    }

    const user = { name, email, phone, country, type, gender: genderEl.value, requests };
    const data = getData();

    if (editIndex === null) {
        data.push(user);
        message.textContent = "Registered successfully!";
    } else {
        data[editIndex] = user;
        editIndex = null;
        message.textContent = "Updated successfully!";
    }

    message.style.color = "#16a34a";
    submitBtn.textContent = "Register Now";
    submitBtn.style.background = "";

    saveData(data);
    form.reset();
});
