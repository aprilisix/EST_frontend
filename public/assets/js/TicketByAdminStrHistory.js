document.addEventListener('DOMContentLoaded', function () {
  const today = new Date();
  const minDate = new Date(today);
  minDate.setMonth(minDate.getMonth() - 3);

  // ป้องกันกรณีเดือน < 0
  if (minDate.getMonth() < 0) {
    minDate.setFullYear(minDate.getFullYear() - 1);
    minDate.setMonth(12 + minDate.getMonth());
  }

  flatpickr("#requestedDate", {
    dateFormat: "Y-m",
    maxDate: today,
	plugins: [
	     new monthSelectPlugin({
	       shorthand: true, // Jan, Feb, ...
	       dateFormat: "m/Y",
	       altFormat: "F Y" // แสดงเป็น "August 2025" ถ้าอยากให้ user มองเห็นสวยขึ้น
	     })
	   ]
  });
});

function handleSubmit(id) {
	onLoading()
	document.getElementById(id).submit()
}
function handleSubmitCancelStr(id) {
	const cancelDate = document.getElementById('cancelDate').value;
	
	if(!cancelDate){
		common_Noti('error', "Please Enter Cancel Date");
	}else {
		onLoading()
		document.getElementById(id).submit()
	}
	
	

}
function handleEditCouponStatus(txid,passenger,ticketNo,couponStatus,remark,dateV,sector,couponTxId,userRole,fare,modBy,modDate,role) {
	console.log('date : ',txid,passenger,ticketNo,couponStatus,remark,dateV,sector,modBy)
	document.getElementById("nameOfPassenger").textContent=passenger;
	document.getElementById("ticketNoLabel").value=ticketNo;
	document.getElementById("ticketNo").value=ticketNo;
	document.getElementById("travellerTxId").value=txid;
	document.getElementById("couponTxId").value=couponTxId;
	document.getElementById("sectorLabel").textContent=sector;
	document.getElementById("ticket-fare").value=fare;
	document.getElementById("modbyLabel").textContent=modBy;
	console.log("couponStatus 1 ",couponStatus)
	document.getElementById('current-status').value=couponStatus;
	console.log('couponStatus 2: ',couponStatus)
	if (couponStatus === "W") {
			const select = document.getElementById("couponStatus");
			const options = select.options;

			// เริ่มที่ index 1 เพื่อไม่แตะ "Select"
			for (let i = 2; i < options.length; i++) {
				options[i].disabled = true;
			}

			// ป้องกันการเลือก option ใหม่ด้วย
			select.addEventListener('change', function (e) {
				// ยกเลิกการเปลี่ยนค่า
				this.selectedIndex = 0;
			});
		}
	
//	if(userRole!="Super" && couponStatus==="V" || couponStatus==="R"){
//		const couponStatusSelect = document.getElementById("couponStatus");
//		const issuedOption = Array.from(couponStatusSelect.options).find(opt => opt.value === "Y");
//		  if (issuedOption) {
//		    issuedOption.disabled = true;
//		  }
//	}
	
	
	
	if(!ticketNo){
		document.getElementById('update-ticket-no').value=true;
	}else {
		document.getElementById('update-ticket-no').value=false;
	}
	if(couponStatus && couponStatus!=="null"){
		let selectElement = document.getElementById("couponStatus");
		selectElement.value = couponStatus;
		selectElement.dispatchEvent(new Event('change', { bubbles: true, cancelable: true }));
		
		
		if (role != "Super") {
		    // หา option ที่ value = Y
		    let optionY = selectElement.querySelector('option[value="Y"]');
		    if (optionY) {
		        optionY.disabled = true;
		    }
		}
		
	}
//	if(remark && remark!=="null" && !document.getElementById("travell-remark")){
//		document.getElementById("travell-remark").value=remark;
//	}
	
	
	
	
	
	
	
//	const date = new Date();
//	const day = String(date.getDate()).padStart(2, '0');
//	const month = String(date.getMonth() + 1).padStart(2, '0');
//	const year = date.getFullYear();
//	const today = `${day}/${month}/${year}`;
//
//	let selectElement = document.getElementById("modDate");
//	selectElement.value = today;
//	selectElement.dispatchEvent(new Event('change', { bubbles: true, cancelable: true }));
	
	
	
	
	
	if (modDate && modDate !== "null" && couponStatus!=="Y") {
//	    let selectElement = document.getElementById("modDate");
//	    selectElement.value = modDate;
//	    selectElement.dispatchEvent(new Event('change', { bubbles: true, cancelable: true }));

		const date = new Date(modDate.replace(" ", "T"));
		
		document.getElementById("modDate")._flatpickr.setDate(date);
	} else {
	    // default = today (yyyy-MM-dd)
			const date = new Date();
			const day = String(date.getDate()).padStart(2, '0');
			const month = String(date.getMonth() + 1).padStart(2, '0');
			const year = date.getFullYear();
			const today = `${day}/${month}/${year}`;
	    let selectElement = document.getElementById("modDate");
	    selectElement.value = today;
	    selectElement.dispatchEvent(new Event('change', { bubbles: true, cancelable: true }));
	}
}
function handleBack(){
	onLoading()
	window.location.href="/HREST/E-Staff/Settings/Master/TicketByAdmin/StrHistory";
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
				console.error('Error:', error);
				common_Noti('error', "TICKET NUMBER NOT FOUND");
			}
		});
