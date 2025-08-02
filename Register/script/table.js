document.addEventListener("DOMContentLoaded", function () {
  const tableBody = document.querySelector("#studentTable tbody");

  if (!tableBody) {
    console.error("Table body not found!");
    return;
  }

  fetch("http://localhost/Project/Register/php/table.php", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ action: "load" }),
  })
    .then((response) => response.json())
    .then((data) => {
      // Sort students by StudentID from 101 to 120
      const sortedData = data
        .filter(
          (student) => student.StudentID >= 1 && student.StudentID <= 1000
        )
        .sort((a, b) => a.StudentID - b.StudentID);

      tableBody.innerHTML = "";

      sortedData.forEach((student) => {
        const row = document.createElement("tr");

        const studentIDCell = document.createElement("td");
        studentIDCell.innerHTML = `<a href="#" class="last-name-link">${student.StudentID}</a>`;
        row.appendChild(studentIDCell);

        const lastNameCell = document.createElement("td");
        lastNameCell.textContent = student.LastName;
        row.appendChild(lastNameCell);

        const firstNameCell = document.createElement("td");
        firstNameCell.textContent = student.FirstName;
        row.appendChild(firstNameCell);

        tableBody.appendChild(row);

        studentIDCell
          .querySelector(".last-name-link")
          .addEventListener("click", function (e) {
            e.preventDefault();
            showStudentPopup(student);
          });
      });
    })
    .catch((error) => {
      console.error("Error loading student data:", error);
      Swal.fire("Error", "Could not load student data", "error");
    });
});

function showStudentPopup(student) {
  const content = `
      <strong>Student Info:</strong><br>
      ID: ${student.StudentID}<br>
      LRN: ${student.Student_LRN}<br>
      Name: ${student.FirstName} ${student.MiddleName} ${student.LastName}<br>
      Sex: ${student.Sex}<br>
      Birth Place: ${student.Birth_Place}<br>
      Birthday: ${student.StudentBirthday}<br>
      Age: ${student.StudentAge}<br>
      Address: ${student.Address}<br>
      Section: ${student.Section}<br>
      Strand: ${student.Strand}<br><br>

      <strong>Guardian Info:</strong><br>
      ID: ${student.GuardianID}<br>
      Name: ${student.GuardianName}<br>
      Relationship: ${student.Relationship}<br>
      Contact: ${student.Contactnumber}<br>
      Birthday: ${student.GuardianBirthday}<br>
      Age: ${student.GuardianAge}<br><br>

      <strong>Subject Info:</strong><br>
      ID: ${student.SubjectID}<br>
      Subject: ${student.SubjectName}<br>
      Description: ${student.SubjectDescription}
  `;

  Swal.fire({
    title: "Student Details",
    html: content,
    icon: "info",
    confirmButtonText: "Close",
  });
}
