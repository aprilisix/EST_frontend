$('#yos_min_new, #yos_max_new, #yos_min_edit, #yos_max_edit').on('keypress', function(e) {
	return common_Validate(e, 'NUMBER_ONLY');
});

//$('#code_new, #code_edit').bind('keypress', function(e) {
//	return common_Validate(e, 'NUMBER_AND_STRING');
//});

function validate_code(e){
	e.value = common_ConvertStringUppercase(e.value);
}

function edit(txid, code_edit, desc_edit, yos_min_edit, yos_max_edit, r1100_edit, r1100d_edit, r2100_edit, r2100msp_edit, zLR1_edit, zLR2_edit, zHR2_edit, status_edit, created_date, created_by, mod_date, mod_by, 
	r1100Count, r1100DCount, r2100Dom,r2100Inter, r2100MSPDom, r2100MSPInter, zLR1Count,zLR2Count, zHR2Count) {
	const form = $('form#edit_form');

	form.find('#txid_edit').val(txid);
	form.find('#label_edit').text(code_edit);
	form.find('#code_edit').val(code_edit);
	form.find('#desc_edit').val(desc_edit);
	form.find('#yos_min_edit').val(yos_min_edit);
	form.find('#yos_max_edit').val(yos_max_edit);

	form.find('#r1100_edit').prop('checked', r1100_edit === 'Y');
	form.find('#r1100d_edit').prop('checked', r1100d_edit === 'Y');
	form.find('#r2100_edit').prop('checked', r2100_edit === 'Y');
	form.find('#r2100msp_edit').prop('checked', r2100msp_edit === 'Y');
	form.find('#zLR1_edit').prop('checked', zLR1_edit === 'Y');
	form.find('#zLR2_edit').prop('checked', zLR2_edit === 'Y');
	form.find('#zHR2_edit').prop('checked', zHR2_edit === 'Y');

	form.find('#status_edit').val(status_edit).trigger('change.select2');
	form.find('#created_date_edit').text(created_date);
	form.find('#created_by_edit').text(created_by);
	form.find('#mod_date_edit').text(mod_date && mod_date !== "null" ? mod_date : "");
	form.find('#mod_by_edit').text(mod_by && mod_by !== "null" ? mod_by : "");
	
	
//	form.find('#r1100-count_edit').val(r1100Count && r1100Count !== "null" ? r1100Count : "");
//	form.find('#r1100d-count_edit').val(r1100DCount && r1100DCount !== "null" ? r1100DCount : "");
	form.find('#r2100-dom_edit').val(r2100Dom && r2100Dom !== "null" ? r2100Dom : "");
	form.find('#r2100-inter_edit').val(r2100Inter && r2100Inter !== "null" ? r2100Inter : "");
	form.find('#r2100-msp-dom_edit').val(r2100MSPDom && r2100MSPDom !== "null" ? r2100MSPDom : "");
	form.find('#r2100-msp-inter_edit').val(r2100MSPInter && r2100MSPInter !== "null" ? r2100MSPInter : "");
	form.find('#zlr1-count_edit').val(zLR1Count && zLR1Count !== "null" ? zLR1Count : "");
	form.find('#zlr2-count_edit').val(zLR2Count && zLR2Count !== "null" ? zLR2Count : "");
	form.find('#zhr2-count_edit').val(zHR2Count && zHR2Count !== "null" ? zHR2Count : "");
	console.log('zLR1_edit : ',zLR1_edit)
	console.log('zLR2_edit : ',zLR2_edit)
	console.log('zHR2_edit : ',zHR2_edit)
	if(zLR1_edit==="Y" && zLR2_edit==="Y" && zHR2_edit ==="Y" && zLR1Count===zLR2Count && zLR1Count===zHR2Count){
		form.find('#zed_edit').prop('checked',true);
		const sectorZED = document.getElementById('zed-count_edit');
		sectorZED.style.display = 'block'
		
		form.find('#zed-count_edit').val(zLR1Count && zLR1Count !== "null" ? zLR1Count : "");
		const sectorZLR1 = document.getElementById('zlr1-count_edit_sector');
		const sectorZLR2 = document.getElementById('zlr2-count_edit_sector');
		const sectorZHR2 = document.getElementById('zhr2-count_edit_sector');
		sectorZLR1.style.display = 'none'
//		sectorZLR2.style.display = 'none'
//		sectorZHR2.style.display = 'none'
	}else{
		if(zLR1_edit==="Y" &&zLR1Count ){
			const sectorZLR1 = document.getElementById('zlr1-count_edit_sector');
			sectorZLR1.style.display = 'block'
			form.find('#zed_edit').prop('checked',false);
			const sectorZED = document.getElementById('zed-count_edit');
			sectorZED.style.display = 'none'
		}
		form.find('#zed_edit').prop('checked',false);
		if(zLR1_edit!=="Y"){
			const sectorZLR1 = document.getElementById('zlr1-count_edit_sector');
			sectorZLR1.style.display = 'none'
		}

	}
}
//$('#r1100-count_edit').bind('keypress', function(e) {
//	return common_Validate(e, 'NUMBER_VALUE');
//});
//$('#r1100d-count_edit').bind('keypress', function(e) {
//	return common_Validate(e, 'NUMBER_VALUE');
//});
$('#r2100-dom_edit').bind('keypress', function(e) {
	return common_Validate(e, 'NUMBER_VALUE');
});
$('#r2100-inter_edit').bind('keypress', function(e) {
	return common_Validate(e, 'NUMBER_VALUE');
});
$('#r2100-msp-dom_edit').bind('keypress', function(e) {
	return common_Validate(e, 'NUMBER_VALUE');
});
$('#r2100-msp-inter_edit').bind('keypress', function(e) {
	return common_Validate(e, 'NUMBER_VALUE');
});
$('#zlr1-count_edit').bind('keypress', function(e) {
	return common_Validate(e, 'NUMBER_VALUE');
});
$('#zlr2-count_edit').bind('keypress', function(e) {
	return common_Validate(e, 'NUMBER_VALUE');
});
$('#zhr2-count_edit').bind('keypress', function(e) {
	return common_Validate(e, 'NUMBER_VALUE');
});



