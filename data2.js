// Mouseover
document.getElementById("mouseoverBtn").onmouseover = function () {
  this.style.backgroundColor = "green";
};

// Mouseout
document.getElementById("mouseoutBtn").onmouseout = function () {
  this.style.backgroundColor = "blue";
};

// Click
document.getElementById("clickBtn").onclick = function () {
  this.style.backgroundColor = "orange";
};

// Double click
document.getElementById("dblclickBtn").ondblclick = function () {
  this.style.backgroundColor = "purple";
};

// Focus
document.getElementById("focusInput").onfocus = function () {
  this.style.backgroundColor = "yellow";
};

// Blur
document.getElementById("blurInput").onblur = function () {
  this.value = this.value.toUpperCase();
};

