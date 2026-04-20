
function handle_submit() {
	document.getElementById("filter-departure-submit").value = document.getElementById("filter-departure").value;
	document.getElementById("filter-arrival-submit").value = document.getElementById("filter-arrival").value;
	document.getElementById("filter-date-submit").value = document.getElementById("filter-date").value;

	let selectElement = document.getElementById("filter-departure");
	selectElement.setAttribute('data-set', 'true');
	document.getElementById('filterSubmitForm').submit();

}
function submitFormIfNotSet() {
	let selectElement = document.getElementById('filter-departure');
	if (selectElement.getAttribute('data-set') === 'false') {
		document.getElementById('filterForm').submit();
	}
}

function default_value(departure, arrival, date) {

	//default_value('<%=currentDeparture%>','<%=currentArrival%>','<%=currentDate%>');
	console.log('departure[' + departure + ']arrival[' + arrival + ']');

	if (departure !== null && departure !== "null" && departure !== "") {
		$('form#filterForm').find('#filter-departure').val(departure).trigger('change.select2');

	}

	if (arrival !== null && arrival !== "null" && arrival !== "") {
		$('form#filterForm').find('#filter-arrival').val(arrival).trigger('change.select2');
	}

	if (date !== '') {
		$('form#filterForm').find('#filter-date').val(date);
	}

}

function getFlight() {

}
function addFlightInfo(id, flightNumber, departure, arrival, hr, min, typeOfAircraft, productClasses, flightNo) {
	var isChecked = "";
	if (flightNumber === flightNo?.trim()) {
		isChecked = 'checked'

		console.log('isChecked', isChecked)
	}
	console.log(`flightNumber[${flightNumber}] flightNo[${flightNo?.trim()}]`);
	console.log('isChecked', isChecked)
	const flightInfoHTML = `
    <label>
        <input type="radio" name="action-flight-${id}" hidden value="${flightNumber}" ${isChecked}/>
        <div class="flight-info-result-item flight-info-result-item-width">
		<div class="flight-line-container">
		    <div class="flight-code">${flightNumber}</div>
		    <div class="route-line">
		        <div class="text">${departure}</div>
		        <div class="line-group">
		            <div class="top">
		                <div class="dash"></div>
		                <div class="plane">
		                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
		                        <g clip-path="url(#clip0_1658_9665)">
		                            <path d="M10.0203 6.25406L10.6879 6.21198L13.4492 8.45066L11.1202 8.53443L10.0203 6.25406Z" fill="#6F5B90" />
		                            <path
		                                d="M2.3026 7.33172L2.66389 7.31406L4.83451 9.91507L5.06111 10.2109L5.44519 10.1859L20.5475 9.76252C20.6737 9.75597 20.799 9.77351 20.9161 9.8141C21.0333 9.85469 21.1398 9.9175 21.2294 9.99884C21.3191 10.0802 21.39 10.1784 21.438 10.2876C21.4861 10.3969 21.5102 10.515 21.509 10.6349C21.5114 10.7548 21.4884 10.8747 21.4415 10.9876C21.3946 11.1006 21.3246 11.2042 21.2358 11.2924C21.147 11.3807 21.0412 11.4517 20.9245 11.5014C20.8078 11.551 20.6827 11.5782 20.5565 11.5814L14.9644 11.7782L14.6819 11.7958L14.4729 11.9614L7.88043 17.3537L7.23908 17.3133L10.6215 13.174L11.6545 11.9071L9.99948 11.9712L3.6544 12.1894L2.3026 7.33172Z"
		                                fill="#6F5B90"
		                            />
		                            <path
		                                fill-rule="evenodd"
		                                clip-rule="evenodd"
		                                d="M16.4533 14.4521C16.6024 14.1826 16.8558 13.9767 17.1579 13.8796C17.4601 13.7825 17.786 13.8022 18.0642 13.9344C18.3424 14.0665 18.5499 14.3004 18.6412 14.5844C18.7325 14.8684 18.7 15.1793 18.5509 15.4488C18.4019 15.7183 18.1484 15.9242 17.8463 16.0213C17.5442 16.1184 17.2182 16.0987 16.94 15.9665C16.6619 15.8344 16.4543 15.6006 16.363 15.3166C16.2718 15.0325 16.3042 14.7216 16.4533 14.4521Z"
		                                fill="#6F5B90"
		                            />
		                        </g>
		                        <defs>
		                            <clipPath id="clip0_1658_9665">
		                                <rect width="24" height="24" fill="white" />
		                            </clipPath>
		                        </defs>
		                    </svg>
		                </div>
		                <div class="solid"></div>
		            </div>
		           
		            <div class="bottom" id="time-deff">${hr} hrs ${min} mins</div>
		    
		        </div>
		        <div class="text">${arrival}</div>
		    </div>
		</div>
		<div class="flight-detail-container">
		    <div class="seat-section">
		        <div class="label">
		            <div>
		                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
		                    <path
		                        d="M7.59 5.66207C6.81 4.88207 6.81 3.61207 7.59 2.83207C8.37 2.05207 9.64 2.05207 10.42 2.83207C11.2 3.61207 11.2 4.88207 10.42 5.66207C9.63 6.45207 8.37 6.45207 7.59 5.66207ZM6 16.2521V7.25207H4V16.2521C4 19.0121 6.24 21.2521 9 21.2521H15V19.2521H9C7.34 19.2521 6 17.9121 6 16.2521ZM20 20.3221L14.93 15.2521H11.5V11.5721C12.9 12.7221 15.1 13.7321 17 13.7321V11.5721C15.34 11.5921 13.39 10.7021 12.33 9.53207L10.93 7.98207C10.74 7.77207 10.5 7.60207 10.24 7.48207C9.95 7.34207 9.62 7.25207 9.28 7.25207H9.25C8.01 7.25207 7 8.26207 7 9.50207V15.2521C7 16.9121 8.34 18.2521 10 18.2521H15.07L18.57 21.7521L20 20.3221Z"
		                        fill="#6F5B90"
		                    />
		                </svg>
		            </div>
		            <div>
		                <strong>Seat Available</strong>
		                <a href="#" class="seat-detail-modal">
		                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
		                        <path
		                            d="M7.99967 14.6663C4.31767 14.6663 1.33301 11.6817 1.33301 7.99967C1.33301 4.31767 4.31767 1.33301 7.99967 1.33301C11.6817 1.33301 14.6663 4.31767 14.6663 7.99967C14.6663 11.6817 11.6817 14.6663 7.99967 14.6663ZM7.33301 7.33301V11.333H8.66634V7.33301H7.33301ZM7.33301 4.66634V5.99967H8.66634V4.66634H7.33301Z"
		                            fill="#351964"
		                        />
		                    </svg>
		                </a>
		            </div>
		        </div>
		        <div class="seat-list">${productClasses}</div>
		    </div>
		    <div class="aircraft-section">
		        <div>
		            <strong>Aircraft Type:</strong>
		        </div>
		        <div>${typeOfAircraft}</div>
		    </div>
		</div>
		<div class="seat-detail">
		    <ul>
		        <li>
		            <p>
		                <strong>Class (2)</strong>
		            </p>
		            <p>Business = C, D, J, I, R</p>
		            <p>Economy = Y, B, M, H, Q, T, K, S, X, V, W, L, N</p>
		        </li>
		        <li>
		            <p>
		                <strong>Number of seat available</strong>
		            </p>
		            <p>9 = 9 or more than 9 seats available</p>
		            <p>RL,NL = waitlisted for bookable ticket</p>
		        </li>
		        <li>
		            <p>
		                <strong>Please note that number of seat shown is a rough information.</strong>
		            </p>
		        </li>
		    </ul>
		</div>

        </div>
    </label>
    `;


	const div = document.querySelector(`.action-flight-` + id);
	if (div) {
		div.insertAdjacentHTML('beforeend', flightInfoHTML);
		div.id = `action-flight-` + id;
	} else {
		console.log('Div not found');
	}


}
function checkboxChanged(checkbox, id, formAction, form, to, flightNo) {
	checkSelectCheckedBox()
	if (checkbox.checked) {
		console.log("Checkbox is checked");
		var date = document.getElementById(`action-datepicker-${id}`).value
		//getFlightInfo(id, formAction, form, to, convertDate(date), flightNo);
	} else {
		//clearFlightInfo(id)
	}
}
function convertDate(dateStr) {
	const parts = dateStr.split('/');
	const formattedDate = `${parts[2]}-${parts[1]}-${parts[0]}`;

	return formattedDate;
}

