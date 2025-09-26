let reports = JSON.parse(localStorage.getItem("reports")) || [];
renderTable();

function renderTable() {
  let tableBody = document.querySelector("#reportTable tbody");
  tableBody.innerHTML = "";

  reports.forEach((report, index) => {
    let row = tableBody.insertRow();

    row.innerHTML = `
      <td>${report.date}</td>
      <td>${report.observation}</td>
      <td>${report.photoDesc}</td>
      <td>${report.photoURL ? `<img src="${report.photoURL}" width="70">` : "No Photo"}</td>
      <td>${report.reportedBy}</td>
      <td>${report.department}</td>
      <td>${report.areaOwner}</td>
      <td>${report.plant}</td>
      <td>${report.correctiveAction}</td>
      <td>${report.correctiveDate}</td>
      <td>
        <button onclick="deleteReport(${index})">Delete</button>
      </td>
    `;
  });
}

function deleteReport(index) {
  if (confirm("Are you sure you want to delete this report?")) {
    reports.splice(index, 1);
    localStorage.setItem("reports", JSON.stringify(reports));
    renderTable();
  }
}

// Generate PDF
function downloadPDF() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF("landscape");

  doc.setFontSize(14);
  doc.text("Daily Observation Report", 140, 15, { align: "center" });

  let tableData = reports.map(r => [
    r.date,
    r.observation,
    r.photoDesc,
    r.reportedBy,
    r.department,
    r.areaOwner,
    r.plant,
    r.correctiveAction,
    r.correctiveDate
  ]);

  doc.autoTable({
    head: [[
      "Date",
      "Observation",
      "Photo Desc",
      "Reported By",
      "Department",
      "Area Owner",
      "Plant",
      "Corrective Action",
      "Corrective Action Date"
    ]],
    body: tableData,
    startY: 25,
    styles: { fontSize: 8, cellWidth: "wrap" },
    columnStyles: { 1: { cellWidth: 40 }, 6: { cellWidth: 25 } }
  });

  doc.save("Daily_Observation_Report.pdf");
}
