/**
 * 
 */
function changePage(perPage,currentPage){
	document.getElementById('perPage').value =perPage;
	document.getElementById('currentPage').value =currentPage;
	document.getElementById('filter-form').submit();
}

function handleEditCompanionStatus(txId,status){
	console.log('txid : ',txId)
	console.log('status : ',status)
	if(txId){
		document.getElementById("companion-txid").value=txId;
	}
	if(status){		
		let selectElementEnableFlag = document.getElementById("form-select-companion-status");
		selectElementEnableFlag.value = status;
		selectElementEnableFlag.dispatchEvent(new Event('change', { bubbles: true, cancelable: true }));
	}
}