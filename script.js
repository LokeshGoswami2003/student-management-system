let importedData = [];

document.addEventListener("DOMContentLoaded", () => {
  fetch("students.json")
    .then(response => response.json())
    .then(data => {
      importedData = data;
      renderTable(importedData);
    })
    .catch(error => console.error("Error loading students:", error));
});

// Render Table
function renderTable(data) {
    document.getElementById("table-container").innerHTML = `
    <table id="studentTable">
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Gender</th>
          <th>Class</th>
          <th>Marks</th>
          <th>Passing</th>
          <th>Email</th>
        </tr>
      </thead>
      <tbody id="tableBody"></tbody>
    </table>
  `;
  const tableBody = document.getElementById("tableBody");
  tableBody.innerHTML = "";

  data.forEach(student => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${student.id}</td>
      <td><img src="${student.img_src}" width="30" height="30"> ${student.first_name} ${student.last_name}</td>
      <td>${student.gender}</td>
      <td>${student.class}</td>
      <td>${student.marks}</td>
      <td>${student.passing ? "Passing" : "Failed"}</td>
      <td>${student.email}</td>
    `;

    tableBody.appendChild(row);
  });
}

// Search
function handleSearch() {
  const searchValue = document.getElementById("searchInput").value.toLowerCase();
  const filtered = importedData.filter(student =>
    student.first_name.toLowerCase().includes(searchValue) ||
    student.last_name.toLowerCase().includes(searchValue) ||
    student.email.toLowerCase().includes(searchValue)
  );
  renderTable(filtered);
}

// Sorting Functions
function sortAZ() {
  const sorted = [...importedData].sort((a, b) =>
    (a.first_name + " " + a.last_name).localeCompare(b.first_name + " " + b.last_name)
  );
  renderTable(sorted);
}

function sortZA() {
  const sorted = [...importedData].sort((a, b) =>
    (b.first_name + " " + b.last_name).localeCompare(a.first_name + " " + a.last_name)
  );
  renderTable(sorted);
}

function sortByMarks() {
  const sorted = [...importedData].sort((a, b) => a.marks - b.marks);
  renderTable(sorted);
}

function sortByPassing() {
  const filtered = importedData.filter(student => student.passing);
  renderTable(filtered);
}

function sortByClass() {
  const sorted = [...importedData].sort((a, b) => a.class - b.class);
  renderTable(sorted);
}

function sortByGender() {
  const male = importedData.filter(s => s.gender.toLowerCase() === "male");
  const female = importedData.filter(s => s.gender.toLowerCase() === "female");

  document.getElementById("table-container").innerHTML = `
    <h3>Female Students</h3>
    <table>
      <thead>
        <tr><th>ID</th><th>Name</th><th>Gender</th><th>Class</th><th>Marks</th><th>Passing</th><th>Email</th></tr>
      </thead>
      <tbody>${generateRows(female)}</tbody>
    </table>
    <h3>Male Students</h3>
    <table>
      <thead>
        <tr><th>ID</th><th>Name</th><th>Gender</th><th>Class</th><th>Marks</th><th>Passing</th><th>Email</th></tr>
      </thead>
      <tbody>${generateRows(male)}</tbody>
    </table>
  `;
}

function generateRows(data) {
  return data.map(student => `
    <tr>
      <td>${student.id}</td>
      <td><img src="${student.img_src}" width="30" height="30"> ${student.first_name} ${student.last_name}</td>
      <td>${student.gender}</td>
      <td>${student.class}</td>
      <td>${student.marks}</td>
      <td>${student.passing ? "Passing" : "Failed"}</td>
      <td>${student.email}</td>
    </tr>
  `).join("");
}