let students = JSON.parse(localStorage.getItem("students")) || [];
let editIndex = -1;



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


