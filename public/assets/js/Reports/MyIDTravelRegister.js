function changePage(perPage, currentPage) {
	onLoading()
	console.log('perPage',perPage)
	console.log('currentPage',currentPage)
	document.getElementById('perPage').value = perPage;
	document.getElementById('currentPage').value = currentPage;

	document.getElementById('myForm').submit();


}


document.addEventListener('DOMContentLoaded', function() {
	document.querySelectorAll('[data-bs-toggle="modal"]').forEach(function(button) {
		button.addEventListener('click', function() {
			var perNo = this.getAttribute('data-per-no');
			document.getElementById('modalPerNo').textContent = perNo;
		});
	});
});
$(document).ready(function() {
	var updateForm = $('#updateForm');
	var perNoInput = $('#perNo');
	var registerDateInput = $('#registerDate');
	var txIdInput = $('#txId');
	var updateTypeInput = $('#updateType');

	$('[data-bs-target="#selectDateModal"]').on('click', function() {
		var perNo = $(this).data('per-no');
		var txId = $(this).data('tx-id');
		var registerDate = $(this).text().trim() === 'Select Date' ? '' : $(this).text().trim();

		perNoInput.val(perNo);
		registerDateInput.val(registerDate);
		txIdInput.val(txId);
		updateTypeInput.val('update');
	});
});

/*$(document).ready(function() {
	var sentEmailForm = $('#sentEmailForm');
	var txidForSent = $('#txidForSent');
	var updateTypeInputForSent = $('#updateTypeForSent');

	$('#checkboxForSent').on('click', function() {
		var txid = $(this).data('txid-for-sent');

		txidForSent.val(txid);
		updateTypeInputForSent.val('sendEmail');
	});

	sentEmailForm.on('submit', function(e) {

		//alert('sentEmailForm');
		e.preventDefault();

		var txidForSent = txidForSent.val();
		var updateTypeForSent = updateTypeInputForSent.val();

		$.ajax({
			url: formAction,
			method: 'POST',
			contentType: 'application/x-www-form-urlencoded',
			data: {
				'txid': txidForSent,
				'updateType': updateTypeForSent
			},
			dataType: 'json',
			success: function(
				response) {
				console
					.log(
						'Email Response:',
						response);
				if (response.success) {
					console
						.log('Email sent successfully.');
				} else {
					console
						.log(
							'Failed to send email:',
							response.error);
				}
				$(
					'#confirmSendEmail')
					.modal(
						'hide');
			},
			error: function(
				xhr,
				status,
				error) {
				console
					.error(
						'AJAX Error:',
						status,
						error);
				console
					.log(
						'Response Text:',
						xhr.responseText);
			}
		});

	});
});*/
function default_values(filterRegisterDate, filterPerNo, filterFunction, filterDoe, filterDot, filterShowOnlyNotRegister) {
	if (filterRegisterDate !== null && filterRegisterDate !== "null" && filterRegisterDate !== "") {
		let selectElement = document.getElementById("filter-registerDate");
		selectElement.value = filterRegisterDate;
		selectElement.dispatchEvent(new Event('change', { bubbles: true, cancelable: true }));
	}
	if (filterPerNo !== null && filterPerNo !== "null" && filterPerNo !== "") {
		document.getElementById("filter-perNo").value = filterPerNo;
	}
	if (filterFunction !== null && filterFunction !== "null" && filterFunction !== "") {
		let selectElement = document.getElementById("filter-function");
		selectElement.value = filterFunction;
		selectElement.dispatchEvent(new Event('change', { bubbles: true, cancelable: true }));
	}
	if (filterDoe !== null && filterDoe !== "null" && filterDoe !== "") {
		let selectElement = document.getElementById("filter-doe");
		selectElement.value = filterDoe;
		selectElement.dispatchEvent(new Event('change', { bubbles: true, cancelable: true }));
	}
	if (filterDot !== null && filterDot !== "null" && filterDot !== "") {
		let selectElement = document.getElementById("filter-dot");
		selectElement.value = filterDot;
		selectElement.dispatchEvent(new Event('change', { bubbles: true, cancelable: true }));
	}
	if (filterShowOnlyNotRegister !== null && filterShowOnlyNotRegister !== "null" && filterShowOnlyNotRegister !== "") {
		console.log('filterShowOnlyNotRegister', filterShowOnlyNotRegister)
		if (filterShowOnlyNotRegister === "on") {
			document.getElementById("filter-showOnlyNotRegister").checked = true;
		}

	}

}
function sendId(id, formAction,sendMailDate) {
	let loadingContainer = document.getElementById("loading-container");

	// HTML ของ Loading Modal
	let loadingModalHTML = `
	    <div id="loadingModal">
	        <div class="loading-content">
	            <div class="spinner"></div>
	            <p>Loading...</p>
	            <br />
	        </div>
	    </div>
	`;

	// เพิ่ม HTML ลงไปใน #loading-container
	loadingContainer.innerHTML = loadingModalHTML;
	$.ajax({
		url: formAction,
		type: 'POST',
		data: { id: id, action: 'getFamily' },  // Send the ID as data
		success: function(response) {
			let modal = document.getElementById("loadingModal");
			modal.style.display = "none";
			console.log('response', response)
			const emp = response.find((i) => i.familyCode === "EMP");
			console.log("emp : ", emp)
			var birthDate = new Date(emp.birthdate);
			var today = new Date();
			var age = today.getFullYear() - birthDate.getFullYear();
			var monthDifference = today.getMonth() - birthDate.getMonth();

			if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthDate.getDate())) {
				age--;
			}
			document.getElementById('modalPersonnel').textContent = emp.employeeNo
			document.getElementById('modalTerminateDate').textContent = emp.terminateDate
			document.getElementById('emp-name').textContent = emp.salutationDescGlobal + " " + emp.firstNameGlobal + " " + emp.lastNameGlobal
			document.getElementById('modalFunction').textContent = emp.departmentDescGlobal
			document.getElementById('modalDOB').textContent = emp.birthdate
			document.getElementById('modalDOE').textContent = emp.joinDate
			document.getElementById('modalAge').textContent = age
			document.getElementById('modalPhone').textContent = emp.mobileNumber
			document.getElementById('modalEmail').textContent = emp.personalEmail
			document.getElementById('modalSendEmailDate').textContent = sendMailDate
			$("#familyTableBody").empty();
			response.forEach(function(item) {
				console.log("item", item)
				if (item.familyCode !== "EMP") {
					var row = `<div class="row">
                                <div>${item.salutationDescGlobal || ''}</div>
                                <div>${item.lastNameGlobal || ''}</div>
                                <div>${item.middleName || ''}</div>
                                <div>${item.firstNameGlobal || 'N/A'}</div>
                                <div>${item.birthdate || ''}</div>
                                <div>${item.familyCode || ''}</div>
                           </div>`;
					$("#familyTableBody").append(row);
				}
			});
		},
		error: function(xhr, status, error) {
			console.error("Error: " + error);
			let modal = document.getElementById("loadingModal");
			modal.style.display = "none";
		}
	});
}

