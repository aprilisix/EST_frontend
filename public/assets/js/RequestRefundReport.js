function changePage(perPage,currentPage){
	document.getElementById('perPage').value=perPage;
	document.getElementById('currentPage').value=currentPage;
	document.getElementById('search_form').submit();
}
function submitFormExportExcel(){
	console.log('submitFormExportExcel')
	const startDate =document.getElementById("startDate").value;
	const endDate= document.getElementById("endDate").value;
	const ticketType = document.getElementById("ticketType").value;
	const perno = document.getElementById("perno").value;
	console.log("startDate ",startDate)
	console.log("endDate ",endDate)
	console.log("ticketType ",ticketType)
	console.log("perno ",perno)
	
	document.getElementById("export-excel-action-startdate").value= startDate
	document.getElementById("export-excel-action-enddate").value=endDate
	document.getElementById("export-excel-action-ticketType").value= ticketType
	document.getElementById("export-excel-action-perNo").value= perno
	document.getElementById('exportExcelForm').submit();
}
function submitFormExportCSV(){
	document.getElementById("export-csv-action-startdate").value= document.getElementById("startDate").value;
	document.getElementById("export-csv-action-enddate").value= document.getElementById("endDate").value;
	document.getElementById("export-csv-action-ticketType").value= document.getElementById("ticketType").value;
	document.getElementById("export-csv-action-perNo").value= document.getElementById("perno").value;
	document.getElementById('exportCSVForm').submit();
}
function handleGetTicketNoDetail(baseUrl, ticketNo, perno) {
	console.log('baseUrl : ', baseUrl);
	console.log('ticketNo : ', ticketNo);
	console.log('perno : ', perno);
	if (baseUrl && ticketNo && perno) {
		const fullUrl = `${baseUrl}?service=ViewTicketDetail&ticket_no=${ticketNo}&perno=${perno}`;
		console.log('fullUrl : ', fullUrl)
		$.ajax({
			url: fullUrl,
			type: 'GET',
			success: function(response) {
				$('#container-ticket-number-detail').html(response?.html);
				$('#ticket-number-detail').modal('show');
			},
			error: function(error) {
				console.error('Error:', error);
			}
		});
//		const result = {
//			"html": "<center>ELECTRONIC TICKET</br>PASSENGER ITINERARY RECEIPT</br></br></center>*BOOKING REFERENCE FOR KIOSK/INTERNET CHECK-IN :   6IEIZ4</br></br>THAI INT ID ETK        DATE: 26DEC24 </br>HEAD OFFICE BKK        NAME: MELON/APPLE TEST MRS</br>TH /SK</br>FQTV : TG PER34145</br>IATA : 35393610</br></br></br>ISSUING AIRLINE : THAI AIRWAYS INTL <br/>TICKET NUMBER : ETKT 2172341157135 <br/></br>..................................................................................</br>BOOKING REF :                                 AIRLINE : TG/6IEIZ4</br>..................................................................................</br><table><tr><td class='FixedWidth' align='center' style='padding-right: 5px;'>FROM / TO</td><td class='FixedWidth' align='center'  style='padding-right: 5px;'>FLIGHT</td><td class='FixedWidth' align='center'  style='padding-right: 5px;'>CL</td><td class='FixedWidth' align='center'  style='padding-right: 5px;'>DATE</td><td class='FixedWidth' align='center'  style='padding-right: 5px;'>DEP</td><td class='FixedWidth' align='center'  style='padding-right: 5px;'>FAREBASIS</td><td class='FixedWidth' align='center'  style='padding-right: 5px;'>S</td><td class='FixedWidth' align='center'  style='padding-right: 5px;'>NVB</td><td class='FixedWidth' align='center'  style='padding-right: 5px;'>NVA</td><td class='FixedWidth' align='center'  style='padding-right: 5px;'>BAG</td><td class='FixedWidth' align='right'  style='padding-right: 5px;'>ST</td></tr><tr><td class='FixedWidth' align='center'>BKKCNX</td><td class='FixedWidth' align='center'>102</td><td class='FixedWidth' align='center'>N</td><td class='FixedWidth' align='center'>27DEC</td><td class='FixedWidth' align='center'>0725</td><td class='FixedWidth' align='center'>YIDZL0R1/ZEA</td><td class='FixedWidth' align='center'>OPEN</td><td class='FixedWidth' align='center'> .. </td><td class='FixedWidth' align='center'>26MAR25</td><td class='FixedWidth' align='center'>30K</td><td class='FixedWidth' align='center'>OK</td></tr></table><br/>ENDORESTMENTS :DOE07082024 YOS000419/STR947223/ENTN/OP-06A/RP-46/RC-Y<br/>FARE CALCULATION  :BKK TG CNX32.00USD32.00END RATE USED 1USD/34.166THB<br/><br/>PAYMENT :M2/PER34145/STR947223<br/><br/>FARE F : USD 32.00<br/>EQUIV : THB 1095<br/>TOTALTAX :THB 130TS <br/>TOTAL : THB 1225<br/>"
//		}
//		$('#container-ticket-number-detail').html(result.html);
//		$('#ticket-number-detail').modal('show');
	}

}