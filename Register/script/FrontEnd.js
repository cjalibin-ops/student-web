const studentApiURL = "http://localhost/Project/Register/php/BackEnd.php";

// Load students on page load
window.onload = loadStudents;

function getSexValue() {
  return document.getElementById("stud_male").checked ? "Male" : "Female";
}

document
  .getElementById("stud_birthday")
  .addEventListener("change", function () {
    const birthDate = new Date(this.value);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    document.getElementById("stud_age").value = age;
  });

function addStudent() {
  const payload = {
    action: "insert",
    studentID: document.getElementById("studentID").value,
    student_LRN: document.getElementById("stud_lrn").value,
    lastName: document.getElementById("stud_lastName").value,
    firstName: document.getElementById("stud_firstName").value,
    middleName: document.getElementById("stud_middleName").value,
    sex: getSexValue(),
    birthPlace: document.getElementById("stud_birth_Place").value,
    address: document.getElementById("stud_address").value,
    section: document.getElementById("stud_section").value,
    strand: document.getElementById("stud_strand").value,
    birthday: document.getElementById("stud_birthday").value,
    age: document.getElementById("stud_age").value,
    guardianID: document.getElementById("guardianID").value,
    subjectID: document.getElementById("subjectID").value,
  };

  fetch(studentApiURL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  })
    .then((res) => res.json())
    .then(() => {
      Swal.fire("Success", "Student added successfully!", "success");
      loadStudents();
      clearStudentPopupForm();
      closePopup(); // Make sure this function exists
    })
    .catch((err) => {
      console.error(err);
      Swal.fire("Error", "Failed to add student", "error");
    });
}

function loadStudents() {
  fetch(studentApiURL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action: "load" }),
  })
    .then((res) => res.json())
    .then((data) => {
      const tbody = document.getElementById("Student_Information");
      tbody.innerHTML = "";

      data.forEach((student) => {
        const row = document.createElement("tr");
        row.innerHTML = `
          <td>${student.StudentID}</td>
          <td>${student.Student_LRN}</td>
          <td>${student.LastName}</td>
          <td>${student.FirstName}</td>
          <td>${student.MiddleName}</td>
          <td>${student.Birth_Place}</td>
          <td>${student.Address}</td>
          <td>${student.Sex}</td>
          <td>${student.Section}</td>
          <td>${student.Strand}</td>
          <td>${student.Birthday.split(" ")[0]}</td>
          <td>${student.Age}</td>
          <td>${student.GuardianID}</td>
          <td>${student.SubjectID}</td>
        `;

        row.addEventListener("click", () => {
          document.getElementById("StudentID").value = student.StudentID;
          document.getElementById("Stud_LRN").value = student.Student_LRN;
          document.getElementById("Stud_LastName").value = student.LastName;
          document.getElementById("Stud_FirstName").value = student.FirstName;
          document.getElementById("Stud_MiddleName").value = student.MiddleName;
          document.getElementById("Stud_Sex").value = student.Sex;
          document.getElementById("Stud_Birth_Place").value =
            student.Birth_Place;
          document.getElementById("Stud_Address").value = student.Address;
          document.getElementById("Stud_Section").value = student.Section;
          document.getElementById("Stud_Strand").value = student.Strand;
          document.getElementById("Stud_Birthday").value =
            student.Birthday.split(" ")[0];
          document.getElementById("Stud_Age").value = student.Age;
          document.getElementById("GuardianID").value = student.GuardianID;
          document.getElementById("SubjectID").value = student.SubjectID;
        });

        tbody.appendChild(row);
      });

      clearStudentMainForm();
    })
    .catch((err) => {
      console.error(err);
      Swal.fire("Error", "Failed to load students!", "error");
    });
}

document
  .getElementById("Stud_Birthday")
  .addEventListener("change", function () {
    const birthDate = new Date(this.value);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    document.getElementById("Stud_Age").value = age;
  });

function updateStudent() {
  const studentID = document.getElementById("StudentID").value;

  if (!studentID) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "You need to select the table first!",
    });
    return;
  }

  const payload = {
    action: "update",
    studentID: document.getElementById("StudentID").value,
    student_LRN: document.getElementById("Stud_LRN").value,
    lastName: document.getElementById("Stud_LastName").value,
    firstName: document.getElementById("Stud_FirstName").value,
    middleName: document.getElementById("Stud_MiddleName").value,
    sex: document.getElementById("Stud_Sex").value,
    birthPlace: document.getElementById("Stud_Birth_Place").value,
    address: document.getElementById("Stud_Address").value,
    section: document.getElementById("Stud_Section").value,
    strand: document.getElementById("Stud_Strand").value,
    birthday: document.getElementById("Stud_Birthday").value,
    age: document.getElementById("Stud_Age").value,
    guardianID: document.getElementById("GuardianID").value,
    subjectID: document.getElementById("SubjectID").value,
  };

  fetch(studentApiURL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  })
    .then((res) => res.json())
    .then(() => {
      Swal.fire("Updated!", "Student info updated successfully!", "success");
      loadStudents();
      clearStudentMainForm();
    })
    .catch((err) => {
      console.error(err);
      Swal.fire("Error", "Failed to update student.", "error");
    });
}

function deleteStudent() {
  const studentID = document.getElementById("StudentID").value;

  if (!studentID) {
    Swal.fire("Error", "Please select a student to delete.", "warning");
    return;
  }

  Swal.fire({
    title: "Are you sure?",
    text: "This student will be deleted permanently.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      fetch(studentApiURL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "delete", studentID }),
      })
        .then((res) => res.json())
        .then(() => {
          Swal.fire("Deleted!", "Student has been deleted.", "success");
          loadStudents();
          clearStudentMainForm();
        })
        .catch((err) => {
          console.error(err);
          Swal.fire("Error", "Failed to delete student.", "error");
        });
    }
  });
}

function clearStudentPopupForm() {
  document.getElementById("studentID").value = "";
  document.getElementById("stud_lrn").value = "";
  document.getElementById("stud_lastName").value = "";
  document.getElementById("stud_firstName").value = "";
  document.getElementById("stud_middleName").value = "";
  document.getElementById("stud_male").checked = false;
  document.getElementById("stud_female").checked = false;
  document.getElementById("stud_birth_Place").value = "";
  document.getElementById("stud_address").value = "";
  document.getElementById("stud_section").value = "";
  document.getElementById("stud_strand").value = "";
  document.getElementById("stud_birthday").value = "";
  document.getElementById("stud_age").value = "";
  document.getElementById("guardianID").value = "";
  document.getElementById("subjectID").value = "";
}

function clearStudentMainForm() {
  document.getElementById("StudentID").value = "";
  document.getElementById("Stud_LRN").value = "";
  document.getElementById("Stud_LastName").value = "";
  document.getElementById("Stud_FirstName").value = "";
  document.getElementById("Stud_MiddleName").value = "";
  document.getElementById("Stud_Sex").value = "";
  document.getElementById("Stud_Birth_Place").value = "";
  document.getElementById("Stud_Address").value = "";
  document.getElementById("Stud_Section").value = "";
  document.getElementById("Stud_Strand").value = "";
  document.getElementById("Stud_Birthday").value = "";
  document.getElementById("Stud_Age").value = "";
  document.getElementById("GuardianID").value = "";
  document.getElementById("SubjectID").value = "";
}
