const table = document.getElementById("dataTable");
const registrations = JSON.parse(localStorage.getItem("kplRegistrations")) || [];

registrations.forEach(data => {
    const row = table.insertRow();
    row.insertCell(0).innerText = data.name;
    row.insertCell(1).innerText = data.owner;
    row.insertCell(2).innerText = data.mobile;
    row.insertCell(3).innerText = data.email;
    row.insertCell(4).innerText = data.category;
});
