function edit(txid, entitle_class_edit, spouse_edit, child_more12_edit, child_less12_edit, parent_edit, companion_edit, created_date, created_by, mod_date, mod_by) {

	$('form#edit_form').find('#txid_edit').val(txid);
	$('form#edit_form').find('#label_edit').text(entitle_class_edit);

	$('form#edit_form').find('#entitle_class_edit').val(entitle_class_edit).trigger('change.select2');
	$('form#edit_form').find('#spouse_edit').val(spouse_edit).trigger('change.select2');
	$('form#edit_form').find('#child_more12_edit').val(child_more12_edit).trigger('change.select2');
	$('form#edit_form').find('#child_less12_edit').val(child_less12_edit).trigger('change.select2');
	$('form#edit_form').find('#parent_edit').val(parent_edit).trigger('change.select2');
	$('form#edit_form').find('#companion_edit').val(companion_edit).trigger('change.select2');

	$('form#edit_form').find('#created_date_edit').text(created_date);
	$('form#edit_form').find('#created_by_edit').text(created_by);

	if (mod_date === null || mod_date === "null") {
		$('form#edit_form').find('#mod_date_edit').text(" ");
	} else {
		$('form#edit_form').find('#mod_date_edit').text(mod_date);
	}

	$('form#edit_form').find('#mod_by_edit').text(mod_by);
}

function del() {
	var txid = $('form#edit_form').find('#txid_edit').val();
	var code = $('form#edit_form').find('#entitle_class_edit').val();

	//Set
	$('form#del_form').find('#txid_del').val(txid);
	$('form#del_form').find('#label_del').text(code);
}

/*
function validate_code(e){
	// onkeyup="validate_code(this)"
	// alert("You pressed a key inside the input field " + e.value);
	e.value = common_ConvertStringUppercase(e.value);
}
*/

function changePage(perPage, currentPage) {
	document.getElementById('perPage').value = perPage;
	document.getElementById('currentPage').value = currentPage;
	document.getElementById('search_form').submit();
}
function handleSubmit(formAction, formId, codeId, spouse_new, child_more12_new, child_less12_new, parent_new, companion_new) {
	const code = document.getElementById(codeId).value;
	const spouse = document.getElementById(spouse_new).value;
	const child_more12 = document.getElementById(child_more12_new).value;
	const child_less12 = document.getElementById(child_less12_new).value;
	const parent = document.getElementById(parent_new).value;
	const companion = document.getElementById(companion_new).value;
	let isSubmit = true;
	if (!code || !spouse || !child_more12 || !child_less12 || !parent || !companion) {
		isSubmit = false;
		common_Noti("warning", "Please enter require field");
	}
	$.ajax({
		url: formAction,
		type: 'POST',
		data: { code: code, spouse: spouse, child_less12: child_less12, child_more12: child_more12, parent: parent, companion: companion, action: 'is_exists' },
		success: function(response) {
			console.log('response', response)
			if (response?.isExist) {
				common_Noti("error", "This code already exists");
			} else {
				if(isSubmit){
					document.getElementById(formId).submit();
				}

			}

		},
		error: function(xhr, status, error) {
			console.error("Error: " + error);
		}
	});
}
