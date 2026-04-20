function form_validate() {

	var is_valid = true;
	var perno = $('form#serviceCargoForm').find('#employeeNoInput').val();
	var airportFrom = $('form#serviceCargoForm').find('#airportFrom').val();
	var airportTo = $('form#serviceCargoForm').find('#airportTo').val();
	var serviceType = $('form#serviceCargoForm').find('#serviceType').val();
	var weight = $('form#serviceCargoForm').find('#weight').val();
	var content = $('form#serviceCargoForm').find('#content').val();
	var reason = $('form#serviceCargoForm').find('#reason').val();

	if ('' === perno || '' === airportFrom || null === airportFrom || '' === airportTo || null === airportTo || '' === serviceType || null === serviceType || '' === weight || '' === content || '' === reason) {
		is_valid = false;
		common_Noti('warning', 'Please enter the required field');
	}

	if (is_valid) {
		document.getElementById('serviceCargoForm').submit();
	}

}

document.addEventListener('DOMContentLoaded', function() {

	const editModal = document.getElementById('editMasterServiceCargo');
	const modalInstance = new bootstrap.Modal(editModal);
	const loadingModal = document.getElementById('loadingData');

	editModal.addEventListener('show.bs.modal', async function(event) {


		const button = event.relatedTarget;

		const txid = button.getAttribute('data-txid');
		const perno = button.getAttribute('data-perno');
		const airportFrom = button.getAttribute('data-airport-from');
		const airportTo = button.getAttribute('data-airport-to');
		const serviceType = button.getAttribute('data-service-type');
		const weight = button.getAttribute('data-weight');
		const content = button.getAttribute('data-content');
		const reason = button.getAttribute('data-reason');
		const approveDate = button.getAttribute('data-approve-date');
		const approveBy = button.getAttribute('data-approve-by');
		const cancelDate = button.getAttribute('data-cancel-date');
		const cancelBy = button.getAttribute('data-cancel-by');
		const createDate = button.getAttribute('data-create-date');
		const createBy = button.getAttribute('data-create-by');
		const updateDate = button.getAttribute('data-update-date');
		const updateBy = button.getAttribute('data-update-by');


		event.preventDefault();
		if (loadingModal) {
			loadingModal.style.display = 'block';
		}
		try {
			//			const apiUrl = `${baseUri}/HREST/api/ThaiTouch/employee?employee_no=${perno}`;
			//
			//			const response = await fetch(apiUrl, {
			//				method: 'GET',
			//				headers: {
			//					'Content-Type': 'application/json'
			//				}
			//			});
			//
			//			const data = await response.json();
			const formAction = document.getElementById("formAction").value;
			console.log('formAction : ', formAction);
			$.ajax({
				url: formAction,
				type: 'POST',
				data: { perNo: perno, action: 'getUser' },
				success: function(response) {
					console.log('action edit response', response)
					if (response) {
						if(response?.success==false){
							common_Noti('error', 'Employee has a disciplinary code');
						}else{
							document.getElementById('modalName').textContent = response.first_name_global + " " + response.last_name_global;
							document.getElementById('modalFunction').textContent = response.department_desc_global || "N/A";
						}
						
						

					} else {
						document.getElementById('modalName').textContent = 'Not found';
						document.getElementById('modalFunction').textContent = 'N/A';
					}

				},
				error: function(xhr, status, error) {
					console.error("Error: " + error);
				}
			});

		} catch (error) {
			console.error('Error fetching employee data:', error);
			document.getElementById('modalName').textContent = 'Error fetching data';
			document.getElementById('modalFunction').textContent = 'N/A';
		} finally {

			if (loadingModal) {
				const timeout = setTimeout(function() {
					loadingModal.style.display = 'none';
					clearTimeout(timeout);
				}, 100);
			}
		}

		document.getElementById('modalTxid').value = txid;
		document.getElementById('modalPerno').textContent = perno;
		document.getElementById('modalFrom').value = airportFrom;
		document.getElementById('modalTo').value = airportTo;
		document.getElementById('modalServiceType').value = serviceType;
		document.getElementById('modalWeight').value = weight;
		document.getElementById('modalContent').value = content;
		document.getElementById('modalReason').value = reason;
		// document.getElementById('modalApproveDate').textContent = approveDate;
		// document.getElementById('modalApproveBy').textContent = approveBy;
		document.getElementById('modalCancelDate').value = cancelDate;
		document.getElementById('modalCancelBy').textContent = cancelBy;
		document.getElementById('cancelByEdit').value = cancelBy;
		document.getElementById('modalCreateDate').textContent = createDate;
		document.getElementById('modalCreateBy').textContent = createBy;
		document.getElementById('modalUpdateDate').textContent = updateDate;
		document.getElementById('modalUpdateBy').textContent = updateBy;

		// const isApprovedOrCancelled = approveDate !== "" || cancelDate !== "";

		// document.getElementById('modalFrom').disabled = isApprovedOrCancelled;
		// document.getElementById('modalTo').disabled = isApprovedOrCancelled;
		// document.getElementById('modalServiceType').disabled = isApprovedOrCancelled;
		// document.getElementById('modalWeight').disabled = isApprovedOrCancelled;
		// document.getElementById('modalContent').disabled = isApprovedOrCancelled;
		// document.getElementById('modalReason').disabled = isApprovedOrCancelled;

		// const saveApproveButton = document.querySelector('.primary.button[data-bs-target="#confirmApprovedRequest"]');
		// const cancelRequestButton = document.querySelector('.delete.button[data-bs-target="#confirmCancelRequest"]');

		// if (isApprovedOrCancelled) {
		// 	saveApproveButton.style.display = 'none';
		// 	cancelRequestButton.style.display = 'none';
		// } else {
		// 	saveApproveButton.style.display = '';
		// 	cancelRequestButton.style.display = '';
		// }

		modalInstance.show();
	});
});