function handleChangeDate(id, formAction, form, to) {
	var date = document.getElementById(`action-datepicker-${id}`).value
	console.log('new Date', convertDate(date))
	clearFlightInfo(id)
	if(!date){
		common_Noti("error", "Please select flight.");
		
	}
	
	
//	var checkbox = document.getElementById('action-checkbox-' + id);
//	if (checkbox) {
//		checkbox.checked = false;
//		clearFlightInfo(id)
//	}
	getFlightInfo(id, formAction, form, to, convertDate(date), "");
}
function clearFlightInfo(id) {
	const div = document.querySelector(`.action-flight-${id}`);
	if (div) {
		const labels = div.querySelectorAll('label');
		labels.forEach(label => label.remove());
	} else {
		console.log('Div not found');
	}
}
function formatToHHMM(dateTimeString) {
	const date = new Date(dateTimeString);
	return date.toLocaleTimeString('en-US', {
		hour: '2-digit',
		minute: '2-digit',
		hour12: false // Use 24-hour format
	});
}
function getFlightInfo(id, formAction, form, to, date, flightNo) {

	console.log(`form : ${form} to : ${to} date : ${date}`)
	onLoading()
	$.ajax({
		url: formAction,
		type: 'POST',
		data: { form: form, to: to, date: date, action: 'GET_FLIGHT_INFO' },
		success: function(response) {
			console.log('response', response)
			response.forEach(function(obj) {
				onCloseLoading()
				const flightNumber = obj.marketingCompany + obj.flightIdentification
				const departure = obj.departureLocation + " " + formatToHHMM(obj.departureDate + "T" + obj.departureTime)
				const arrival = obj.arrivalLocation + " " + formatToHHMM(obj.arrivalDate + "T" + obj.arrivalTime)
				const hr = obj?.flightDetails?.legDuration.substring(0, 2)
				const min = obj?.flightDetails?.legDuration.substring(2, 4)
				const typeOfAircraft = obj?.flightDetails?.typeOfAircraft
				let productClasses = formatSeatList(obj.productClassDetail);
				console.log('flight info productClasses : ',productClasses)
				
				

				console.log(`departure : ${departure} arrival : ${arrival}`)
				addFlightInfo(id, flightNumber, departure, arrival, hr, min, typeOfAircraft, productClasses, flightNo)
			})

		},
		error: function(xhr, status, error) {
			console.error("Error: " + error);
			onCloseLoading()
		}
	});
}
function formatSeatList(productClassDetail) {
  return productClassDetail
    .filter(item => !['O', 'I', 'G', 'X', 'F','A','P'].includes(item.serviceClass.charAt(0))) // ตัดตัวที่ไม่ต้องการ
    .map(item => `${item.serviceClass}${item.availabilityStatus}`)
    .join(', ');
}
//function handleChangeFlightSubmit() {
//	onLoading()
//	document.getElementById("form-action").submit()
//}
function handleChangeFlightSubmit(id,formAction) {
	onLoading()
	var form = $(`#${id}`);
	console.log("form.attr('action')",formAction)
	console.log("form.attr('method')",form.attr('method'))
	const formData = form.serialize();
			$.ajax({
				url: formAction, // URL from the form's action attribute
				type: "POST", // HTTP method (GET or POST)
				data: formData, // Form data
				success: function(response) {
					
					console.log('response : ',response)
					if (response?.status === false) {
						console.log('Success:', response);
						common_Noti("error", response?.message);
						onCloseLoading();
					} else {
						console.log('Payment Success');
						console.log('redirect[' + response?.redirect + ']');
						window.location.href = response?.redirect;

					}
				},
				error: function(error) {
					// Handle error response
					console.error('Error:', error);
					onCloseLoading();
					// Optionally show an error message
				}
			});
	//document.getElementById("form-action").submit()
}
function handleCancelFlightSubmit() {
	onLoading()
	document.getElementById("form-action").submit()
}
function changePage(perPage,currentPage){
	onLoading()
	document.getElementById('perPage').value =perPage;
	document.getElementById('currentPage').value =currentPage;
	document.getElementById('search_form').submit();
}

