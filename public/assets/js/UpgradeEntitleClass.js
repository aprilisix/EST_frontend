var startDate = null;
var endDate = null;
var startDateEdit = null;
var endDateEdit = null;

$(document).ready(function() {
	startDate = flatpickr("#startDate", {
		enableTime: false,
		dateFormat: "d/m/Y",
		onChange: function(selectedDates, dateStr) {
			var minDate = dateStr || null;
			endDate.set('minDate', minDate);
		}
	});

	endDate = flatpickr("#endDate", {
		enableTime: false,
		dateFormat: "d/m/Y"
	});

	startDateEdit = flatpickr("#edit-startDate", {
		enableTime: false,
		dateFormat: "d/m/Y",
		onChange: function(selectedDates, dateStr) {
			var minDate = dateStr || null;
			endDateEdit.set('minDate', minDate);
		}
	});

	endDateEdit = flatpickr("#edit-endDate", {
		enableTime: false,
		dateFormat: "d/m/Y"
	});
});

function handle_action(txid, perno, entitleClass, startDate, endDate, empLevel, createTimestamp, createBy, modTimestamp, modBy) {
	console.log("PerNo", perno);
	console.log("txid", txid);

	if (txid) {
		document.getElementById("edit-txid").value = txid;
		document.getElementById("delete-txid").value = txid;
	}

	if (perno) {
		document.getElementById("edit-perno").value = perno;
		document.getElementById("edit-perno-p").innerHTML = perno;
	}

	if (startDate) {
		startDateEdit.setDate(startDate, true);
	}

	if (endDate) {
		endDateEdit.setDate(endDate, true);
	}

	if (entitleClass) {
		let selectElement = document.getElementById("edit-entitleClass");
		selectElement.value = entitleClass;
		selectElement.dispatchEvent(new Event('change', { bubbles: true, cancelable: true }));
	}

	if (empLevel) {
		document.getElementById("edit-empLevel").value = empLevel.trim();
	}

	if (createTimestamp) {
		document.getElementById("edit-createTimestamp").innerHTML = createTimestamp;
	}

	if (createBy) {
		document.getElementById("edit-createBy").innerHTML = createBy;
	}

	if (modTimestamp) {
		document.getElementById("edit-modTimestamp").innerHTML = modTimestamp;
	} else {
		document.getElementById("edit-modTimestamp").innerHTML = "";
	}

	if (modBy) {
		document.getElementById("edit-modBy").innerHTML = modBy;
	}
}

function del() {
	var perno = document.getElementById("edit-perno").value;
	var entitleClass = document.getElementById("edit-entitleClass").value;

	console.log("del perno", perno);
	console.log("del entitleClass", entitleClass);

	let text = "Pers No. " + perno + " " + "Entitle Class " + entitleClass;
	document.getElementById("delete-lebel").innerHTML = text;
}

document.getElementById("edit-empLevel").addEventListener("input", function(e) {
	this.value = this.value.replace(/[^0-9]/g, '');
});

document.getElementById("add-empLevel").addEventListener("input", function(e) {
	this.value = this.value.replace(/[^0-9]/g, '');
});

function changePage(perPage, currentPage) {
	console.log('perPage:', perPage, 'currentPage:', currentPage);
	document.getElementById('perPage').value = perPage;
	document.getElementById('currentPage').value = currentPage;
	document.getElementById('search-form').submit();
}

function form_validate_add() {
	var is_valid = true;
	var perNo = $('form#form_add').find('#perNo').val();
	var entitleClass = $('form#form_add').find('#entitleClass').val();
	var addEmpLevel = $('form#form_add').find('#add-empLevel').val();
	var startDate = $('form#form_add').find('#startDate').val();

	if (!perNo || !addEmpLevel || !startDate) {
		is_valid = false;
	}

	if (!entitleClass || entitleClass === '0') {
		is_valid = false;
	}

	if (!is_valid) {
		common_Noti('warning', 'Please enter the required fields');
	}

	if (is_valid) {
		document.getElementById('form_add').submit();
	}
}

function form_validate_edit() {
	var is_valid = true;
	var editEmpLevel = $('form#form-edit').find('#edit-empLevel').val();
	var editEntitleClass = $('form#form-edit').find('#edit-entitleClass').val();
	var editStartDate = $('form#form-edit').find('#edit-startDate').val();

	if (!editEmpLevel || !editStartDate) {
		is_valid = false;
	}

	if (!editEntitleClass || editEntitleClass === '0') {
		is_valid = false;
	}

	if (!is_valid) {
		common_Noti('warning', 'Please enter the required fields');
	}

	if (is_valid) {
		document.getElementById('form-edit').submit();
	}
}
function handleSubmit(formAction, formId, codeId, entitleClassId, empLevelId, startDateId, endDateId,action) {
	var perNo = ""
	const entitleClass = document.getElementById(entitleClassId).value;
	const empLevel = document.getElementById(empLevelId).value;
	const startDate = document.getElementById(startDateId).value;
	const endDate = document.getElementById(endDateId).value;
	const txid = document.getElementById("edit-txid").value;
	if(action==="add"){
		 perNo = document.getElementById(codeId).value;

	}else{
		console.log('codeId : ',codeId)
		perNo= document.getElementById(codeId).innerHTML;
	}

	
	$.ajax({
		url: formAction,
		type: 'POST',
		data: { code: perNo, action: 'is_exists', entitleClass: entitleClass, empLevel: empLevel, startDate: startDate, endDate: endDate,txid:txid },
		success: function(response) {
			console.log('response', response)
			if (response?.isExist) {
				common_Noti("error", "This code already exists");
			} else {
				if(action==="add"){
					 form_validate_add()

				}else{
					form_validate_edit()
				}
				
			}

		},
		error: function(xhr, status, error) {
			console.error("Error: " + error);
		}
	});
}