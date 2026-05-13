let currentStep = 0;
const boxes = document.querySelectorAll('.box');

function nextstep() {
    boxes.forEach(box => box.classList.remove('active'));

    if (currentStep === 0) {
        currentStep++;
    } 
    else if (currentStep === 1) {
        let a = parseFloat(document.getElementById('a').value);
        let b = parseFloat(document.getElementById('b').value);

        if (isNaN(a) || isNaN(b)) {
            alert("Kripya dono numbers bharein!");
            currentStep = 0;
        } else {
            currentStep++;
        }
    } 
    else if (currentStep === 2) {
        let a = parseFloat(document.getElementById('a').value);
        let b = parseFloat(document.getElementById('b').value);
        let resultText = "";

        if (a > b) {
            resultText = "A (" + a + ") bada hai B se.";
        } else if (b > a) {
            resultText = "B (" + b + ") bada hai A se.";
        } else {
            resultText = "Dono barabar hain.";
        }

        document.getElementById('result').innerText = "Result: " + resultText;
        currentStep++;
    } 
    else {
       
        currentStep = 0;
        document.getElementById('result').innerText = "";
    }

   
    if (boxes[currentStep]) {
        boxes[currentStep].classList.add('active');
    }
}