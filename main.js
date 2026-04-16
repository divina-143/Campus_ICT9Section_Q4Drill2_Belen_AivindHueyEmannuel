function checkHeat() {

    let temp = parseFloat(document.getElementById("temp").value);
    let humid = parseFloat(document.getElementById("humid").value);

    if (isNaN(temp) || isNaN(humid)) {
        document.getElementById("output").innerHTML = "Please enter valid numbers.";
        return;
    }

    let heatIndex = temp + (0.33 * humid) - 4;

    let status = "";

    if (heatIndex <= 27) {
        status = "Comfortable / Cool";
    } 
    else if (heatIndex <= 32) {
        status = "Warm";
    } 
    else if (heatIndex <= 37) {
        status = "Hot";
    } 
    else if (heatIndex <= 41) {
        status = "Very Hot / Caution";
    } 
    else {
        status = "Extreme Heat / Danger";
    }

    document.getElementById("output").innerHTML =
        "Heat Index: " + heatIndex.toFixed(1) + "°C<br>" + status;
}

function showNote() {
    document.getElementById("note").innerHTML =
        "Enter temperature (°C) and humidity (%), then click the button to calculate heat index.";
}