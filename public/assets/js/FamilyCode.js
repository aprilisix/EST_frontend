function edit(txid, code, desc, created_date, created_by, mod_date, mod_by){
	$('form#edit_form').find('#txid_edit').val(txid);
	$('form#edit_form').find('#code_label_edit').text(code);
	$('form#edit_form').find('#code_edit').val(code);
	$('form#edit_form').find('#desc_edit').val(desc);
	$('form#edit_form').find('#created_date_edit').text(created_date);
	$('form#edit_form').find('#created_by_edit').text(created_by);
	$('form#edit_form').find('#mod_date_edit').text(mod_date && mod_date!=="null"?mod_date:"");
	$('form#edit_form').find('#mod_by_edit').text(mod_by && mod_by!=="null"?mod_by:"");
}

function del(){
	var txid = $('form#edit_form').find('#txid_edit').val();
	var code = $('form#edit_form').find('#code_edit').val();
	
	// Set
	$('form#del_form').find('#txid_del').val(txid);
	$('form#del_form').find('#label_del').text(code);
}

$('#code_new').bind('keypress', function(e) {
	return common_Validate(e, 'NUMBER_AND_STRING_AND_SPECIAL');
});

function validate_code(e){
	e.value = common_ConvertStringUppercase(e.value);
}

/*
function validate_code(e){
	//onkeyup="validate_code(this)"
	//alert("You pressed a key inside the input field " + e.value);
	e.value = common_ConvertStringUppercase(e.value);
}
*/
function changePage(perPage,currentPage){
	
	document.getElementById('perPage').value =perPage;
	document.getElementById('currentPage').value =currentPage;
	document.getElementById('search_form').submit();
}
function handleSubmit(formAction) {
	const code = document.getElementById('code_new').value;
	const desc = document.getElementById('desc_new').value;
	
	if(code === '' || desc === ''){
		
		common_Noti('warning', 'Please enter require field');
		
	}else{
		
		$.ajax({
				url: formAction,
				type: 'POST',
				data: { code: code, action: 'is_exists' },
				success: function(response) {
					console.log('response', response)
					if(response?.isExist){
						common_Noti("error", "This code already exists");
					}else {
						document.getElementById('add_form').submit();
					}
					
				},
				error: function(xhr, status, error) {
					console.error("Error: " + error);
				}
			});
		
	}
	
	
}

