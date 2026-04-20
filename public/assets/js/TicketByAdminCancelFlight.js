function handleCancelFlightSubmit() {
	onLoading()
	document.getElementById("form-action").submit()
}
function changePage(perPage,currentPage){
	onLoading()
	document.getElementById('perPage').value =perPage;
	document.getElementById('currentPage').value =currentPage;
	document.getElementById('search_form').submit();
}

function checkSelectCheckedBox(){
	var checkedCount = $('input[type="checkbox"]:checked').length;
	var submitButton = $('#submit-button');
	console.log('Checked Count:', checkedCount);
	if (checkedCount === 0) {
	    submitButton.prop('disabled', true);
	}else{
		submitButton.prop('disabled', false);
	}
}
$(document).ready(function() {
	checkSelectCheckedBox()
});
function handleGetTicketNoDetail(baseUrl, ticketNo, perno) {
	console.log('baseUrl : ', baseUrl);
	console.log('ticketNo : ', ticketNo);
	console.log('perno : ', perno);
	if (baseUrl && ticketNo && perno) {
		const fullUrl = `${baseUrl}?service=ViewTicketDetail&ticket_no=${ticketNo}&perno=${perno}`;
		console.log('fullUrl : ', fullUrl)
		onLoading()
		$.ajax({
			url: fullUrl,
			type: 'GET',
			success: function(response) {
				onCloseLoading()
				$('#container-ticket-number-detail').html(response?.html);
				$('#ticket-number-detail').modal('show');
			},
			error: function(error) {
				onCloseLoading()
				console.error('Error:', error);
				common_Noti('error', "TICKET NUMBER NOT FOUND");
			}
		});
	}

}
function handleGetRetrievePNRDetail(baseUrl, pnr, perno) {
	console.log('baseUrl : ', baseUrl);
	console.log('pnr : ', pnr);
	console.log('perno : ', perno);
	if (baseUrl && pnr && perno) {
		const fullUrl = `${baseUrl}?action=retrievepnr&pnr=${pnr}&perno=${perno}`;
		console.log('fullUrl : ', fullUrl)
		onLoading()
		$.ajax({
			url: fullUrl,
			type: 'GET',
			success: function(responseHtml) {
				onCloseLoading()
				$('#container-ticket-number-detail').html(responseHtml);
				$('#ticket-number-detail').modal('show');
			},
			error: function(error) {
				onCloseLoading()
				console.error('Error:', error);
				common_Noti('error', "TICKET NUMBER NOT FOUND");
			}
		});
	}

}