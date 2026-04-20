function default_value(filterCreateTimestamp, filterPerNo, filterResultType, filterStatusCode, filterSTR, filterTicketNo, filterPNR, filterPaymentType, filterEpNo, filterAppName, filterServerName, filterSSID, filterAIP, filterIssueTimestamp, filterCreateBy, filterTxId) {
	console.log("filterCreateTimestamp: ", filterCreateTimestamp);
	console.log("filterPerNo: ", filterPerNo);
	console.log("filterResultType: ", filterResultType);
	console.log("filterStatusCode: ", filterStatusCode);
	console.log("filterSTR: ", filterSTR);
	console.log("filterTicketNo: ", filterTicketNo);
	console.log("filterPNR: ", filterPNR);
	console.log("filterPaymentType: ", filterPaymentType);
	console.log("filterEpNo: ", filterEpNo);
	console.log("filterAppName: ", filterAppName);
	console.log("filterServerName: ", filterServerName);
	console.log("filterSSID: ", filterSSID);
	console.log("filterAIP: ", filterAIP);
	console.log("filterIssueTimestamp: ", filterIssueTimestamp);
	console.log("filterCreateBy: ", filterCreateBy);
	console.log("filterTxId: ", filterTxId);

	if (filterCreateTimestamp) {
		let selectElement = document.getElementById("filter-createTimestamp");
		selectElement.value = filterCreateTimestamp;
		selectElement.dispatchEvent(new Event('change', { bubbles: true, cancelable: true }));
		
	}
	if (filterPerNo) {
		document.getElementById("filter-perNo").value = filterPerNo;
	}
	if (filterResultType) {
		let selectElement = document.getElementById("filter-resultType");
		selectElement.value = filterResultType;
		selectElement.dispatchEvent(new Event('change', { bubbles: true, cancelable: true }));
	}
	if (filterStatusCode) {
		document.getElementById("filter-statusCode").value = filterStatusCode;
	}
	if (filterSTR) {
		document.getElementById("filter-str").value = filterSTR;
	}
	if (filterTicketNo) {
		document.getElementById("filter-ticketNo").value = filterTicketNo;
	}
	if (filterPNR) {
		document.getElementById("filter-pnr").value = filterPNR;
	}
	if (filterPaymentType) {
		let selectElement = document.getElementById("filter-paymentType");
		selectElement.value = filterPaymentType;
		selectElement.dispatchEvent(new Event('change', { bubbles: true, cancelable: true }));
	}
	if (filterEpNo) {
		document.getElementById("filter-epNo").value = filterEpNo;
	}
	if (filterAppName) {
		document.getElementById("filter-appName").value = filterAppName;
	}
	if (filterServerName) {
		document.getElementById("filter-serverName").value = filterServerName;
	}
	if (filterSSID) {
		document.getElementById("filter-ssid").value = filterSSID;
	}
	if (filterAIP) {
		document.getElementById("filter-aip").value = filterAIP;
	}
	if (filterIssueTimestamp) {
		let selectElement = document.getElementById("filter-issueTimestamp");
		selectElement.value = filterIssueTimestamp;
		selectElement.dispatchEvent(new Event('change', { bubbles: true, cancelable: true }));
	}
	if (filterCreateBy) {
		document.getElementById("filter-createBy").value = filterCreateBy;
	}
	if (filterTxId) {
		document.getElementById("filter-txId").value = filterTxId;
	}
}

function changePage(perPage,currentPage){
	document.getElementById('perPage').value =perPage;
	document.getElementById('currentPage').value =currentPage;
	document.getElementById('filter-form').submit();
}








