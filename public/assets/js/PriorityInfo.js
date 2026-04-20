function default_value(currentSystem){
	if(currentSystem){
		let selectElement = document.getElementById("select-system");
        selectElement.value = currentSystem;
        selectElement.dispatchEvent(new Event('change', { bubbles: true, cancelable: true }));
	}
}
function changePage(perPage,currentPage){
	document.getElementById('perPage').value =perPage;
	document.getElementById('currentPage').value =currentPage;
	document.getElementById('selectSystem').submit();
}