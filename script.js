let students = [];

const studentForm = document.getElementById("studentForm");

studentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let rollNo = document.getElementById("rollNo").value;
    let course = document.getElementById("course").value;
    let email = document.getElementById("email").value;

    let editIndex = document.getElementById("editIndex").value;

    let student = {
        name: name,
        rollNo: rollNo,
        course: course,
        email: email
    };

    // CREATE operation
    if (editIndex === "") {
        students.push(student);
    }

    // UPDATE operation
    else {
        students[editIndex] = student;
        document.getElementById("submitBtn").innerText = "Add Student";
    }

    studentForm.reset();
    document.getElementById("editIndex").value = "";

    displayStudents();
});


// READ operation
function displayStudents() {

    let studentList = document.getElementById("studentList");

    studentList.innerHTML = "";

    students.forEach(function(student, index) {

        let row = `
            <tr>
                <td>${student.name}</td>
                <td>${student.rollNo}</td>
                <td>${student.course}</td>
                <td>${student.email}</td>

                <td>
                    <button class="edit" onclick="editStudent(${index})">
                        Edit
                    </button>

                    <button class="delete" onclick="deleteStudent(${index})">
                        Delete
                    </button>
                </td>
            </tr>
        `;

        studentList.innerHTML += row;
    });
}


// UPDATE operation
function editStudent(index) {

    let student = students[index];

    document.getElementById("name").value = student.name;
    document.getElementById("rollNo").value = student.rollNo;
    document.getElementById("course").value = student.course;
    document.getElementById("email").value = student.email;

    document.getElementById("editIndex").value = index;

    document.getElementById("submitBtn").innerText = "Update Student";
}


// DELETE operation
function deleteStudent(index) {

    students.splice(index, 1);

    displayStudents();
}