var publishDate = null;
var endDate = null;

$(document).ready(function() {
    publishDate = flatpickr("#publishTimestamp", {
        enableTime: false,
        dateFormat: "d/m/Y",
		disableMobile: true,
        onChange: function(selectedDates, dateStr) {
            var minDate = dateStr || null;
            endDate.set('minDate', minDate);
        }
    });

    endDate = flatpickr("#closedTimestamp", {
        enableTime: false,
        dateFormat: "d/m/Y"
    });
	pageload(txid, docNo, contentSubject, publishTimestamp, closedTimestamp, activeStatus, isNew, isPin)
});

function pageload(txid, doc_no, contentSubject, publishTimestamp, closedTimestamp, active_status, is_new, is_pin) {
	console.log('check Null ',txid)
    if ('null' !== txid) {
        $('form#manage_form').find('#txid').val(txid);
        $('form#manage_form').find('#doc_no').val(doc_no);
        $('form#manage_form').find('#contentSubject').val(contentSubject);
        $('form#manage_form').find('#publishTimestamp').val(publishTimestamp);
        $('form#manage_form').find('#closedTimestamp').val(closedTimestamp);
        console.log('closedTimestamp', closedTimestamp);

        publishDate.setDate(publishTimestamp, true);
        endDate.set('minDate', publishTimestamp);
        endDate.setDate(closedTimestamp, true);

        $('form#manage_form').find('#activeStatus').val(active_status).trigger('change.select2');

        if (is_new.trim() === 'Y') {
            $('form#manage_form').find('#is_new').prop('checked', 'checked');
        } else {
            $('form#manage_form').find('#is_new').removeAttr('checked');
        }

        if (is_pin.trim() === 'Y') {
            $('form#manage_form').find('#is_pin').prop('checked', 'checked');
        } else {
            $('form#manage_form').find('#is_pin').removeAttr('checked');
        }
    }
}

function del(txid, code, subject) {
    $('form#del_form').find('#txid_del').val(txid);
    $('form#del_form').find('#label_del').text(code + ' ' + subject);
}

function changePage(perPage, currentPage) {
	onLoading()
    document.getElementById('perPage').value = perPage;
    document.getElementById('currentPage').value = currentPage;
    document.getElementById('change-page-form').submit();
}

function form_validate() {
    var is_valid = true;
    var publishTimestamp = $('form#manage_form').find('#publishTimestamp').val();
    var doc_no = $('form#manage_form').find('#doc_no').val();
    var contentSubject = $('form#manage_form').find('#contentSubject').val();

    if ('' === publishTimestamp || '' === doc_no || '' === contentSubject) {
        is_valid = false;
        common_Noti('warning', 'Please enter the required field');
    }

    if (is_valid) {
		onLoading()
        document.getElementById('manage_form').submit();
    }
}
function handleSubmit(formAction,formId,codeId,action) {
	const code=document.getElementById(codeId).value;
	const txid=document.getElementById("txid").value;
	$.ajax({
		url: formAction,
		type: 'POST',
		data: { code: code, action: 'is_exists',txid:txid },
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

document.getElementById("file1").addEventListener("change", function() {
    const file = this.files[0];
    if (file && file.size > 60 * 1024 * 1024) {
        //alert("ไฟล์ต้องไม่เกิน 20MB");
		common_Noti("error", "ไฟล์ต้องไม่เกิน 60MB");
        this.value = "";
    }
});