
let messageColors = { good: "#5ed38a", warning: "#f2c94c", bad: "#ff6b6b" };
function showMessage(form, text, type) {

  let message = form.querySelector(".formMessage");
  message.innerHTML = text;

  message.style.display = "block";
  message.style.marginTop = "10px";
  message.style.fontWeight = "bold";
  message.style.color = messageColors[type];
  return false;
}
function filterItems(radio) {
  let items = document.querySelectorAll(".filterItem");
  for (let i = 0; i < items.length; i++) {
    if (items[i].dataset.group == radio.name) {
      if (radio.value == "all" || items[i].dataset.category == radio.value) {
        items[i].style.display = "block";
      } else {
        items[i].style.display = "none";
      }
    }
  }
}
function removeNonLetters(box) {
  box.value = box.value.replace(/[^A-Za-z ]/g, "");
}
function removeLettersFromPhone(box) {
  box.value = box.value.replace(/[^0-9+ ]/g, "");
}
function daysFromNow(days) {
  let date = new Date();
  date.setDate(date.getDate() + days);
  return date;
}

function checkForm(form) {

  let requiredBoxes = form.querySelectorAll("[required]");
  for (let i = 0; i < requiredBoxes.length; i++) {
    let isEmpty = requiredBoxes[i].value.trim() == ""; 
    if (requiredBoxes[i].type == "checkbox") {
      isEmpty = requiredBoxes[i].checked == false; 
    }
    if (isEmpty) {
      requiredBoxes[i].focus();
      return showMessage(form, "Please fill in (or tick) every required box first.", "warning");
    }
  }


  let name = form.querySelector("#applicantNameInput");
  let phone = form.querySelector("#parentPhoneInput");
  let date = form.querySelector("#leaveDateInput");

  if (name && (name.value.trim().length < 3 || /^[A-Za-z ]+$/.test(name.value) == false)) {
    return showMessage(form, "Name must be at least 3 letters (no numbers or symbols).", "bad");
  }

  if (phone) {
    let number = phone.value.replace(/ /g, "").replace("+91", "");
    if (/^[6-9][0-9]{9}$/.test(number) == false) {
      return showMessage(form, "Phone must be 10 digits and start with 6, 7, 8 or 9.", "bad");
    }
  }
  if (date) {
    let chosen = new Date(date.value);
    if (chosen < daysFromNow(-30) || chosen > daysFromNow(365)) {
      return showMessage(form, "Pick a possible date (last 30 days to 1 year ahead).", "bad");
    }
  }
  let textIds = ["doubtTitleInput", "circlePostInput", "teacherMessageInput", "leaveReasonInput"];
  for (let i = 0; i < textIds.length; i++) {
    let box = form.querySelector("#" + textIds[i]);
    if (box && box.value.trim().length < 5) {
      return showMessage(form, "Please write at least 5 characters.", "bad");
    }
  }

  form.reset();
  return showMessage(form, "Submitted successfully!", "good");
}


function bookSlot(form) {
 
  let chosen = form.querySelector("input[name='ptmSlot']:checked");
  if (chosen == null) {
   
    return showMessage(form, "No slot is left to book.", "warning");
  }

 
  let label = chosen.parentElement;
  label.style.opacity = "0.5"; 
  label.insertAdjacentHTML("beforeend", "<br><b style='color:#ff6b6b'>BOOKED</b>");
  chosen.disabled = true;


  let nextFree = form.querySelector("input[name='ptmSlot']:not(:disabled)");
  if (nextFree) {
    nextFree.checked = true;
  }
  return showMessage(form, "Slot booked!", "good");
}



let textBoxes = document.querySelectorAll("textarea");
for (let i = 0; i < textBoxes.length; i++) {
  let box = textBoxes[i];
  let counter = document.createElement("p"); 
  counter.innerHTML = "0 / 200";
  counter.style.fontSize = "12px";
  counter.style.margin = "2px 0 0 0";
  box.maxLength = 200; 
  box.after(counter); 
  
  box.addEventListener("input", function () {
    counter.innerHTML = box.value.length + " / 200";
  });
}

let startButtons = document.querySelectorAll(".filterOption input:checked");
for (let i = 0; i < startButtons.length; i++) {
  filterItems(startButtons[i]);
}
