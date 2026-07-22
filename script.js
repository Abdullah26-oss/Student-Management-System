// Student Management System - main script
const students = [];

const form = document.getElementById("studentForm");
const tableBody = document.getElementById("studentTableBody");
const emptyMsg = document.getElementById("emptyMsg");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const roll = document.getElementById("roll").value.trim();
  const course = document.getElementById("course").value.trim();

  if (!name || !roll || !course) return;

  students.push({ name: name, roll: roll, course: course });
  form.reset();
  renderTable();
});

function renderTable() {
  tableBody.innerHTML = "";

  if (students.length === 0) {
    emptyMsg.style.display = "block";
    return;
  }
  emptyMsg.style.display = "none";

  students.forEach(function (student, index) {
    const row = document.createElement("tr");
    row.innerHTML =
      "<td>" + (index + 1) + "</td>" +
      "<td>" + student.name + "</td>" +
      "<td>" + student.roll + "</td>" +
      "<td>" + student.course + "</td>" +
      '<td><button class="btn btn-danger" onclick="deleteStudent(' + index + ')">Delete</button></td>';
    tableBody.appendChild(row);
  });
}

function deleteStudent(index) {
  students.splice(index, 1);
  renderTable();
}

// initial render
renderTable();
