function edit(PerNo, StaffName, user_role, ActiveStatus, created_date, created_by, mod_date, mod_by){
	$('form#edit_form').find('#label_perno_edit').text(PerNo);
	$('form#edit_form').find('#perno_edit').val(PerNo);
	//$('form#edit_form').find('#label_staffname_edit').val(StaffName);
	
	$('form#edit_form').find('#role_edit').val(user_role).trigger('change.select2');
	$('form#edit_form').find('#active_status_edit').val(ActiveStatus).trigger('change.select2');
	
	$('form#edit_form').find('#created_date_edit').text(created_date);
	$('form#edit_form').find('#created_by_edit').text(created_by);
	$('form#edit_form').find('#mod_date_edit').text(mod_date);
	$('form#edit_form').find('#mod_by_edit').text(mod_by);
}

function del(){
	var perno = $('form#edit_form').find('#perno_edit').val();
	
	// Set
	$('form#del_form').find('#perno_del').val(perno);
	$('form#del_form').find('#label_del').text(perno);
}

$('#perno_new').bind('keypress', function(e) {
	return common_Validate(e, 'NUMBER_AND_STRING');
});

function validate_perno(e){
	e.value = common_ConvertStringUppercase(e.value);
}

function changePage(currentPage, perPage) {
    document.getElementById('currentPage').value = currentPage;
    document.getElementById('perPage').value = perPage;
    document.getElementById('search_form').submit();
}
function handleSubmit(formAction,formId,codeId) {
	const code=document.getElementById(codeId).value;
	if(code){
		onLoading()
		$.ajax({
				url: formAction,
				type: 'POST',
				data: { code: code, action: 'is_exists' },
				success: function(response) {
					console.log('response', response)
					if(response?.isExist){
						common_Noti("error", "This code already exists");
					}else {
						document.getElementById(formId).submit();
					}
					let modal = document.getElementById("loadingModal");
					modal.style.display = "none";
				},
				error: function(xhr, status, error) {
					let modal = document.getElementById("loadingModal");
					modal.style.display = "none";
					console.error("Error: " + error);
				}
			});
	}else{
		common_Noti("error", "Please enter Personnel No");
	}
	
}

