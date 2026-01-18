
function addStudent() {
  let name = document.getElementById("name").value;
  let age = document.getElementById("age").value;
  let course = document.getElementById("course").value;
  let email = document.getElementById("email").value;

  let genderEl = document.querySelector('input[name="gender"]:checked');
  let gender = genderEl ? genderEl.value : "";

  if(name === "" || age === "" || gender === "" || course === "" || email === "") {
    alert("All fields are required");
    return;
  }

  let table = document.getElementById("studentTable");
  let row = table.insertRow();

  row.insertCell(0).innerText = name;
  row.insertCell(1).innerText = age;
  row.insertCell(2).innerText = course;
  row.insertCell(3).innerText = gender;
  row.insertCell(4).innerText = email;

  let actionCell = row.insertCell(5);
  actionCell.innerHTML = `
    <button onclick="editRow(this)">Edit</button>
    <button onclick="deleteRow(this)">Delete</button>
  `;

  clearForm();
}

function deleteRow(btn) {
  let row = btn.parentNode.parentNode;
  row.remove();
}

function editRow(btn) {
  let row = btn.parentNode.parentNode;

  document.getElementById("name").value = row.cells[0].innerText;
  document.getElementById("age").value = row.cells[1].innerText;
  document.getElementById("course").value = row.cells[2].innerText;
  document.getElementById("email").value = row.cells[4].innerText;

  let gender = row.cells[3].innerText;
  document.querySelector(input[name="gender"][value="${gender}"]).checked = true;

  row.remove();
}

function clearForm() {
  document.getElementById("name").value = "";
  document.getElementById("age").value = "";
  document.getElementById("course").value = "";
  document.getElementById("email").value = "";
  document.querySelectorAll('input[name="gender"]').forEach(r => r.checked = false);
}
