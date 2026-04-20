function default_value(status) {
	
	/*
	console.log("status", status);
	
	if (status != "") {
		if (status === "false") {
			document.getElementById('consentCompanion_false').checked = true;
		} else {
			document.getElementById('consentCompanion_true').checked = true;
		}
	}
	*/
	
}

function enable_btn_submit_consent(){
	document.getElementById('btn_submit_consent').disabled = false;
}
$('#passportId').bind('keypress', function(e) {
	return common_Validate(e, 'NUMBER_AND_STRING_NO_SPACE');
});

$('.string-only').bind('keypress', function(e) {
	return common_Validate(e, 'STRING_AND_SPACE');
});


function handleSubmit(id){
	
	onLoading();
	document.getElementById(id).submit();
	
}