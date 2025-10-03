const SECRET_CODE = "aristote";
let currentSubject = null;
let exercisesDB = JSON.parse(localStorage.getItem("exercisesDB") || "[]");

function selectSubject(subject) {
  currentSubject = subject;
  document.getElementById("subjectsSection").style.display = "none";
  document.getElementById("addExerciseBox").style.display = "block";
  showExercises(subject);
}

function goBack() {
  document.getElementById("subjectsSection").style.display = "grid";
  document.getElementById("addExerciseBox").style.display = "none";
  document.getElementById("exerciseList").innerHTML = '<h2>اختر مادة لعرض التمارين</h2>';
}

function showExercises(subject) {
  const container = document.getElementById("exerciseList");
  container.innerHTML = "<h2>" + subject + "</h2>";
  const filtered = exercisesDB.filter(ex => ex.subject === subject);
  if(filtered.length === 0){
    container.innerHTML += "<p>لا توجد تمارين حتى الآن.</p>";
  } else {
    filtered.forEach((ex, index) => {
      const div = document.createElement("div");
      div.className = "exercise";
      div.innerHTML = "<div>👨‍🏫 " + ex.teacher + "</div>"
                    + "<p>" + ex.text + "</p>"
                    + (ex.image ? "<img src='" + ex.image + "'>" : "")
                    + "<button onclick='deleteExercise(" + index + ")'>حذف التمرين</button>";
      container.appendChild(div);
    });
  }
}

function addExercise() {
  const teacher = document.getElementById("teacherName").value.trim();
  const text = document.getElementById("exerciseText").value.trim();
  const code = document.getElementById("teacherCode").value.trim();
  const fileInput = document.getElementById("exerciseImage");

  if(code !== SECRET_CODE){ alert("⚠ الكود غير صحيح!"); return; }
  if(!teacher || !text){ alert("المرجو ملء جميع الخانات."); return; }

  if(fileInput.files && fileInput.files[0]){
    const reader = new FileReader();
    reader.onload = function(e){
      saveExercise(teacher, currentSubject, text, e.target.result);
    };
    reader.readAsDataURL(fileInput.files[0]);
  } else {
    saveExercise(teacher, currentSubject, text, '');
  }
}

function saveExercise(teacher, subject, text, image) {
  exercisesDB.push({teacher, subject, text, image});
  localStorage.setItem("exercisesDB", JSON.stringify(exercisesDB));
  resetInputs();
  showExercises(subject);
}

function deleteExercise(index) {
  const code = prompt("أدخل كود الأستاذ لحذف التمرين:");
  if(code === SECRET_CODE){
    exercisesDB.splice(index,1);
    localStorage.setItem("exercisesDB", JSON.stringify(exercisesDB));
    showExercises(currentSubject);
    alert("✅ تم حذف التمرين.");
  } else alert("❌ كود خاطئ!");
}

function resetInputs() {
  document.getElementById("teacherName").value = '';
  document.getElementById("exerciseText").value = '';
  document.getElementById("exerciseImage").value = '';
  document.getElementById("teacherCode").value = '';
}