//		const result = {
//			"html": "<center>ELECTRONIC TICKET</br>PASSENGER ITINERARY RECEIPT</br></br></center>*BOOKING REFERENCE FOR KIOSK/INTERNET CHECK-IN :   6IEIZ4</br></br>THAI INT ID ETK        DATE: 26DEC24 </br>HEAD OFFICE BKK        NAME: MELON/APPLE TEST MRS</br>TH /SK</br>FQTV : TG PER34145</br>IATA : 35393610</br></br></br>ISSUING AIRLINE : THAI AIRWAYS INTL <br/>TICKET NUMBER : ETKT 2172341157135 <br/></br>..................................................................................</br>BOOKING REF :                                 AIRLINE : TG/6IEIZ4</br>..................................................................................</br><table><tr><td class='FixedWidth' align='center' style='padding-right: 5px;'>FROM / TO</td><td class='FixedWidth' align='center'  style='padding-right: 5px;'>FLIGHT</td><td class='FixedWidth' align='center'  style='padding-right: 5px;'>CL</td><td class='FixedWidth' align='center'  style='padding-right: 5px;'>DATE</td><td class='FixedWidth' align='center'  style='padding-right: 5px;'>DEP</td><td class='FixedWidth' align='center'  style='padding-right: 5px;'>FAREBASIS</td><td class='FixedWidth' align='center'  style='padding-right: 5px;'>S</td><td class='FixedWidth' align='center'  style='padding-right: 5px;'>NVB</td><td class='FixedWidth' align='center'  style='padding-right: 5px;'>NVA</td><td class='FixedWidth' align='center'  style='padding-right: 5px;'>BAG</td><td class='FixedWidth' align='right'  style='padding-right: 5px;'>ST</td></tr><tr><td class='FixedWidth' align='center'>BKKCNX</td><td class='FixedWidth' align='center'>102</td><td class='FixedWidth' align='center'>N</td><td class='FixedWidth' align='center'>27DEC</td><td class='FixedWidth' align='center'>0725</td><td class='FixedWidth' align='center'>YIDZL0R1/ZEA</td><td class='FixedWidth' align='center'>OPEN</td><td class='FixedWidth' align='center'> .. </td><td class='FixedWidth' align='center'>26MAR25</td><td class='FixedWidth' align='center'>30K</td><td class='FixedWidth' align='center'>OK</td></tr></table><br/>ENDORESTMENTS :DOE07082024 YOS000419/STR947223/ENTN/OP-06A/RP-46/RC-Y<br/>FARE CALCULATION  :BKK TG CNX32.00USD32.00END RATE USED 1USD/34.166THB<br/><br/>PAYMENT :M2/PER34145/STR947223<br/><br/>FARE F : USD 32.00<br/>EQUIV : THB 1095<br/>TOTALTAX :THB 130TS <br/>TOTAL : THB 1225<br/>"
//		}
//		$('#container-ticket-number-detail').html(result.html);
//		$('#ticket-number-detail').modal('show');
	}

}
function handleGetRetrievePNRDetail(baseUrl, pnr, perno) {
	console.log('baseUrl : ', baseUrl);
	console.log('pnr : ', pnr);
	console.log('perno : ', perno);
	if (baseUrl && pnr && perno) {
		const fullUrl = `${baseUrl}?action=retrievepnr&pnr=${pnr}&perno=${perno}`;
		console.log('fullUrl : ', fullUrl)
		onLoading()
		$.ajax({
			url: fullUrl,
			type: 'POST',
			success: function(responseHtml) {
				console.log(responseHtml)
				onCloseLoading()
				$('#container-ticket-number-detail').html(responseHtml);
				$('#ticket-number-detail').modal('show');
			},
			error: function(error) {
				onCloseLoading()
				console.error('Error:', error);
				common_Noti('error', "TICKET NUMBER NOT FOUND");
			}
		});
	}

}
function handleGetRetrievePNR(html){
	$('#container-ticket-number-detail').html(html);
	$('#ticket-number-detail').modal('show');
}


function handleChangeCouponStatus(){
	
	const couponStatus = document.getElementById('couponStatus').value;
	console.log('couponStatus : ',couponStatus)
	
//	if(couponStatus==="V"){
//		flatpickr(".datepicker", {
//		  enableTime: false,
//		  dateFormat: "d/m/Y",
//		  minDate: "today",
//		  maxDate:"today"
//		});
//	}else {
//		flatpickr(".datepicker", {
//		  enableTime: false,
//		  dateFormat: "d/m/Y",
//		 // minDate: "today",
//		});
//	}
flatpickr(".datepicker", {
		  enableTime: false,
		  dateFormat: "d/m/Y",
		 // minDate: "today",
		});
	
}


$('.string-only').bind('keypress', function(e) {
	return common_Validate(e, 'STRING_ONLY');
});


