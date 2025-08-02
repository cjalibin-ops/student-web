const backendUrl = "http://localhost/Project/subject/php/BackEnd.php";

// Load Sbjects on page load
window.onload = loadSubject;

// Add new Subject
function addSubject() {
  const subjectData = {
    action: "insert",
    subjectID: document.getElementById("subjectID").value,
    subject: document.getElementById("sub_subject").value,
    description: document.getElementById("sub_description").value,
    teacherID: document.getElementById("teacherID").value,
  };

  axios
    .post(backendUrl, subjectData)
    .then(() => {
      Swal.fire("Success", "Subject added successfully!", "success");
      loadSubject();
      clearPopupForm();
      closePopup();
    })
    .catch((error) => {
      console.error(error);
      Swal.fire("Error", "Failed to add subject!", "error");
    });
}

// Update teacher
function updateSubject() {
  const subjectID = document.getElementById("SubjectID").value;

  if (!subjectID) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "You need to select the table first!",
    });
    return;
  }

  const subjectData = {
    action: "update",
    subjectID: document.getElementById("SubjectID").value,
    subject: document.getElementById("Sub_Subject").value,
    description: document.getElementById("Sub_Description").value,
    teacherID: document.getElementById("TeacherID").value,
  };

  axios
    .post(backendUrl, subjectData)
    .then(() => {
      Swal.fire("Updated", "Subject info updated successfully!", "success");
      loadSubject();
      clearMainForm();
    })
    .catch((error) => {
      console.error(error);
      Swal.fire("Error", "Failed to update subject!", "error");
    });
}

// Delete teacher
function deleteSubject() {
  const subjectID = document.getElementById("SubjectID").value;

  if (!subjectID) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "You need to select the table first!",
    });
    return;
  }

  Swal.fire({
    title: "Are you sure?",
    text: "This Subject record will be deleted permanently.",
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
          Swal.fire("Deleted!", "Subject has been deleted.", "success");
          loadSubject();
          clearMainForm();
        })
        .catch((error) => {
          console.error(error);
          Swal.fire("Error", "Failed to delete subject!", "error");
        });
    }
  });
}

// Load teachers into table
function loadSubject() {
  axios
    .post(backendUrl, { action: "load" })
    .then((response) => {
      const tbody = document.getElementById("subjectsTable");
      tbody.innerHTML = "";

      response.data.forEach((subject) => {
        const row = document.createElement("tr");
        row.innerHTML = `
          <td>${subject.SubjectID}</td>
          <td>${subject.Subject}</td>
          <td>${subject.Description}</td>
          <td>${subject.TeacherID}</td>
        `;

        row.addEventListener("click", () => {
          document.getElementById("SubjectID").value = subject.SubjectID;
          document.getElementById("Sub_Subject").value = subject.Subject;
          document.getElementById("Sub_Description").value =
            subject.Description;
          document.getElementById("TeacherID").value = subject.TeacherID;
        });

        tbody.appendChild(row);
      });

      clearMainForm();
    })
    .catch((error) => {
      console.error(error);
      Swal.fire("Error", "Failed to load subject!", "error");
    });
}

// Clear popup form
function clearPopupForm() {
  document.getElementById("subjectID").value = "";
  document.getElementById("sub_subject").value = "";
  document.getElementById("sub_description").value = "";
  document.getElementById("teacherID").value = "";
}

// Clear main form
function clearMainForm() {
  document.getElementById("SubjectID").value = "";
  document.getElementById("Sub_Subject").value = "";
  document.getElementById("Sub_Description").value = "";
  document.getElementById("TeacherID").value = "";
}
