
// 🔹 onload
function pageLoaded(){
    alert("Page Loaded Successfully");

    // Prepopulate
    // document.getElementById("name").value = "Mani";
}

// 🔹 onfocus
function focusField(el){
    el.style.background = "lightblue";
}

// 🔹 onblur
function blurField(el){
    el.style.background = "white";
}

// 🔹 onkeyup (live text length)
function showLength(el){
    document.getElementById("msg").innerText =
        "Length: " + el.value.length;
}

// 🔹 onkeypress (masking numbers only)
function allowOnlyNumbers(e){
    if(e.key < '0' || e.key > '9'){
        e.preventDefault();
    }
}

// 🔹 onkeyup (live validation)
function liveAgeCheck(el){
    if(isNaN(el.value)){
        el.style.border = "2px solid red";
    } else {
        el.style.border = "2px solid green";
    }
}

// 🔹 onchange
function countryChanged(el){
    alert("Selected: " + el.value);
}

// 🔹 onclick
function buttonClick(){
    console.log("Button Clicked");
}

// 🔹 onmouseover
function hoverTitle(el){
    el.style.color = "red";
}

// 🔹 onmouseout
function normalTitle(el){
    el.style.color = "black";
}

// 🔹 onsubmit (validation)
function validateForm(){
    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;

    if(name.trim() === ""){
        alert("Name required");
        return false;
    }

    if(isNaN(age) || age === ""){
        alert("Invalid age");
        return false;
    }

    alert("Form Submitted!");
    return true;
}