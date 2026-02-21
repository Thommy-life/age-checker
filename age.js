 document.getElementById('checkButton').addEventListener('click', function () {
            let age = prompt("Enter your age:");
            age = parseInt(age);
            let result = document.getElementById("result");

            if (isNaN(age) || age < 0) {
                result.textContent = "Invalid input. Please enter a valid age.";
            } else if (age >= 18) {
                result.textContent = "You are an adult.";
            } else {
                result.textContent = "You are a minor.";
            }
        });