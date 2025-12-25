let students = JSON.parse(localStorage.getItem("students")) || [];
let editIndex = -1;

const form = document.getElementById("studentForm");
const table = document.getElementById("studentTable");

const nameInput = document.getElementById("name");
const studentIdInput = document.getElementById("studentId");
const emailInput = document.getElementById("email");
const contactInput = document.getElementById("contact");

function renderTable() {
  table.innerHTML = "";

  students.forEach((s, index) => {
    table.innerHTML += `
      <tr>
        <td class="border p-2">${s.name}</td>
        <td class="border p-2">${s.id}</td>
        <td class="border p-2">${s.email}</td>
        <td class="border p-2">${s.contact}</td>
        <td class="border p-2 space-x-1">
          <button onclick="editStudent(${index})"
            class="bg-blue-500 text-white px-2 py-1 rounded">Edit</button>
          <button onclick="deleteStudent(${index})"
            class="bg-red-500 text-white px-2 py-1 rounded">Delete</button>
        </td>
      </tr>`;
  });
}

const errorBox = document.getElementById("errorMsg");

function showError(message) {
    errorBox.textContent = message;
    errorBox.classList.remove("hidden");

    // auto hide after 3 sec
    setTimeout(() => {
        errorBox.classList.add("hidden");
    }, 3000);
}


form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = nameInput.value.trim();
    const id = studentIdInput.value.trim();
    const email = emailInput.value.trim();
    const contact = contactInput.value.trim();

    // Empty field check
    if (!name || !id || !email || !contact) {
        showError("All fields are required");
        return;
    }

    if (!/^[A-Za-z ]+$/.test(name)) {
        showError("Student name should contain only characters");
        return;
    }

    if (!/^[0-9]+$/.test(id)) {
        showError("Student ID should contain numbers only");
        return;
    }

    if (!/^[0-9]{10,}$/.test(contact)) {
        showError("Contact number should contain at least 10 digits");
        return;
    }




    const student = { name, id, email, contact };

    if (editIndex === -1) {
        students.push(student);
    } else {
        students[editIndex] = student;
        editIndex = -1;
    }

    localStorage.setItem("students", JSON.stringify(students));
    form.reset();
    renderTable();
});


function editStudent(index) {
  const s = students[index];
  nameInput.value = s.name;
  studentIdInput.value = s.id;
  emailInput.value = s.email;
  contactInput.value = s.contact;
  editIndex = index;
}

function deleteStudent(index) {
  students.splice(index, 1);
  localStorage.setItem("students", JSON.stringify(students));
  renderTable();
}

renderTable();
