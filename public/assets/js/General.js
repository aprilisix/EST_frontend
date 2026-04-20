function handleRunJob(baseUrl, jobType, currentUser) {
	let perno = "";
	let fullUrl = baseUrl;
	if (jobType === "SyncExStaff") {
		//perno = document.getElementById("sync-ex-staff").value;
		if (currentUser !== "" && currentUser !== null) {
			fullUrl = baseUrl + "&currentUser=" + currentUser;
		}
	} else if (jobType === "RegisterChild") {
		perno = document.getElementById("register-child").value;
		if (perno !== "" && perno !== null) {
			fullUrl = baseUrl + "?employeeNo=" + perno + "&currentUser=" + currentUser;
		}
	} else if (jobType === "UpdateFamilyPerno") {
		//        perno = document.getElementById("update-family-perno").value;
		if (currentUser !== "" && currentUser !== null) {
			fullUrl = baseUrl + "?currentUser=" + currentUser;
		}
	} else if (jobType === "GenerateTicketE-Staff") {
		perno = document.getElementById("generate-ticket-rights-e-staff").value;
		if (perno !== "" && perno !== null) {
			fullUrl = fullUrl + "&perno=" + perno + "&currentUser=" + currentUser;
		}


	} else if (jobType === "GenerateTicketEx-Staff") {
		perno = document.getElementById("generate-ticket-rights-ex-staff").value;
		if (perno !== "" && perno !== null) {
			fullUrl = fullUrl + "&perno=" + perno + "&currentUser=" + currentUser;
		}
	}else if(jobType === "RemoveChildActive") {
		perno = document.getElementById("remove-child-active").value;
		if (currentUser !== "" && currentUser !== null) {
			fullUrl = baseUrl + "&perno=" + perno+ "&currentUser=" + currentUser;
		}
	}else if(jobType === "RemoveChildExStaff") {
		perno = document.getElementById("remove-child-ex-staff").value;
		if (currentUser !== "" && currentUser !== null) {
			fullUrl = baseUrl + "&perno=" + perno+ "&currentUser=" + currentUser;
		}
	}
		
	




	window.open(fullUrl, '_blank');
}
function checkInputValue(inputId, buttonId) {
	const input = document.getElementById(inputId);
	const button = document.getElementById(buttonId);

	if (input && button) {
		button.disabled = input.value.trim() === "";
	}
}

// เรียกเมื่อโหลดหน้า
window.onload = function () {
	checkInputValue("generate-ticket-rights-e-staff", "btn-e-staff");
	checkInputValue("generate-ticket-rights-ex-staff", "btn-ex-staff");
}