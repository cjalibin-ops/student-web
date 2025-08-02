document.addEventListener("DOMContentLoaded", function () {
  fetch("http://localhost/Project/subject/php/table.php", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ action: "load" }),
  })
    .then((response) => response.json())
    .then((data) => {
      const tableBody = document.querySelector("#subjectTable tbody");
      if (!tableBody) {
        console.error("Table body not found");
        return;
      }
      tableBody.innerHTML = "";

      data.forEach((record) => {
        const row = document.createElement("tr");

        // Subject ID (clickable)
        const idCell = document.createElement("td");
        idCell.innerHTML = `<a href="#" class="subject-id-link">${record.SubjectID}</a>`;
        row.appendChild(idCell);

        // Subject Name (just text)
        const subjectCell = document.createElement("td");
        subjectCell.textContent = record.Subject;
        row.appendChild(subjectCell);

        // Teacher Name
        const teacherNameCell = document.createElement("td");
        teacherNameCell.textContent = record.LastName;
        row.appendChild(teacherNameCell);

        // Append row
        tableBody.appendChild(row);

        // Click event on Subject ID
        idCell;
        const idLink = idCell.querySelector(".subject-id-link");
        idLink.addEventListener("click", function (e) {
          e.preventDefault();
          console.log("Subject ID clicked:", record.SubjectID);
          showSubjectPopup(record);
        });
      });
    })
    .catch((error) => {
      console.error("Error loading subject-teacher data:", error);
      Swal.fire("Error", "Could not load subject data", "error");
    });
});

function showSubjectPopup(record) {
  const content = `
      <strong>Subject Info:</strong><br>
      Subject ID: ${record.SubjectID}<br>
      Subject: ${record.Subject}<br>
      Description: ${record.Description}<br><br>
  
      <strong>Teacher Info:</strong><br>
      Subject ID: ${record.SubjectID}<br>
      Name: ${record.FirstName} ${record.MiddleName} ${record.LastName}<br>
      Contact: ${record.ContactNumber}<br>
      Master's Degree: ${record.MasterDegree}
    `;

  Swal.fire({
    title: "Subject Details",
    html: content,
    icon: "info",
    confirmButtonText: "Close",
  });
}