function checkSelectCheckedBox(){
	var checkedCount = $('input[type="checkbox"]:checked').length;
	var submitButton = $('#submit-button');
	console.log('Checked Count:', checkedCount);
	if (checkedCount === 0) {
	    submitButton.prop('disabled', true);
	}else{
		submitButton.prop('disabled', false);
	}
}
$(document).ready(function() {
	checkSelectCheckedBox()
});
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
			type: 'GET',
			success: function(responseHtml) {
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
//function handleDownloadPDF(baseUrl, pnr, perno) {
//	console.log('baseUrl : ', baseUrl);
//	console.log('pnr : ', pnr);
//	console.log('perno : ', perno);
//	if (baseUrl && pnr && perno) {
//		const fullUrl = `${baseUrl}?action=downloadPDF&pnr=${pnr}&perno=${perno}`;
//		console.log('fullUrl : ', fullUrl);
//		onLoading();
//
//		// วิธี 1: เปิดหน้าต่างใหม่ให้โหลด PDF
//		window.open(fullUrl, '_blank');
//
//		// หรือ วิธี 2: ให้ browser โหลดเป็นไฟล์
//		// window.location.href = fullUrl;
//
//		setTimeout(onCloseLoading, 2000);
//	}
//
//}
function printPDF() {
  const iframe = document.querySelector('iframe');
  iframe.contentWindow.focus();
  iframe.contentWindow.print(); // ⚠️ ใช้ได้เฉพาะกรณี iframe เปิด HTML ไม่ใช่ PDF
}

function handleChangeFlight(baseUrl,txid,pnr){
	if (baseUrl && txid && pnr) {
			const fullUrl = `${baseUrl}?action=CHANGE_FLIGHT_FORM_PAGE&txid=${txid}&pnr=${pnr}`;
			console.log('fullUrl : ', fullUrl)
			onLoading()
			$.ajax({
				url: fullUrl,
				type: 'GET',
				success: function(responseHtml) {
					onCloseLoading()
					
				},
				error: function(error) {
					onCloseLoading()
					console.error('Error:', error);
					common_Noti('error', "TICKET NUMBER NOT FOUND");
				}
			});
		}
}
function formatSeatList(productClassDetail) {
	
  return productClassDetail
    .filter(item => !['O', 'I', 'G', 'X', 'F','A','P'].includes(item.serviceClass.charAt(0))) // ตัดตัวที่ไม่ต้องการ
    .map(item => `${item.serviceClass}${item.availabilityStatus}`)
    .join(', ');
}