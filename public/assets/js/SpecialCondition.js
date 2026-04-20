var startDate = null;
var endDate = null;

$(document).ready(function() {
	startDate = flatpickr("#startDate", {
		enableTime: false,
		dateFormat: "d/m/Y",
		onChange: function(selectedDates, dateStr) {
			var minDate = dateStr || null;
			endDate.set('minDate', minDate);
		},
	});

	endDate = flatpickr("#endDate", {
		enableTime: false,
		dateFormat: "d/m/Y"
	});
});

function pageload(txid, perNo, staffName, staffFunction, specialCode, startDateVal, endDateVal, ticketType, fams, specialRemark, created_date, created_by, mod_date, mod_by) {
	if ('null' !== txid) {
		$('form#manage_form').find('#txid').val(txid);
		$('form#manage_form').find('#perNo').val(perNo);
		document.getElementById("perNoLabel").innerHTML = perNo;
		$('form#manage_form').find('#staffName').val(staffName);
		$('form#manage_form').find('#function').val(staffFunction);
		$('form#manage_form').find('#specialCode').val(specialCode).trigger('change.select2');
		$('form#manage_form').find('#startDate').val(startDateVal);
		$('form#manage_form').find('#endDate').val(endDateVal);

		if (startDateVal && startDate) {
			startDate.setDate(startDateVal, true, "d/m/Y");
			if (endDate) {
				endDate.set('minDate', startDateVal);
			}
		}
		if (endDateVal && endDate) {
			endDate.setDate(endDateVal, true, "d/m/Y");
		}
		const ticket = []
		ticket.push(ticketType)
		console.log("ticket : ", ticket)
		$('form#manage_form').find('#ticketType').val(ticketType).trigger('change');
		$('form#manage_form').find('#specialRemark').val(specialRemark);
		$('form#manage_form').find('#created_date').text(created_date);
		$('form#manage_form').find('#created_by').text(created_by);
		$('form#manage_form').find('#mod_date').text(mod_date);
		$('form#manage_form').find('#mod_by').text(mod_by);

		//Checkbox
		var f = fams.split(",");
		for (var i = 0; i < f.length; i++) {
			var inputElements = document.getElementsByClassName('family');
			for (var j = 0; inputElements[j]; ++j) {
				var v = $('form#manage_form').find('#fams_' + j).val();
				if (f[i] === v) {
					$('form#manage_form').find('#fams_' + j).prop('checked', 'checked');
				}
			}
		}
	}

	if (perNo && 'null' !== perNo) {
		$('form#manage_form').find('#perNo').val(perNo);
	}

	if (staffName && staffName !== 'null null' && staffName !== 'null' && staffName !== null) {
		$('form#manage_form').find('#staffName').val(staffName);
		document.getElementById("staffNameLabel").innerHTML = staffName;
	} else {
		$('form#manage_form').find('#staffName').val('');
		document.getElementById("staffNameLabel").innerHTML = '-';
	}

	if (staffFunction && 'null' !== staffFunction) {
		$('form#manage_form').find('#function').val(staffFunction);
		document.getElementById("functionLabel").innerHTML = staffFunction;
	}
}

$('#perNo').bind('keypress', function(e) {
	return common_Validate(e, 'NUMBER_AND_STRING');
});

function validate_perno(e) {
	e.value = common_ConvertStringUppercase(e.value);
}

function validate_staffName(e) {
	e.value = common_ConvertStringUppercase(e.value);
}

function validate_function(e) {
	e.value = common_ConvertStringUppercase(e.value);
}

function del() {
	var perno = document.getElementById("perNo").value;
	let text = "Pers No." + perno;
	document.getElementById("delete-lebel").innerHTML = text;
}

function search_perno(action, txid) {
	var perNoValue = document.getElementById('perNo').value;
	var baseUrl = `/HREST/E-Staff/Settings/Master/SpecialID?action=${action}`;
	if (txid) {
		baseUrl = baseUrl + `&txid=${txid}`;
	}

	if (perNoValue) {
		baseUrl = baseUrl + "&perno=" + encodeURIComponent(perNoValue);
	}

	document.getElementById('searchButton').href = baseUrl;
	window.location.href = baseUrl;
}

function changePage(perPage, currentPage) {
	document.getElementById('perPage').value = perPage;
	document.getElementById('currentPage').value = currentPage;
	document.getElementById('search-form').submit();
}

function exportExcel() {
	document.getElementById('export-keyword').value = document.getElementById('keyword').value;
	document.getElementById('export-form').submit();
}

function form_validate() {
	var is_valid = true;
	var specialCode = $('form#manage_form').find('#specialCode').val();
	var startDate = $('form#manage_form').find('#startDate').val();
	var ticketType = $('form#manage_form').find('#ticketType').val();

	if (!specialCode || specialCode === '0') {
		is_valid = false;
	}
	if (!startDate) {
		is_valid = false;
	}
	if (!ticketType || ticketType === '0') {
		is_valid = false;
	}

	if (!is_valid) {
		common_Noti('warning', 'Please enter the required fields');
	}

	if (is_valid) {
		document.getElementById('manage_form').submit();
	}
}
function handleSpecialCodeChange(value) {
	const tableWrapper = document.getElementById('tableWrapper');
	if (value === "NO_CHD") {
		tableWrapper.style.display = "block"; // แสดง
	} else {
		tableWrapper.style.display = "none"; // ซ่อน
	}
}

//function handleSelectTicketType() {
//	const ticketSelect = document.getElementById('ticketType');
//
//
//	const selectedValues = Array.from(ticketSelect.selectedOptions).map(opt => opt.value);
//	console.log('selectedValues', selectedValues)
//	const ticket = []
//
//
//
//	if (selectedValues.includes('ALL')) { // 'ALL' คือ option แรกที่ใช้ value เดียวกับ R1100
//		// เลือกทั้งหมด
//		console.log("ticketSelect.options : ", ticketSelect.options)
//		for (let i = 0; i < ticketSelect.options.length; i++) {
//			console.log(ticketSelect.options[i])
//			ticket.push(ticketSelect.options[i].value);
//		}
//		console.log("ticket : ", ticket)
//		$('form#manage_form').find('#ticketType').val(ticketType).trigger('change');
//	}
//
//}

