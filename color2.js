let changecolor1=()=>{
    document.getElementById("focus1").style.backgroundColor="yellow"
}

let changecase=()=>{
   document.getElementById("blurInput").onblur = function () {
  this.value = this.value.toUpperCase();}
}