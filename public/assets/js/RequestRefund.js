document.querySelector(".danger.button").addEventListener("click", function (e) {
    e.preventDefault(); // กัน submit form ทันที

    // ล้างข้อมูลเก่าใน modal
    document.getElementById("passenger").innerHTML = "";

    // หา checkbox ที่ถูกเลือก
    const checkedBoxes = document.querySelectorAll(".ticket-checkbox:checked");

    if (checkedBoxes.length === 0) {
        alert("กรุณาเลือกอย่างน้อย 1 รายการ");
        return;
    }

    // เก็บค่า value ของ checkbox ที่เลือก
	document.querySelectorAll("input[name='ticketNo[]']").forEach(el => el.remove());

	checkedBoxes.forEach((box) => {
	    const value = box.value;
	    const ticketNo = box.getAttribute("data-ticket");
	    const fullname = box.closest(".row").children[1].textContent; 
	    const perno = box.closest(".row").children[2].textContent; 
	    const strNo = box.getAttribute("data-strNo");

	    // hidden input ใหม่ต่อท้ายฟอร์ม
	    const hiddenInput = document.createElement("input");
	    hiddenInput.type = "hidden";
	    hiddenInput.name = "ticketNo[]";
	    hiddenInput.value = value;
	    document.getElementById("edit_form").appendChild(hiddenInput);

	    // แสดงใน modal
	    let newRow = `
	        <div class="row">
	            <div>${fullname}</div>
	            <div>${perno}</div>
	            <div>${ticketNo}</div>
	            <div>${strNo}</div>
	        </div>
	    `;
	    document.getElementById("passenger").insertAdjacentHTML("beforeend", newRow);
	});

    // เปิด modal
    const myModal = new bootstrap.Modal(document.getElementById("editConfigModal"), {
        keyboard: false
    });
    myModal.show();
});


function changePage(perPage, currentPage) {
	onLoading()

	document.getElementById('perPage').value = perPage;
	document.getElementById('currentPage').value = currentPage;

	document.getElementById('search_form').submit();


}
function getCookie(name) {
	const value = `; ${document.cookie}`;
	const parts = value.split(`; ${name}=`);
	if (parts.length === 2) return parts.pop().split(';').shift();
	return null;
}
function submitFormExportExcel(){
	console.log('submitFormExportExcel')
	document.cookie = "downloadToken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
	document.getElementById("export-excel-action-token").value = "onClose";

	// Set ค่า filter
	document.getElementById("export-excel-action-date").value= document.getElementById("date").value;
	document.getElementById("export-excel-action-ticket-no").value= document.getElementById("ticketNo").value;
	document.getElementById("export-excel-action-perno").value= document.getElementById("perno").value;


	// แสดง loading
	onLoading();

	// ส่งฟอร์มไป iframe
	const form = document.getElementById('exportExcelForm');
	form.target = 'downloadIframe';
	form.submit();

	// ตรวจสอบว่า cookie กลับมาหรือยัง
	const interval = setInterval(() => {
		console.log('document.cookie',document.cookie);
		console.log("Token : ", getCookie("downloadToken"));
		if (getCookie("downloadToken") === "onClose") {
			clearInterval(interval);
			onCloseLoading(); // ปิด loading
			document.cookie = "expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
		}
	}, 1000);
}