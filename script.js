if (
    localStorage.getItem("loggedIn") !== "true" &&
    !window.location.pathname.includes("login.html")
) {
    window.location.href = "login.html";
}

function login() {
    let u = document.getElementById("username").value;
    let p = document.getElementById("password").value;

    if (u === "admin" && p === "1234") {
        localStorage.setItem("loggedIn", "true");
        window.location.href = "index.html";
    } else {
        alert("Wrong credentials");
    }
}

function logout() {
    localStorage.removeItem("loggedIn");
    window.location.href = "login.html";
}

let students = JSON.parse(localStorage.getItem("students")) || [];

function save() {
    localStorage.setItem("students", JSON.stringify(students));
}

function addStudent() {
    students.push({
        id: id.value,
        name: name.value,
        attendance: 0,
        marks: 0
    });

    save();
    alert("Student Added");
}

function loadStudents() {
    let table = document.getElementById("table");

    students.forEach(s => {
        let row = table.insertRow();
        row.insertCell(0).innerText = s.id;
        row.insertCell(1).innerText = s.name;
        row.insertCell(2).innerText = s.attendance;
        row.insertCell(3).innerText = s.marks;
    });
}

if (window.location.pathname.includes("students.html")) {
    loadStudents();
}

function markAttendance() {
    let id = document.getElementById("attId").value;

    students.forEach(s => {
        if (s.id === id) {
            s.attendance++;
        }
    });

    save();
    alert("Attendance marked");
}

function addMarks() {
    let id = document.getElementById("markId").value;
    let marks = document.getElementById("marks").value;

    students.forEach(s => {
        if (s.id === id) {
            s.marks = marks;
        }
    });

    save();
    alert("Marks saved");
}

function showReport() {
    let id = document.getElementById("repId").value;
    let output = document.getElementById("output");

    let student = students.find(s => s.id === id);

    if (!student) {
        output.innerHTML = "<p style='color:red;'>Student not found!</p>";
        return;
    }

    // Grade calculation
    let grade = "";
    if (student.marks >= 75) grade = "A";
    else if (student.marks >= 60) grade = "B";
    else if (student.marks >= 50) grade = "C";
    else grade = "F";

    output.innerHTML = `
        <h3>📄 Student Report</h3>
        <p><b>ID:</b> ${student.id}</p>
        <p><b>Name:</b> ${student.name}</p>
        <p><b>Attendance:</b> ${student.attendance}</p>
        <p><b>Marks:</b> ${student.marks}</p>
        <p><b>Grade:</b> ${grade}</p>
    `;
}

function addStudent() {
    let id = document.getElementById("id").value.trim();
    let name = document.getElementById("name").value.trim();

    if (id === "" || name === "") {
        alert("Please fill all fields");
        return;
    }

    students.push({
        id: id,
        name: name,
        attendance: 0,
        marks: 0
    });

    save();
    alert("Student Added");
}

function showReport() {
    let id = document.getElementById("repId").value.trim();
    let output = document.getElementById("output");

    output.innerHTML = ""; // 🔥 IMPORTANT FIX

    let student = students.find(s => s.id === id);

    if (!student) {
        output.innerHTML = "<p style='color:red;'>Student not found!</p>";
        return;
    }

    let grade = "";
    if (student.marks >= 75) grade = "A";
    else if (student.marks >= 60) grade = "B";
    else if (student.marks >= 50) grade = "C";
    else grade = "F";

    output.innerHTML = `
        <h3>📄 Student Report</h3>
        <p><b>ID:</b> ${student.id}</p>
        <p><b>Name:</b> ${student.name}</p>
        <p><b>Attendance:</b> ${student.attendance}</p>
        <p><b>Marks:</b> ${student.marks}</p>
        <p><b>Grade:</b> ${grade}</p>
    `;
}

function loadStudents() {
    let table = document.getElementById("table");

    // Clear old rows (IMPORTANT FIX)
    table.innerHTML = `
        <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Attendance</th>
            <th>Marks</th>
            <th>Action</th>
        </tr>
    `;

    students.forEach((s, index) => {
        let row = table.insertRow();

        row.insertCell(0).innerText = s.id;
        row.insertCell(1).innerText = s.name;
        row.insertCell(2).innerText = s.attendance;
        row.insertCell(3).innerText = s.marks;

        row.insertCell(4).innerHTML =
            `<button onclick="deleteStudent(${index})">Remove</button>`;
    });
}

function deleteStudent(index) {
    let confirmDelete = confirm("Are you sure you want to remove this student?");

    if (confirmDelete) {
        students.splice(index, 1);
        save();
        loadStudents(); // refresh table
    }
}

if (window.location.pathname.includes("students.html")) {
    loadStudents();
}

