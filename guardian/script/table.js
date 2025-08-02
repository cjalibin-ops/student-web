const apiURL = "http://localhost/Project/guardian/php/BackEnd.php";

// Load student list when page loads
window.onload = loadGuardian;

function loadGuardian() {
  fetch(apiURL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action: "load" }),
  })
    .then((res) => res.json())
    .then((data) => {
      const tbody = document.getElementById("guardiansTable");
      tbody.innerHTML = "";

      data.forEach((guardian) => {
        const row = document.createElement("tr");
        row.innerHTML = `
          <td>${guardian.GuardianID}</td>
          <td>${guardian.FullName}</td>
          <td>${guardian.ContactNumber}</td>
          <td>${guardian.Relationship}</td>
          <td>${guardian.ContactNumber}</td>
          <td>${formatDate(guardian.Birthday)}</td>
          <td>${guardian.Age}</td>
        `;
        tbody.appendChild(row);
      });
    })
    .catch((err) => {
      console.error("Failed to load students:", err);
    });
}

function formatDate(dateString) {
  if (!dateString) return "";
  const date = new Date(dateString);
  return date.toISOString().split("T")[0]; // Format: YYYY-MM-DD
}
