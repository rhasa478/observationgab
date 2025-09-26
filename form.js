document.getElementById("observationForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let date = document.getElementById("date").value;
  let observation = document.getElementById("observation").value;
  let photoDesc = document.getElementById("photoDesc").value;
  let reportedBy = document.getElementById("reportedBy").value;
  let department = document.getElementById("department").value;
  let areaOwner = document.getElementById("areaOwner").value;
  let plant = document.getElementById("plant").value;
  let correctiveAction = document.getElementById("correctiveAction").value;
  let correctiveDate = document.getElementById("correctiveDate").value;

  let photoFile = document.getElementById("photo").files[0];
  let photoURL = "";

  if (photoFile) {
    let reader = new FileReader();
    reader.onloadend = function() {
      photoURL = reader.result;
      saveReport();
    };
    reader.readAsDataURL(photoFile);
  } else {
    saveReport();
  }

  function saveReport() {
    let reports = JSON.parse(localStorage.getItem("reports")) || [];

    let reportData = {
      date,
      observation,
      photoDesc,
      photoURL,
      reportedBy,
      department,
      areaOwner,
      plant,
      correctiveAction,
      correctiveDate
    };

    reports.push(reportData);
    localStorage.setItem("reports", JSON.stringify(reports));

    alert("Report saved successfully!");
    document.getElementById("observationForm").reset();
  }
});
