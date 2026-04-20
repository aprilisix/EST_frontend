function handleAddWorkLocation(id){
	
	
	document.getElementById(id).submit();
	
}

function editEditWorklocation(txid, functionKey,configValue,status){
	
	document.getElementById("perno_edit").value=functionKey;
	document.getElementById("worklocation_edit").value=configValue;
	document.getElementById("txid").value=txid;
	let selectElement = document.getElementById("status_edit");
	selectElement.value = status;
	selectElement.dispatchEvent(new Event('change', { bubbles: true, cancelable: true }));


}

function handleEditWorkLocation(id){
	
	
	document.getElementById(id).submit();
	
}
function changePage(perPage,currentPage){
	onLoading()
	document.getElementById('perPage').value =perPage;
	document.getElementById('currentPage').value =currentPage;
	document.getElementById('search_form').submit();
}