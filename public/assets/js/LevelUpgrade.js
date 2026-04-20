var startDate = null;
var endDate = null;
var sratrDateEdit = null;
var endDateEdit = null;

$(document).ready(function() {
    sratrDate = flatpickr("#startdate_new", {
        enableTime: false,
        dateFormat: "d/m/Y",
        onChange: function(selectedDates, dateStr) {
            var minDate = dateStr || null;
            endDate.set('minDate', minDate);
        }
    });
    
    sratrDateEdit = flatpickr("#startdate_edit", {
        enableTime: false,
        dateFormat: "d/m/Y",
        onChange: function(selectedDates, dateStr) {
            var minDate = dateStr || null;
            endDateEdit.set('minDate', minDate);
        }
    });

    endDate = flatpickr("#enddate_new", {
        enableTime: false,
        dateFormat: "d/m/Y"
    });
    
    endDateEdit = flatpickr("#enddate_edit", {
        enableTime: false,
        dateFormat: "d/m/Y"
    });
});

function edit(txid, level_edit, entitlement_class_edit, startdate_edit, enddate_edit, created_date_edit, created_by_edit, mod_date_edit, mod_by_edit) {
    $('form#edit_form').find('#txid_edit').val(txid);
    $('form#edit_form').find('#level_label_edit').text(level_edit);
    $('form#edit_form').find('#level_edit').val(level_edit);
    $('form#edit_form').find('#entitlement_class_edit').val(entitlement_class_edit).trigger('change.select2');
    $('form#edit_form').find('#startdate_edit').val(startdate_edit);
    $('form#edit_form').find('#enddate_edit').val(enddate_edit);
    
    sratrDateEdit.setDate(startdate_edit, true);
    endDateEdit.set('minDate', startdate_edit);
    endDateEdit.setDate(enddate_edit, true);

    $('form#edit_form').find('#created_date_edit').text(created_date_edit);
    $('form#edit_form').find('#created_by_edit').text(created_by_edit);
    $('form#edit_form').find('#mod_date_edit').text(mod_date_edit && mod_date_edit !== "null" ? mod_date_edit : "");
    $('form#edit_form').find('#mod_by_edit').text(mod_by_edit && mod_by_edit !== "null" ? mod_by_edit : "");
}

function del() {
    var txid = $('form#edit_form').find('#txid_edit').val();
    var code = $('form#edit_form').find('#level_edit').val();

    // Set
    $('form#del_form').find('#txid_del').val(txid);
    $('form#del_form').find('#label_del').text(code);
}

$('#level_new').bind('keypress', function(e) {
    return common_Validate(e, 'NUMBER_ONLY');
});

function changePage(perPage, currentPage) {
    document.getElementById('perPage').value = perPage;
    document.getElementById('currentPage').value = currentPage;
    document.getElementById('search_form').submit();
}

function form_validate() {
    var is_valid = true;
    var level_new = $('form#add_form').find('#level_new').val();
    var entitlement_class_new = $('form#add_form').find('#entitlement_class_new').val();
    var startdate_new = $('form#add_form').find('#startdate_new').val();

    if (level_new === '' || entitlement_class_new === '' || startdate_new === '' || null === entitlement_class_new) {
        is_valid = false;
        common_Noti('warning', 'Please enter the required field');
    }

    if (is_valid) {
        document.getElementById('add_form').submit();
    }
}

function form_validate_edit() {
    var is_valid = true;
    var entitlement_class_edit = $('form#edit_form').find('#entitlement_class_edit').val();
    var startdate_edit = $('form#edit_form').find('#startdate_edit').val();

    if (entitlement_class_edit === '' || startdate_edit === '' || null === entitlement_class_edit) {
        is_valid = false;
        common_Noti('warning', 'Please enter the required field');
    }

    if (is_valid) {
        document.getElementById('edit_form').submit();
    }
}
function handleSubmit(formAction,formId,codeId) {
	const code=document.getElementById(codeId).value;
//	const action = document.getElementById("action").value;
//	let isSubmit = true;
//	if(action==="add"){
//		const level_new=document.getElementById("level_new").value;
//		const entitlement_class_new=document.getElementById("entitlement_class_new").value;
//		const startdate_new=document.getElementById("startdate_new").value;
//		const enddate_new=document.getElementById("enddate_new").value;
//	}else {
//		
//	}

	$.ajax({
		url: formAction,
		type: 'POST',
		data: { code: code, action: 'is_exists' },
		success: function(response) {
			console.log('response', response)
			if(response?.isExist){
				common_Noti("error", "This code already exists");
			}else {
				form_validate()
			}
			
		},
		error: function(xhr, status, error) {
			console.error("Error: " + error);
		}
	});
}