// Show only one type of rule
function showRules(type) {
  var cards = document.getElementsByClassName("card");
  for (var i = 0; i < cards.length; i++) {
    if (type == "all" || cards[i].className.indexOf(type) != -1) {
      cards[i].style.display = "block";
    } else {
      cards[i].style.display = "none";
    }
  }
}

// Count the checked boxes
function countChecks() {
  var boxes = document.getElementsByClassName("tick");
  var total = 0;
  for (var i = 0; i < boxes.length; i++) {
    if (boxes[i].checked) {
      total = total + 1;
    }
  }
  document.getElementById("bar").value = total;
  if (total == 5) {
    document.getElementById("result").innerHTML = "5 of 5 done. Ready to submit!";
  } else {
    document.getElementById("result").innerHTML = total + " of 5 done";
  }
}

// Copy a citation
function copyText(id) {
  var text = document.getElementById(id).innerHTML;
  navigator.clipboard.writeText(text);
  alert("Copied!");
}