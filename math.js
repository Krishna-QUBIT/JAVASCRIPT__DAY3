// console.log("Random:", Math.random());              // 0 to 1
// console.log("Round:", Math.round(4.6));             // 5
// console.log("Absolute:", Math.abs(-10));            // 10
// console.log("Floor:", Math.floor(4.9));             // 4
// console.log("Ceil:", Math.ceil(4.1));               // 5
// console.log("Min:", Math.min(10, 5, 20));           // 5
// console.log("Max:", Math.max(10, 5, 20));           // 20
// console.log("Power:", Math.pow(2, 3));              // 8
// console.log("Square Root:", Math.sqrt(16));         // 4


try {
  let x = y + 10;   // y is not defined (error)
} catch (err) {
  console.log("Error occurred:", err.message);
} finally {
  console.log("This will always run");
}




function check() {
  try {
    let num = document.getElementById("num").value;

    if (num == "") {
      throw "Input is empty";
    }

    if (isNaN(num)) {
      throw "Not a number";
    }

    alert("Valid number: " + num);

  } catch (err) {
    alert("Error: " + err);
  } finally {
    console.log("Validation complete");
  }
}


try {
  let age = -5;

  if (age < 0) {
    throw "Age cannot be negative";
  }

} catch (e) {
  console.log(e);
}

try {
  let marks = 105;

  if (marks < 0) throw "Marks cannot be negative";
  if (marks > 100) throw "Marks cannot exceed 100";

  console.log("Valid marks");

} catch (e) {
  console.log("Error:", e);
}


try {
  console.log("Try block");
} catch (e) {
  console.log("Catch block");
} finally {
  console.log("Finally block always runs");
}

function divide(a, b) {
  try {
    if (b == 0) {
      throw "Cannot divide by zero";
    }

    return a / b;

  } catch (e) {
    console.log("Error:", e);
  } finally {
    console.log("Operation attempted");
  }
}



try {
  undefinedFunction();
} catch (e) {
  console.log(e.name);
  console.log(e.message);
}