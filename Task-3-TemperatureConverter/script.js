
// Getting HTML Elements

const temperature = document.getElementById("temperature");
const unit = document.getElementById("unit");

const convertBtn = document.getElementById("convertBtn");
const resetBtn = document.getElementById("resetBtn");

const celsiusOutput = document.getElementById("celsius");
const fahrenheitOutput = document.getElementById("fahrenheit");
const kelvinOutput = document.getElementById("kelvin");

const errorMessage = document.getElementById("errorMessage");

// Temperature Conversion Function

convertBtn.addEventListener("click", function () {

    const inputValue = temperature.value.trim();
    const value = Number(inputValue);

    // Input Validation

    if (inputValue === "" || !Number.isFinite(value)) {
        showError("Please enter a valid numeric temperature.");
        return;
    }

    const selectedUnit = unit.value;

    let celsius;

    // Convert Input to Celsius

    if (selectedUnit === "C") {
        celsius = value;
    }

    else if (selectedUnit === "F") {
        celsius = (value - 32) * 5 / 9;
    }

    else if (selectedUnit === "K") {
        celsius = value - 273.15;
    }

    // Absolute Zero Validation

    if (celsius < -273.15) {
        showError(
            "Temperature cannot be below absolute zero (-273.15 °C)."
        );
        return;
    }

    // Convert Celsius to All Units

    const fahrenheit = (celsius * 9 / 5) + 32;
    const kelvin = celsius + 273.15;

    // Display Results

    celsiusOutput.textContent = celsius.toFixed(2) + " °C";

    fahrenheitOutput.textContent =
        fahrenheit.toFixed(2) + " °F";

    kelvinOutput.textContent =
        kelvin.toFixed(2) + " K";

    // Clear Error

    errorMessage.textContent = "";

});

// Error Function

function showError(message) {

    errorMessage.textContent = message;

    celsiusOutput.textContent = "-- °C";
    fahrenheitOutput.textContent = "-- °F";
    kelvinOutput.textContent = "-- K";

}

// Reset Function

resetBtn.addEventListener("click", function () {

    temperature.value = "";

    unit.value = "C";

    celsiusOutput.textContent = "-- °C";
    fahrenheitOutput.textContent = "-- °F";
    kelvinOutput.textContent = "-- K";

    errorMessage.textContent = "";

});
