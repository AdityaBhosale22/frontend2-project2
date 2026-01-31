const emailInput = document.getElementById('emailInput');
const passInput = document.getElementById('passInput');
const emailError = document.getElementById('emailError');
const passError = document.getElementById('passError');
const successMsg = document.getElementById('successMsg');
const submitBtn = document.getElementById('submitBtn');

function validateForm() {
    const emailVal = emailInput.value;
    const passVal = passInput.value;

    const isEmailValid = emailVal.length > 3 && emailVal.includes('@') && emailVal.includes('.');

    const isPassValid = passVal.length > 8;

    emailError.style.display = isEmailValid ? 'none' : 'block';

    passError.style.display = isPassValid ? 'none' : 'block';

    if (isEmailValid && isPassValid) {
        successMsg.style.display = 'block';
    } else {
        successMsg.style.display = 'none';
    }
}

emailInput.addEventListener('input', validateForm);
passInput.addEventListener('input', validateForm);


submitBtn.addEventListener('click', () => {
    const isEmailValid = emailInput.value.length > 3 && emailInput.value.includes('@') && emailInput.value.includes('.');
    const isPassValid = passInput.value.length > 8;

    if (isEmailValid && isPassValid) {
        const confirmAction = confirm("Are you sure you want to sign up?");
        if (confirmAction) {
            alert("Successful signup!");
            emailInput.value = "";
            passInput.value = "";
        } else {
            emailInput.value = "";
            passInput.value = "";
            validateForm();
        }
    } else {
        alert("Please fix the errors before submitting.");
    }
});