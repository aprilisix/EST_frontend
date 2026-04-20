function edit(txid, ticketType_edit, subType_edit, desc_edit, category_edit, cargo_edit, remark_edit, created_date, created_by, mod_date, mod_by){
	$('form#edit_form').find('#txid_edit').val(txid);
	$('form#edit_form').find('#label_edit').text(ticketType_edit);
	$('form#edit_form').find('#ticketType_edit').val(ticketType_edit);
	$('form#edit_form').find('#subType_edit').val(subType_edit);
	$('form#edit_form').find('#desc_edit').val(desc_edit);
	
	$('form#edit_form').find('#category_edit').val(category_edit).trigger('change.select2');
	$('form#edit_form').find('#cargo_edit').val(cargo_edit).trigger('change.select2');
	
	$('form#edit_form').find('#remark_edit').val(remark_edit);
	$('form#edit_form').find('#created_date_edit').text(created_date);
	$('form#edit_form').find('#created_by_edit').text(created_by);
	$('form#edit_form').find('#mod_date_edit').text(mod_date);
	$('form#edit_form').find('#mod_by_edit').text(mod_by);

}

function condition(txid, employeeType, issue, child, childMin, childMax, marital, spouse, father, mother, status){
	
	$('form#condition_form').find('#txid_condition').val(txid);
	
	/*
	var values="1,3,5";
	$.each(values.split(","), function(i,e){
	    $('form#condition_form').find("#employeeType option[value='" + e + "']").prop("selected", true);
	});
	*/
	
	// Clear
	var empClear = "1,2,3,4,5,6,7,8";
	$.each(empClear.split(","), function(i,e){
	    $('form#condition_form').find("#employeeType option[value='" + e + "']").prop("selected", false);
	});
	
	var tmp = [];
	var emp = employeeType.split(',');
	
	if(emp[0] === 'Y'){
		tmp[0] = 1;
	}
	
	if(emp[1] === 'Y'){
		tmp[1] = 2;
	}
	
	if(emp[2] === 'Y'){
		tmp[2] = 3;
	}
	
	if(emp[3] === 'Y'){
		tmp[3] = 4;
	}
	
	if(emp[4] === 'Y'){
		tmp[4] = 5;
	}
	
	if(emp[5] === 'Y'){
		tmp[5] = 6;
	}
	
	if(emp[6] === 'Y'){
		tmp[6] = 7;
	}
	
	if(emp[7] === 'Y'){
		tmp[7] = 8;
	}
	
	var empSelected = tmp.join();
	$.each(empSelected.split(","), function(i,e){
	    $('form#condition_form').find("#employeeType option[value='" + e + "']").prop("selected", true);
	});
	
	
	$('form#condition_form').find('#issue').val(issue).trigger('change.select2');
	$('form#condition_form').find('#status').val(status).trigger('change.select2');
	$('form#condition_form').find('#marital').val(marital).trigger('change.select2');
	
	$('form#condition_form').find('#childMin').val(childMin);
	$('form#condition_form').find('#childMax').val(childMax);
	
	if(child === 'Y'){
		$('form#condition_form').find('#child').prop('checked', 'checked');
	}else{
		$('form#condition_form').find('#child').removeAttr('checked');	
	}
	
	if(spouse === 'Y'){
		$('form#condition_form').find('#spouse').prop('checked', 'checked');
	}else{
		$('form#condition_form').find('#spouse').removeAttr('checked');	
	}
	
	if(father === 'Y'){
		$('form#condition_form').find('#father').prop('checked', 'checked');
	}else{
		$('form#condition_form').find('#father').removeAttr('checked');	
	}
	
	if(mother === 'Y'){
		$('form#condition_form').find('#mother').prop('checked', 'checked');
	}else{
		$('form#condition_form').find('#mother').removeAttr('checked');	
	}
	
	
}

function del(){
	var txid = $('form#edit_form').find('#txid_edit').val();
	var code = $('form#edit_form').find('#ticketType_edit').val();
	
	// Set
	$('form#del_form').find('#txid_del').val(txid);
	$('form#del_form').find('#label_del').text(code);
}

$('#ticketType_new').bind('keypress', function(e) {
	return common_Validate(e, 'NUMBER_AND_STRING');
});

$('#subType_new').bind('keypress', function(e) {
	return common_Validate(e, 'NUMBER_AND_STRING');
});

$('#subType_edit').bind('keypress', function(e) {
	return common_Validate(e, 'NUMBER_AND_STRING');
});

$('#childMin').bind('keypress', function(e) {
	return common_Validate(e, 'NUMBER_ONLY');
});

$('#childMax').bind('keypress', function(e) {
	return common_Validate(e, 'NUMBER_ONLY');
});

function validate_ticket_type(e){
	e.value = common_ConvertStringUppercase(e.value);
}

function validate_ticket_subtype(e){
	e.value = common_ConvertStringUppercase(e.value);
}

function handleEditTicketType(txId,ticketType,subType,empDom,empInter,empTotal,childDom,childInter,childTotal,spDom,spInter,spTotal,fatherDom,fatherInter,fatherTotal,motherDom,motherInter,motherTotal,comDom,comInter,comTotal){
	$('form#edit_form').find('#label_edit').text(ticketType);
	$('form#edit_form').find('#label_subtype_edit').text(subType);
	document.getElementById("txid").value=txId;
	document.getElementById("ticket-type").value=ticketType;
	document.getElementById("sub-type").value=subType;

	document.getElementById("emp-dom").value=empDom;
	document.getElementById("emp-inter").value=empInter;
	document.getElementById("emp-total").value=empTotal;
	document.getElementById("child-dom").value=childDom;
	document.getElementById("child-inter").value=childInter;
	document.getElementById("child-total").value=childTotal;
	document.getElementById("spouse-dom").value=spDom;
	document.getElementById("spouse-inter").value=spInter;
	document.getElementById("spouse-total").value=spTotal;
	document.getElementById("father-dom").value=fatherDom;
	document.getElementById("father-inter").value=fatherInter;
	document.getElementById("father-total").value=fatherTotal;
	document.getElementById("mother-dom").value=motherDom;
	document.getElementById("mother-inter").value=motherInter;
	document.getElementById("mother-total").value=motherTotal;
	document.getElementById("companion-dom").value=comDom;
	document.getElementById("companion-inter").value=comInter;
	document.getElementById("companion-total").value=comTotal;
}
function changePage(perPage,currentPage){
	document.getElementById('perPage').value =perPage;
	document.getElementById('currentPage').value =currentPage;
	document.getElementById('search_form').submit();
}
