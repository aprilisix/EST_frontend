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
		disableMobile: true,
        dateFormat: "d/m/Y"
    });
	pageload(txid, contentSubject, contentDetail, fileLabel1, fileLabel2, fileLabel3, fileLabel4, fileLabel5, publishTimestamp, closedTimestamp, activeStatus, isNew, isPin);
});
function initializeDatePickers(){
	publishDate = flatpickr("#publishTimestamp", {
	       enableTime: false,
	       dateFormat: "d/m/Y",
	       onChange: function(selectedDates, dateStr) {
	           var minDate = dateStr || null;
	           endDate.set('minDate', minDate);
	       }
	   });

	   endDate = flatpickr("#closedTimestamp", {
	       enableTime: false,
	       dateFormat: "d/m/Y"
	   });
}
function pageload(txid, contentSubject, contentDetail, fileLabel1, fileLabel2, fileLabel3, fileLabel4, fileLabel5, publishTimestamp, closedTimestamp, active_status, is_new, is_pin) {
	console.log('is_pin : ',is_pin)
	console.log('is_new : ',is_new)
    if ('null' !== txid) {
        var form = $('form#manage_form');
        console.log("aaaaaaaaaaaaaaaaaaaaaa",contentDetail)
        form.find('#txid').val(txid);
        form.find('#contentSubject').val(contentSubject);
        form.find('#contentDetail').val(contentDetail);
        form.find('#fileLabel1').val(fileLabel1);
        form.find('#fileLabel2').val(fileLabel2);
        form.find('#fileLabel3').val(fileLabel3);
        form.find('#fileLabel4').val(fileLabel4);
        form.find('#fileLabel5').val(fileLabel5);
        form.find('#publishTimestamp').val(publishTimestamp);
        form.find('#closedTimestamp').val(closedTimestamp);

        publishDate.setDate(publishTimestamp, true);
        endDate.set('minDate',publishTimestamp);
        endDate.setDate(closedTimestamp, true);
        
        //$('form#manage_form').find('#activeStatus').val(active_status).trigger('change.select2');
		
        let selectElement = document.getElementById("activeStatus");
        selectElement.value = active_status;
        selectElement.dispatchEvent(new Event('change', { bubbles: true, cancelable: true }));

        console.log('active_status', active_status);

        if (is_new?.trim() === 'Y') {
            form.find('#is_new').prop('checked', 'checked');
        } else {
            form.find('#is_new').removeAttr('checked');
        }

        if (is_pin?.trim() === 'Y') {
            form.find('#is_pin').prop('checked', 'checked');
        } else {
            form.find('#is_pin').removeAttr('checked');
        }
    }
}

function del(txid, subject) {
	console.log('del...');
	console.log('txid[' + txid + ']');
	console.log('subject[' + subject + ']');
    var delForm = $('form#del_form');
    delForm.find('#txid_del').val(txid);
    delForm.find('#label_del').text(subject);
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
    var contentSubject = $('form#manage_form').find('#contentSubject').val();
    var contentDetail = $('form#manage_form').find('#contentDetail').val();

    if ('' === publishTimestamp || '' === contentSubject || '' === contentDetail) {
        is_valid = false;
        common_Noti('warning', 'Please enter the required field');
    }

    if (is_valid) {
		onLoading()
        document.getElementById('manage_form').submit();
    }
}
document.getElementById("file1").addEventListener("change", function() {
    const file = this.files[0];
    if (file && file.size > 60 * 1024 * 1024) {
        //alert("ไฟล์ต้องไม่เกิน 20MB");
		common_Noti("error", "ไฟล์ต้องไม่เกิน 60MB");
        this.value = "";
    }
});