$('#r1100-count_new').bind('keypress', function(e) {
	return common_Validate(e, 'NUMBER_VALUE');
});
$('#r1100d-count_new').bind('keypress', function(e) {
	return common_Validate(e, 'NUMBER_VALUE');
});
$('#r2100-dom_new').bind('keypress', function(e) {
	return common_Validate(e, 'NUMBER_VALUE');
});
$('#r2100-inter_new').bind('keypress', function(e) {
	return common_Validate(e, 'NUMBER_VALUE');
});
$('#r2100-msp-dom_new').bind('keypress', function(e) {
	return common_Validate(e, 'NUMBER_VALUE');
});
$('#r2100-msp-inter_new').bind('keypress', function(e) {
	return common_Validate(e, 'NUMBER_VALUE');
});
$('#zlr1-count_new').bind('keypress', function(e) {
	return common_Validate(e, 'NUMBER_VALUE');
});
$('#zlr2-count_new').bind('keypress', function(e) {
	return common_Validate(e, 'NUMBER_VALUE');
});
$('#zhr2-count_new').bind('keypress', function(e) {
	return common_Validate(e, 'NUMBER_VALUE');
});

function del() {
	const txid = $('form#edit_form').find('#txid_edit').val();
	const code = $('form#edit_form').find('#code_edit').val();

	$('form#del_form').find('#txid_del').val(txid);
	$('form#del_form').find('#label_del').text(code);
}

function changePage(perPage, currentPage) {
	document.getElementById('perPage').value = perPage;
	document.getElementById('currentPage').value = currentPage;
	document.getElementById('search_form').submit();
}

//document.getElementById("yos_min_new").addEventListener("input", validateYos);
//document.getElementById("yos_max_new").addEventListener("input", validateYos);


function form_validateYos() {

	var is_valid = true;
	var code = $('form#add_form').find('#code_new').val();
	var min = $('form#add_form').find('#yos_min_new').val();
	var max = $('form#add_form').find('#yos_max_new').val();
	var status = $('form#add_form').find('#status_new').val();

	if ('' === code || '' === min || '' === max || null === status) {
		common_Noti('warning', 'Please enter required field');
		is_valid = false;
	} else if (parseInt(min) > parseInt(max)) {
		common_Noti('warning', 'Min value must be less than Max value.');
		is_valid = false;
	}

	if (is_valid) {
		document.getElementById('add_form').submit();
	}
}

