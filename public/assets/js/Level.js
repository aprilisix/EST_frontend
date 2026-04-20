function edit(txid, code, desc, created_date, created_by, mod_date, mod_by){
	$('form#edit_form').find('#txid_edit').val(txid);
	$('form#edit_form').find('#code_label_edit').text(code);
	$('form#edit_form').find('#code_edit').val(code);
	$('form#edit_form').find('#desc_edit').val(desc);
	$('form#edit_form').find('#created_date_edit').text(created_date);
	$('form#edit_form').find('#created_by_edit').text(created_by);
	$('form#edit_form').find('#mod_date_edit').text(mod_date);
	$('form#edit_form').find('#mod_by_edit').text(mod_by);
}

function del(){
	var txid = $('form#edit_form').find('#txid_edit').val();
	var code = $('form#edit_form').find('#code_edit').val();
	
	// Set
	$('form#del_form').find('#txid_del').val(txid);
	$('form#del_form').find('#label_del').text(code);
}

$('#code_new').bind('keypress', function(e) {
	return common_Validate(e, 'STRING_ONLY');
});

function validate_code(e){
	e.value = common_ConvertStringUppercase(e.value);
}

function validate_desc(e){
	e.value = common_ConvertStringUppercase(e.value);
}

function showConfirmationModal() {
    const fileInput = document.getElementById('file');
    const fileName = fileInput.files.length > 0 ? fileInput.files[0].name : 'No file selected';
    document.getElementById('fileName').innerText = fileName;
}
function default_value(type,perNo){
	if(type){
		let selectElement = document.getElementById("filterType");
        selectElement.value = type;
        selectElement.dispatchEvent(new Event('change', { bubbles: true, cancelable: true }));
	}
	if(perNo && perNo!=="null"){
		document.getElementById("filterPerNo").value=perNo;
	}
}

function changePage(perPage,currentPage){
	document.getElementById('perPage').value =perPage;
	document.getElementById('currentPage').value =currentPage;
	document.getElementById('search_form').submit();
}
function handleSubmit (){
	onLoading()
	document.getElementById('importLevelForm').submit();
}
``