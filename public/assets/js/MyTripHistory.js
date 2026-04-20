function changePage(perPage, currentPage) {
	onLoading()
	
	const issueMonth = document.getElementById('issueMonth').value;
	const year = document.getElementById('year').value;
	const strNo = document.getElementById('strNumber').value;
	let isSubmit = true;
	if((issueMonth=="-1" && year != "-1") || (issueMonth!="-1" && year=="-1")){
		isSubmit=false;
		onCloseLoading();
		common_Noti('error', "Please Select Issue Month And Year");
	}
	
	document.getElementById('perPage').value = perPage;
	document.getElementById('currentPage').value = currentPage;
	if(isSubmit){
		document.getElementById('manage_form').submit();
	}

}

function handleDefaultValue(issueMonth, year, strNumber, strStatus, ticketType) {
	console.log("issueMonth",issueMonth)
	console.log("year",year)
	console.log("strNumber",strNumber)
	console.log("strStatus",strStatus)
	console.log("ticketType",ticketType)
	if (issueMonth) {
		let selectElement = document.getElementById("issueMonth");
		selectElement.value = issueMonth;
		selectElement.dispatchEvent(new Event('change', { bubbles: true, cancelable: true }));
	}

	if (strNumber && strNumber!=="null") {
		document.getElementById("strNumber").value = strNumber;
	}
	if (strStatus && strStatus !=="null") {
		let selectElement = document.getElementById("strStatus");
		selectElement.value = strStatus;
		selectElement.dispatchEvent(new Event('change', { bubbles: true, cancelable: true }));
	}
	if (ticketType && ticketType !=="null") {
		let selectElement = document.getElementById("ticketType");
		selectElement.value = ticketType;
		selectElement.dispatchEvent(new Event('change', { bubbles: true, cancelable: true }));
	}
	if (year) {
		let selectElement = document.getElementById("year");
		selectElement.value = year;
		selectElement.dispatchEvent(new Event('change', { bubbles: true, cancelable: true }));
	}
}
function getDescriptionStrStatus(code) {
	if (!code) {
		return "-";
	} else {
		if (code === "A") {
			return "Active";
		} else if (code === "C") {
			return "Cancel";
		} else if (code === "V") {
			return "Void";
		} else if (code === "R") {
			return "Refund";
		}

	}
}
function handleBack(system){
	console.log('system ',system)
	window.location.href="/HREST/"+system+"/MyTrip/History";
}

function handleGetTicketNoDetail(baseUrl, ticketNo, perno) {
	console.log('baseUrl : ', baseUrl);
	console.log('ticketNo : ', ticketNo);
	console.log('perno : ', perno);
	if (baseUrl && ticketNo && perno) {
		const fullUrl = `${baseUrl}?service=ViewTicketDetail&ticket_no=${ticketNo}&perno=${perno}`;
		console.log('fullUrl : ', fullUrl)
		onLoading()
		$.ajax({
			url: fullUrl,
			type: 'GET',
			success: function(response) {
				onCloseLoading()
				$('#container-ticket-number-detail').html(response?.html);
				$('#ticket-number-detail').modal('show');
			},
			error: function(error) {
				onCloseLoading()
				common_Noti('error', "TICKET NUMBER NOT FOUND");
			}
		});
	}

}

function handleConfirmRequestRefund(){
	let checkedBoxes = document.querySelectorAll('input[id^="action-checkbox-"]:checked');
	const ticketNo=[];
	checkedBoxes.forEach(cb => {
	    console.log("Checked:", cb.id, cb.name, cb.value);
		ticketNo.push(cb.value)
	});
	
	document.getElementById('ticket-no').value=ticketNo;
	const modalElement = document.getElementById('confirm-request-refund');

	// สร้าง instance ของ bootstrap.Modal
	const modal = new bootstrap.Modal(modalElement);

	// เปิด modal
	modal.show();
}

document.addEventListener("DOMContentLoaded", () => {
  const checkboxes = document.querySelectorAll(".ticket-checkbox");
  const refundButton = document.getElementById("btn-request-refund");

  function updateButtonState() {
    // ถ้ามี checkbox ที่ถูกเลือก อย่างน้อย 1 ตัว → เปิดปุ่ม
    const anyChecked = Array.from(checkboxes).some(cb => cb.checked);
    refundButton.disabled = !anyChecked;
  }

  // ตั้งค่าเริ่มต้น
  updateButtonState();

  checkboxes.forEach(cb => {
    cb.addEventListener("change", (e) => {
      const ticket = e.target.dataset.ticket;
      const isChecked = e.target.checked;

      // เช็ค/ยกเลิกทั้งหมดที่มี ticketNumber เหมือนกัน
      checkboxes.forEach(other => {
        if (other.dataset.ticket === ticket) {
          other.checked = isChecked;
        }
      });

      // อัปเดตสถานะปุ่มทุกครั้งที่เปลี่ยน checkbox
      updateButtonState();
    });
  });
});