document.addEventListener('DOMContentLoaded', function() {
	const employeeNoInput = document.getElementById('employeeNoInput');
	const searchButton = document.getElementById('searchButton');
	const employeeName = document.getElementById('employeeName');
	const functionName = document.getElementById('functionName');
	const saveButton = document.getElementById('saveButton');


	searchButton.addEventListener('click', async function() {
		const employeeNo = employeeNoInput.value.trim();
		if (employeeNo === '') {
			alert('Please enter a Pers No.');
			return;
		}
		const formAction = document.getElementById("formAction").value;
		console.log('formAction : ', formAction);
		try {
			$.ajax({
				url: formAction,
				type: 'POST',
				data: { perNo: employeeNo, action: 'getUser' },
				success: function(response) {
					console.log('action add response', response)
					if(response?.success==false){
						common_Noti('error', 'Employee has a disciplinary code');
					}else{
						if (response && response.first_name_global && response.last_name_global) {

							employeeName.textContent = response.first_name_global + " " + response.last_name_global;
							functionName.textContent = response.department_desc_global || "N/A";
							saveButton.disabled = false;
						} else {
							employeeName.textContent = 'Not found';
							saveButton.disabled = true;
						}
					}


				},
				error: function(xhr, status, error) {
					console.error("Error: " + error);
				}
			});
			//		`${baseUri}/HREST/api/ThaiTouch/employee?employee_no=${employeeNo}`
			//			const apiUrl = formAction;
			//			const response = await fetch(apiUrl, {
			//				method: 'GET',
			//				headers: {
			//					'Content-Type': 'application/json'
			//				}
			//			});
			//
			//			if (!response.ok) {
			//				throw new Error(`HTTP error! status: ${response.status}`);
			//			}
			//
			//			const data = await response.json();

			//			if (data && data.first_name_global && data.last_name_global) {
			//
			//				employeeName.textContent = data.first_name_global + " " + data.last_name_global;
			//				functionName.textContent = data.department_desc_global || "N/A";
			//				saveButton.disabled = false;
			//			} else {
			//				employeeName.textContent = 'Not found';
			//				saveButton.disabled = true;
			//			}
		} catch (error) {
			console.error('Error fetching employee family data:', error);
			employeeName.textContent = 'Error fetching data';
			saveButton.disabled = true;
		}
	});
});


function changePage(perPage, currentPage) {
	console.log("perPage ",perPage)
	console.log("currentPage ",currentPage)
	document.getElementById('perPage').value = perPage;
	document.getElementById('currentPage').value = currentPage;
	document.getElementById('filter-form').submit();
}

document.addEventListener('DOMContentLoaded', function() {

	const currentPerPage = document.getElementById('currentPerPage').value;

	let perPageSelect = document.getElementById('perPage');
	perPageSelect.value = currentPerPage;
});


document.addEventListener('DOMContentLoaded', function() {

	document.querySelector('#confirmCancelRequest .primary.button').addEventListener('click', function() {

		document.getElementById('persNoEdit').value = document.getElementById('persNo').value;
		document.getElementById('currentPageEdit').value = document.getElementById('currentPage').value;
		document.getElementById('currentPerPageEdit').value = document.getElementById('currentPerPage').value;
		document.getElementById('cancelByEdit').value = document.getElementById('modalCancelBy').textContent;
		document.getElementById('actionType').value = "cancel";
		document.getElementById('editServiceCargoForm').submit();
	});


	document.querySelector('#confirmApprovedRequest .primary.button').addEventListener('click', function() {

		document.getElementById('currentPageEdit').value = document.getElementById('currentPage').value;
		document.getElementById('currentPerPageEdit').value = document.getElementById('currentPerPage').value;
		document.getElementById('actionType').value = "approve";
		document.getElementById('editServiceCargoForm').submit();
	});
});

$('#addMasterServiceCargo').on('shown.bs.modal', function() {
	$('.select-2').select2({
		dropdownParent: $('#addMasterServiceCargo')
	});
});
$('#editMasterServiceCargo').on('shown.bs.modal', function() {
	$('.select-2').select2({
		dropdownParent: $('#editMasterServiceCargo')
	});
});