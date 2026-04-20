function consent(consentResult) {
	
	const submitButton = document.getElementById('submitButton');
	
    if (consentResult === "false" || consentResult === "") {
        if (consentResult == "false") {
            document.getElementById('no').checked = true;
						submitButton.disabled = false;
        }
    }
}

function toggleSubmitButton() {
    const yesRadio = document.getElementById('yes');
    const noRadio = document.getElementById('no');
    const submitButton = document.getElementById('submitButton');

    if (yesRadio.checked || noRadio.checked) {
        submitButton.disabled = false;
    } else {
        submitButton.disabled = true;
    }
}
