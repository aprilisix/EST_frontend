document.getElementById('addNewButton').addEventListener('click', function() {
	var myModal = new bootstrap.Modal(document.getElementById('editConfigModal'));
	document.getElementById("title-modal").innerText = "Add City Airport";

	myModal.show();
	document.getElementById("action").value = "add";
	console.log('actionInput Add', document.getElementById("action"))
	var input = document.getElementById("form-input-airportcode");
	var span = document.getElementById("span-airportcode");
	input.type = "text";
	span.style.display = "none";
	span.innerText = "";
	document.getElementById("form-button-del").style.display = "none"
	default_value("", "", "", "", "", "", "")
});


function handleEditData(airportCode, thDomestic, enableFlag, cityCode, countryCode, cityName, destAirport) {
	var actionInput = document.getElementById("action");
	actionInput.value = "edit"
	console.log('actionInput Edit', actionInput)
	document.getElementById("title-modal").innerText = "Edit City Airport";
	var input = document.getElementById("form-input-airportcode");
	var span = document.getElementById("span-airportcode");
	input.type = "hidden";
	span.style.display = "inline";
	document.getElementById("form-button-del").style.display = "inline"
	span.innerText = airportCode;
	default_value(airportCode, thDomestic, enableFlag, cityCode, countryCode, cityName, destAirport)

}

function default_value(airportCode, thDomestic, enableFlag, cityCode, countryCode, cityName, destAirport) {

	document.getElementById("form-input-airportcode").value = airportCode;

	if (thDomestic === 'DOM') {
		thDomestic = 'Y';
	} else if (thDomestic === 'INTER') {
		thDomestic = 'N';
	}

	let selectElementThdomestic = document.getElementById("form-select-thdomestic");
	selectElementThdomestic.value = thDomestic;
	selectElementThdomestic.dispatchEvent(new Event('change', { bubbles: true, cancelable: true }));


	let selectElementEnableFlag = document.getElementById("form-select-enableflag");
	selectElementEnableFlag.value = enableFlag;
	selectElementEnableFlag.dispatchEvent(new Event('change', { bubbles: true, cancelable: true }));


	document.getElementById("form-input-citycode").value = cityCode;

	document.getElementById("form-input-countrycode").value = countryCode

	document.getElementById("form-input-cityname").value = cityName;

	document.getElementById("form-input-destairport").value = destAirport;

}

function del() {
	const airportCode = document.getElementById("form-input-airportcode").value;
	document.getElementById("text-delete").innerText = "Are you sure to delete AirPort Code " + airportCode + " ?"
	document.getElementById("form-delete-input-airportcode").value = airportCode;
}
function changePage(perPage, currentPage) {
	document.getElementById('perPage').value = perPage;
	document.getElementById('currentPage').value = currentPage;
	document.getElementById('search_form').submit();
}


$('#form-input-airportcode').bind('keypress', function(e) {
	return common_Validate(e, 'STRING_ONLY');
});

$('#form-input-citycode').bind('keypress', function(e) {
	return common_Validate(e, 'STRING_ONLY');
});

$('#form-input-countrycode').bind('keypress', function(e) {
	return common_Validate(e, 'NUMBER_AND_STRING_AND_SPECIAL');
});


function validate_code(e) {
	e.value = common_ConvertStringUppercase(e.value);
}

function validate_desc(e) {
	e.value = common_ConvertStringUppercase(e.value);
}
function handleSubmit(formAction, formId, codeId) {
	var code = ""
	const action = document.getElementById("action").value
	console.log('action : ', action)
	if (action === "add") {
		code = document.getElementById(codeId).value;
	} else {
		code = document.getElementById("span-airportcode").textContent;
	}
	console.log('code : ', code)
	const airPortCode = document.getElementById("form-input-airportcode").value;
	const thdomestic = document.getElementById("form-select-thdomestic").value;
	const enableflag = document.getElementById("form-select-enableflag").value;
	const countrycode = document.getElementById("form-input-countrycode").value;
	const cityname = document.getElementById("form-input-cityname").value;
	const destairport = document.getElementById("form-input-destairport").value;
	console.log("Airport Code:", airPortCode, "Thai Domestic:", thdomestic, "Enable Flag:", enableflag, "Country Code:", countrycode, "City Name:", cityname, "Destination Airport:", destairport);
	let isSubmit = true;
	if (!airPortCode || !airPortCode ||!thdomestic || !enableflag || !countrycode || !cityname ) {
		isSubmit = false;
		common_Noti("warning", "Please enter require field");
	}
	
	console.log('isSubmit : ',isSubmit);
	if(isSubmit){
		$.ajax({
			url: formAction,
			type: 'POST',
			data: { code: code, action: 'is_exists' },
			success: function(response) {
				console.log('response', response)
				if (action === "add") {
					if (response?.isExist) {
						common_Noti("error", "This code already exists");
					} else {
						document.getElementById(formId).submit();
					}
				} else {

					if (isSubmit) {
						document.getElementById(formId).submit();
					}

				}


			},
			error: function(xhr, status, error) {
				console.error("Error: " + error);
			}
		});
	}

}