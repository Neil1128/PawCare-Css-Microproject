
var reports = JSON.parse(localStorage.getItem("reports")) || [];
var volunteers = JSON.parse(localStorage.getItem("volunteers")) || [];



document.getElementById("submitBtn").addEventListener("click", function () {

  // Read values from the form
  var name = document.getElementById("name").value;
  var phone = document.getElementById("phone").value;
  var type = document.getElementById("type").value;
  var location = document.getElementById("location").value;
  var desc = document.getElementById("desc").value;
  var message = document.getElementById("message");


  if (name == "" || type == "" || location == "" || desc == "") {
    message.style.color = "red";
    message.innerText = "Please fill all the details!";
    return;
  }
  if (!/^[0-9]{10}$/.test(phone)) {          // regular expression: exactly 10 digits
    message.style.color = "red";
    message.innerText = "Mobile number must be 10 digits!";
    return;
  }


  reports.push({ name: name, type: type, location: location, desc: desc, status: "Reported" });
  localStorage.setItem("reports", JSON.stringify(reports));

  message.style.color = "green";
  message.innerText = "Report submitted! ✅";
  showReports();


  document.getElementById("name").value = "";
  document.getElementById("phone").value = "";
  document.getElementById("type").value = "";
  document.getElementById("location").value = "";
  document.getElementById("desc").value = "";
});



function showReports() {
  var list = document.getElementById("reportList");
  list.innerHTML = "";                         // clear old list

  if (reports.length == 0) {
    list.innerText = "No reports yet 🐾";
  }

  for (var i = 0; i < reports.length; i++) {
    var r = reports[i];

    
    var div = document.createElement("div");
    div.className = "report";
    if (r.status == "Rescued ✅") {
      div.className = "report done";         
    }
    div.innerHTML = "<b>🐾 " + r.type + " animal</b><br>" +
                    "📍 " + r.location + "<br>" +
                    r.desc + "<br>" +
                    "Status: <b>" + r.status + "</b><br>";

  
    var btn = document.createElement("button");
    btn.className = "btn";
    btn.innerText = "Mark as Rescued";
    btn.setAttribute("data-index", i);
    btn.addEventListener("click", function () {
      var index = this.getAttribute("data-index");
      reports[index].status = "Rescued ✅";
      localStorage.setItem("reports", JSON.stringify(reports));
      showReports();
    });

    div.appendChild(btn);
    list.appendChild(div);
  }
  showStats();
}


document.getElementById("joinBtn").addEventListener("click", function () {
  var name = document.getElementById("vName").value;
  var skill = document.getElementById("vSkill").value;

  if (name == "") {
    alert("Please enter your name!");
    return;
  }

  volunteers.push({ name: name, skill: skill });
  localStorage.setItem("volunteers", JSON.stringify(volunteers));
  document.getElementById("vName").value = "";
  showVolunteers();
});

function showVolunteers() {
  var list = document.getElementById("volList");
  list.innerHTML = "";
  for (var i = 0; i < volunteers.length; i++) {
    var li = document.createElement("li");
    li.innerText = "🐶 " + volunteers[i].name + " - " + volunteers[i].skill;
    list.appendChild(li);
  }
  showStats();
}


function showStats() {
  var rescued = 0;
  for (var i = 0; i < reports.length; i++) {
    if (reports[i].status == "Rescued ✅") {
      rescued = rescued + 1;
    }
  }
  document.getElementById("s1").innerText = reports.length;
  document.getElementById("s2").innerText = rescued;
  document.getElementById("s3").innerText = volunteers.length;
}



showReports();
showVolunteers();