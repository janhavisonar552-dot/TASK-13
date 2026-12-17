function checkNumber() {

    // Declaring variables
    const inputElement = document.getElementById("numberInput");

    let number = Number(inputElement.value);

    let remainder = number % 2;

    let message = "";

    // Checking whether input is valid
    if (inputElement.value.trim() === "" || !Number.isInteger(number)) {

        message = "Please enter a valid whole number.";

        document.getElementById("result").innerText = message;

        console.log(message);

    }

    // Checking even or odd
    else if (remainder === 0) {

        message = "The number " + number + " is even.";

        document.getElementById("result").innerText = message;

        console.log(message);

    }

    else {

        message = "The number " + number + " is odd.";

        document.getElementById("result").innerText = message;

        console.log(message);

    }
}