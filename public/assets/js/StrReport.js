function handleFirstRender(){
	console.log("aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa")
}
function changePage(perPage,currentPage){
	onLoading()
	document.getElementById('perPage').value=perPage;
	document.getElementById('currentPage').value=currentPage;
	document.getElementById('searchStrForm').submit();
}

// ต้องให้เป็น global

function submitFormExportExcel(){
	console.log('submitFormExportExcel')
	document.cookie = "downloadToken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
	document.getElementById("export-excel-action-token").value = "onClose";

	// Set ค่า filter
	document.getElementById("export-excel-action-startdate").value= document.getElementById("filter-startdate").value;
	document.getElementById("export-excel-action-enddate").value= document.getElementById("filter-enddate").value;
	document.getElementById("export-excel-action-paymentType").value= document.getElementById("filter-paymentType").value;
	document.getElementById("export-excel-action-ticketType").value= document.getElementById("filter-ticketType").value;
	document.getElementById("export-excel-action-perNo").value= document.getElementById("filter-perNo").value;
	document.getElementById("export-excel-action-sector").value= document.getElementById("filter-sector").value;
	document.getElementById("export-excel-action-station").value= document.getElementById("filter-station").value;
	document.getElementById("export-excel-action-level").value= document.getElementById("filter-level").value;

	// แสดง loading
	onLoading();

	// ส่งฟอร์มไป iframe
	const form = document.getElementById('exportExcelForm');
	form.target = 'downloadIframe';
	form.submit();

	// ตรวจสอบว่า cookie กลับมาหรือยัง
	const interval = setInterval(() => {
		console.log('document.cookie',document.cookie);
		console.log("Token : ", getCookie("downloadToken"));
		if (getCookie("downloadToken") === "onClose") {
			clearInterval(interval);
			onCloseLoading(); // ปิด loading
			document.cookie = "expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
		}
	}, 1000);

	// fallback ปิด loading หลัง 30 วิ
//	setTimeout(() => {
//		onCloseLoading();
//		console.warn("Download fallback closed.");
//	}, 30000);
}
function getCookie(name) {
	const value = `; ${document.cookie}`;
	const parts = value.split(`; ${name}=`);
	if (parts.length === 2) return parts.pop().split(';').shift();
	return null;
}
function submitFormExportCSV(){
	document.getElementById("export-csv-action-startdate").value= document.getElementById("filter-startdate").value;
	document.getElementById("export-csv-action-enddate").value= document.getElementById("filter-enddate").value;
	document.getElementById("export-csv-action-paymentType").value= document.getElementById("filter-paymentType").value;
	document.getElementById("export-csv-action-ticketType").value= document.getElementById("filter-ticketType").value;
	document.getElementById("export-csv-action-perNo").value= document.getElementById("filter-perNo").value;
	document.getElementById("export-csv-action-sector").value= document.getElementById("filter-sector").value;
	document.getElementById("export-csv-action-station").value= document.getElementById("filter-station").value;
	document.getElementById("export-csv-action-level").value= document.getElementById("filter-level").value;
	document.getElementById('exportCSVForm').submit();
}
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
				console.log('responseHtml : ',responseHtml)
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