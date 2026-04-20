function default_value(startDate, endDate, ticketType) {
	console.log('startDate', endDate);
	console.log('endDate', endDate);
	console.log('endDate', ticketType);


	if (ticketType && ticketType !=="null") {
		let selectElement = document.getElementById("filter-tickettype");
		selectElement.value = ticketType;
		selectElement.dispatchEvent(new Event('change', { bubbles: true, cancelable: true }));

	}

	if (startDate && startDate !== "null") {
		let selectElement = document.getElementById("filter-startdate");
		selectElement.value = startDate;
		selectElement.dispatchEvent(new Event('change', { bubbles: true, cancelable: true }));

	}
	if (endDate && endDate !== "null") {
		let selectElement = document.getElementById("filter-enddate");
		selectElement.value = endDate;
		selectElement.dispatchEvent(new Event('change', { bubbles: true, cancelable: true }));

	}
}
function submitFormExportExcel(){
	console.log('submitFormExportExcel')
	console.log('filter-tickettype', document.getElementById("filter-tickettype").value)
	document.getElementById("export-excel-action-startdate").value= document.getElementById("filter-startdate").value;
	document.getElementById("export-excel-action-enddate").value= document.getElementById("filter-enddate").value;
	document.getElementById("export-excel-action-tickettype").value= document.getElementById("filter-tickettype").value;
	document.getElementById('exportExcelForm').submit();
}
function submitFormExportCSV(){
	
	document.getElementById("export-csv-action-startdate").value= document.getElementById("filter-startdate").value;
	document.getElementById("export-csv-action-enddate").value= document.getElementById("filter-enddate").value;
	document.getElementById("export-csv-action-tickettype").value= document.getElementById("filter-tickettype").value;
	document.getElementById('exportCSVForm').submit();
}