function submitFormExportExcel() {

	document.getElementById("export-excel-action-registerDate").value = document.getElementById("filter-registerDate").value;
	document.getElementById("export-excel-action-perNo").value = document.getElementById("filter-perNo").value;
	document.getElementById("export-excel-action-function").value = document.getElementById("filter-function").value;
	document.getElementById("export-excel-action-doe").value = document.getElementById("filter-doe").value;
	document.getElementById("export-excel-action-dot").value = document.getElementById("filter-dot").value;
	document.getElementById("export-excel-action-showOnlyNotRegister").value = document.getElementById("filter-showOnlyNotRegister").checked;
	document.getElementById('exportExcelForm').submit();
}
function submitFormExportCSV() {

	document.getElementById("export-csv-action-registerDate").value = document.getElementById("filter-registerDate").value;
	document.getElementById("export-csv-action-perNo").value = document.getElementById("filter-perNo").value;
	document.getElementById("export-csv-action-function").value = document.getElementById("filter-function").value;
	document.getElementById("export-csv-action-doe").value = document.getElementById("filter-doe").value;
	document.getElementById("export-csv-action-dot").value = document.getElementById("filter-dot").value;
	document.getElementById("export-csv-action-showOnlyNotRegister").value = document.getElementById("filter-showOnlyNotRegister").checked;
	document.getElementById('exportCSVForm').submit();
}


function handleSentEmail(fullUrl) {
	let selectedValues = Array.from(document.querySelectorAll('input[name="txidForSent"]:checked'))
		.map(checkbox => checkbox.value);
	console.log("selectedValues : ",selectedValues);
	console.log("fullUrl : ",fullUrl);
	for (let i = 0; i < selectedValues.length; i++) {
		$.ajax({
			url: fullUrl,
			method: 'POST',
			contentType: 'application/x-www-form-urlencoded',
			data: {
				'txid': selectedValues[i],
				'updateType': "send_email"
			},
			dataType: 'json',
			success: function(response) {
				console.log('Email Response:', response);
				if (response.success) {
					console.log('Email sent successfully.');
				} else {
					console.log('Failed to send email:', response.error);
				}
				$('#confirmSendEmail').modal('hide');
			},
			error: function(xhr, status, error) {
				console.error('AJAX Error:', status, error);
				console.log('Response Text:', xhr.responseText);
			}
		});
	}

}
