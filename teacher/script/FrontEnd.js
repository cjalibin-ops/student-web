const backendUrl = "http://localhost/Project/teacher/php/BackEnd.php";

// Load teachers on page load
window.onload = loadTeachers;

// Add new teacher
function addTeacher() {
  const teacherData = {
    action: "insert",
    teacherID: document.getElementById("teacherID").value,
    lastName: document.getElementById("teach_lastName").value,
    firstName: document.getElementById("teach_firstName").value,
    middleName: document.getElementById("teach_middleName").value,
    contactNumber: document.getElementById("teach_num").value,
    masterDegree: document.getElementById("teach_degree").value,
    subjectID: document.getElementById("subjectID").value,
    studentID: document.getElementById("studentID").value,
    guardianID: document.getElementById("guardianID").value,
  };

  axios
    .post(backendUrl, teacherData)
    .then(() => {
      Swal.fire("Success", "Teacher added successfully!", "success");
      loadTeachers();
      clearTeacherPopupForm();
      closePopup();
    })
    .catch((error) => {
      console.error(error);
      Swal.fire("Error", "Failed to add teacher!", "error");
    });
}

// Update teacher
function updateTeacher() {
  const teacherID = document.getElementById("TeacherID").value;

  if (!teacherID) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "You need to select the table first!",
    });
    return;
  }

  const teacherData = {
    action: "update",
    teacherID: document.getElementById("TeacherID").value,
    lastName: document.getElementById("Teach_LastName").value,
    firstName: document.getElementById("Teach_FirstName").value,
    middleName: document.getElementById("Teach_MiddleName").value,
    contactNumber: document.getElementById("Teach_Number").value,
    masterDegree: document.getElementById("Teach_Degree").value,
    subjectID: document.getElementById("SubjectID").value,
    studentID: document.getElementById("StudentID").value,
    guardianID: document.getElementById("GuardianID").value,
  };

  axios
    .post(backendUrl, teacherData)
    .then(() => {
      Swal.fire("Success", "Teacher info updated successfully!", "success");
      loadTeachers();
      clearTeacherMainForm();
    })
    .catch((error) => {
      console.error(error);
      Swal.fire("Error", "Failed to update teacher!", "error");
    });
}

// Delete teacher
function deleteTeacher() {
  const teacherID = document.getElementById("TeacherID").value;

  if (!teacherID) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "You need to select the table first!",
    });
    return;
  }

  Swal.fire({
    title: "Are you sure?",
    text: "This teacher record will be deleted permanently.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      axios
        .post(backendUrl, {
          action: "delete",
          teacherID: teacherID,
        })
        .then(() => {
          Swal.fire("Deleted!", "Teacher has been deleted.", "success");
          loadTeachers();
          clearTeacherMainForm();
        })
        .catch((error) => {
          console.error(error);
          Swal.fire("Error", "Failed to delete teacher!", "error");
        });
    }
  });
}

// Load teachers into table
function loadTeachers() {
  axios
    .post(backendUrl, { action: "load" })
    .then((response) => {
      const tbody = document.getElementById("teachersTable");
      tbody.innerHTML = "";

      response.data.forEach((teacher) => {
        const row = document.createElement("tr");
        row.innerHTML = `
          <td>${teacher.TeacherID}</td>
          <td>${teacher.LastName}</td>
          <td>${teacher.FirstName}</td>
          <td>${teacher.MiddleName}</td>
          <td>${teacher.ContactNumber}</td>
          <td>${teacher.MasterDegree}</td>
          <td>${teacher.SubjectID}</td>
          <td>${teacher.StudentID}</td>
          <td>${teacher.GuardianID}</td>
        `;

        row.addEventListener("click", () => {
          document.getElementById("TeacherID").value = teacher.TeacherID;
          document.getElementById("Teach_LastName").value = teacher.LastName;
          document.getElementById("Teach_FirstName").value = teacher.FirstName;
          document.getElementById("Teach_MiddleName").value =
            teacher.MiddleName;
          document.getElementById("Teach_Number").value = teacher.ContactNumber;
          document.getElementById("Teach_Degree").value = teacher.MasterDegree;
          document.getElementById("SubjectID").value = teacher.SubjectID;
          document.getElementById("StudentID").value = teacher.StudentID;
          document.getElementById("GuardianID").value = teacher.GuardianID;
        });

        tbody.appendChild(row);
      });

      clearTeacherMainForm();
    })
    .catch((error) => {
      console.error(error);
      Swal.fire("Error", "Failed to load teachers!", "error");
    });
}

// Clear popup form
function clearTeacherPopupForm() {
  document.getElementById("teacherID").value = "";
  document.getElementById("teach_lastName").value = "";
  document.getElementById("teach_firstName").value = "";
  document.getElementById("teach_middleName").value = "";
  document.getElementById("teach_num").value = "";
  document.getElementById("teach_degree").value = "";
  document.getElementById("subjectID").value = "";
  document.getElementById("studentID").value = "";
  document.getElementById("guardianID").value = "";
}

// Clear main form
function clearTeacherMainForm() {
  document.getElementById("TeacherID").value = "";
  document.getElementById("Teach_LastName").value = "";
  document.getElementById("Teach_FirstName").value = "";
  document.getElementById("Teach_MiddleName").value = "";
  document.getElementById("Teach_Number").value = "";
  document.getElementById("Teach_Degree").value = "";
  document.getElementById("SubjectID").value = "";
  document.getElementById("StudentID").value = "";
  document.getElementById("GuardianID").value = "";
}