function form_validateYos_Edit() {
	
	var is_valid = true;
	var code = $('form#edit_form').find('#code_edit').val();
	var min = $('form#edit_form').find('#yos_min_edit').val();
	var max = $('form#edit_form').find('#yos_max_edit').val();
	var status = $('form#edit_form').find('#status_edit').val();

	if ('' === code || '' === min || '' === max || null === status) {
		common_Noti('warning', 'Please enter required field');
		is_valid = false;
	} else if (parseInt(min) > parseInt(max)) {
		common_Noti('warning', 'Min value must be less than Max value.');
		is_valid = false;
	}

	if (is_valid) {
		document.getElementById('edit_form').submit();
	}
}


function handleSubmit(formAction,formId,codeId) {
	const code=document.getElementById(codeId).value;
	$.ajax({
		url: formAction,
		type: 'POST',
		data: { code: code, action: 'is_exists' },
		success: function(response) {
			console.log('response', response)
			if(response?.isExist){
				common_Noti("error", "This code already exists");
			}else {
				form_validateYos()
			}
			
		},
		error: function(xhr, status, error) {
			console.error("Error: " + error);
		}
	});
}
document.addEventListener('DOMContentLoaded', function() {
	const sectorZED = document.getElementById("zed-count_new_sector");
	sectorZED.style.display = 'none'
});

function handleCheckAllZED(checkbox,zed,zed_count_sector,zlr1_count_sector,zlr2_count_sector,zhr2_count_sector) {
	console.log('zed : ',zed)
	const sectorZED = document.getElementById(zed_count_sector);
	const sectorZLR1 = document.getElementById(zlr1_count_sector);
	const sectorZLR2 = document.getElementById(zlr2_count_sector);
	const sectorZHR2 = document.getElementById(zhr2_count_sector);
	if (!checkbox.checked) {
		sectorZED.style.display = 'none'
		document.getElementById(zed).checked = false;
		document.getElementById(zed).dispatchEvent(new Event('change', { bubbles: true, cancelable: true }));
		sectorZLR1.style.display = 'block'
		sectorZLR2.style.display = 'block'
		sectorZHR2.style.display = 'block'
	}
	
}
function handleCheckZEDChange(checkbox,zed_count_sector,zlr1_count_sector,zlr2_count_sector,zhr2_count_sector,ZLR1,ZLR2,ZHR2) {
	console.log('ZED Check',checkbox.checked)
	console.log('zed_count_sector',zed_count_sector)
	const sectorZLR1 = document.getElementById(zlr1_count_sector);
	const sectorZLR2 = document.getElementById(zlr2_count_sector);
	const sectorZHR2 = document.getElementById(zhr2_count_sector);
	const sectorZED = document.getElementById(zed_count_sector);
	console.log('sectorZLR1',sectorZLR1)
	console.log('sectorZLR2',sectorZLR2)
	console.log('sectorZHR2',sectorZHR2)
	console.log('sectorZED',sectorZED)
	if (checkbox.checked) {
		sectorZLR1.style.display = 'none'
//		sectorZLR2.style.display = 'none'
//		sectorZHR2.style.display = 'none'
		sectorZED.style.display = 'block'
		document.getElementById(ZLR1).checked = true;
		document.getElementById(ZLR2).checked = true;
		document.getElementById(ZHR2).checked = true;
	} else {
		sectorZLR1.style.display = 'block'
//		sectorZLR2.style.display = 'block'
//		sectorZHR2.style.display = 'block'
		sectorZED.style.display = 'none'
		document.getElementById(ZLR1).checked = false;
		document.getElementById(ZLR2).checked = false;
		document.getElementById(ZHR2).checked = false;
	}
	
}
function handleCloseModal(){
	document.querySelectorAll('input[type="checkbox"]').forEach(checkbox => checkbox.checked = false);
	document.querySelectorAll('input[type="text"]').forEach(input => input.value = '');
	document.getElementById("zed_edit").checked = false;
	document.getElementById("zLR1_edit").checked = false;
	document.getElementById("zLR1_edit").checked = false;
	document.getElementById("zHR2_edit").checked = false;
	$('#editConfigModal').modal('hide');

}
