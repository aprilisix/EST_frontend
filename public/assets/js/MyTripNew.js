
var group_search_id = "";
var departureSelect;
var arrivalSelect;
var dateInput;
var ticketRightSelect;
var childList = [];
const formatDate = (dateStr) => {
	const [year, month, day] = dateStr.split('-');
	return `${day}/${month}/${year}`;
};
function firstpage_validate() {

	var part_zone = $('input[name="part_zone"]:checked').val();
	var ticket_type = $('input[name="ticket_type"]:checked').val();

	if (null === part_zone || undefined === part_zone || null === ticket_type || undefined === ticket_type) {
		common_Noti('warning', 'Please enter required field');
		is_valid = false;
	} else {
		onLoading()
		const button = document.getElementById("submit-btn");
		button.disabled = true;
		button.textContent = "Loading...";

		document.getElementById('manage_form').submit();
	}

}

function group_search_id_change(id) {
	console.log(id);
	group_search_id = id;
	departureSelect = document.querySelector(`div.${id} select[name="filterFrom"]`);
	arrivalSelect = document.querySelector(`div.${id} select[name="filterTo"]`);
	dateInput = document.querySelector(`div.${id} input[name="filterDate"]`);
	//ticketRightSelect = document.querySelector(`div.${id} select[name="filterTicketRight"]`);
	if (!departureSelect || !arrivalSelect || !dateInput) {
		console.error('ไม่สามารถหา elements ได้ กรุณาตรวจสอบ selectors และ attributes ใน HTML');
		return;
	} else {
		// เพิ่ม event listeners สำหรับการเปลี่ยนแปลงค่า
		departureSelect.addEventListener('change', checkAndFetchFlightInfo);
		arrivalSelect.addEventListener('change', checkAndFetchFlightInfo);
		dateInput.addEventListener('change', checkAndFetchFlightInfo);
		//ticketRightSelect.addEventListener('change', checkAndFetchFlightInfo);
	}

}


function fetchFlightInfo(departure, arrival, date, formAction) {
	let loadingContainer = document.getElementById("loading-container");

	// HTML ของ Loading Modal
	let loadingModalHTML = `
	    <div id="loadingModal">
	        <div class="loading-content">
	            <div class="spinner"></div>
	            <p>Loading...</p>
	            <br />
	
	        </div>
	    </div>
	`;

	// เพิ่ม HTML ลงไปใน #loading-container
	loadingContainer.innerHTML = loadingModalHTML;
	$.ajax({
		url: formAction,
		type: 'POST',
		data: { form: departure, to: arrival, date: date, action: 'GET_FLIGHT_INFO' },
		success: function(response) {
			console.log('response one-way', response)
			displayFlightInfo(response, group_search_id);
			let modal = document.getElementById("loadingModal");
			modal.style.display = "none";
		},
		error: function(xhr, status, error) {
			console.error("Error: " + error);
			let modal = document.getElementById("loadingModal");
			modal.style.display = "none";
		}
	});
}
function formatToHHMM(dateTimeString) {
	const date = new Date(dateTimeString);
	return date.toLocaleTimeString('en-US', {
		hour: '2-digit',
		minute: '2-digit',
		hour12: false // Use 24-hour format
	});
}
//document.addEventListener('click', function (e) {
//  const trigger = e.target.closest('.seat-detail-modal');
//  console.log('trigger ',trigger)
//  if (trigger) {
//    e.preventDefault();
//
//    // หา parent flight item (label) ที่กด
//    const flightItem = trigger.closest('label');
//
//    if (flightItem) {
//      const seatDetail = flightItem.querySelector('.seat-detail');
//      const modalBody = document.querySelector('#seatDetailModal .modal-body');
//
//      if (seatDetail && modalBody) {
//        modalBody.innerHTML = seatDetail.innerHTML;
//      }
//
//      const modal = new bootstrap.Modal(document.getElementById('seatDetailModal'));
//      modal.show();
//    }
//  }
//});




function displayFlightInfo(flights, flight_select_id) {
	console.log('flight_select_id : ', flight_select_id)
	const flightInfoContainer = document.getElementById(flight_select_id);
	flightInfoContainer.innerHTML = ''; // ล้างผลลัพธ์ก่อนหน้า

	flights.forEach(flight => {
		const flightItem = document.createElement('label');
		console.log('flight.productClassDetail', flight.productClassDetail)
		flightItem.innerHTML = `
  
       <input type="radio" class="selecte-flight-data one-way" name="flight-select-one-way-departing" hidden />
       <input type="hidden" name="flightSelects"  value="not-select" /> 
	   <input type="hidden" name="BoardPoints" value="${flight.departureLocation}">
	   <input type="hidden" name="OffPoints" value="${flight.arrivalLocation}"> 
	   <input type="hidden" name="FlightDates" value="${formatDate(flight.departureDate)}"> 
	   <input type="hidden" name="FlightNumbers" value="${flight.marketingCompany + flight.flightIdentification}">   
	   <input type="hidden" name="routeType" value="departing">                     
	   <div class="flight-info-result-item">
                            <div class="flight-line-container">
          <div class="flight-code">${flight.marketingCompany}${flight.flightIdentification}</div>
          <div class="route-line">
            <div class="text">${flight.departureLocation} ${formatToHHMM(flight.departureDate + "T" + flight.departureTime)}</div>
            <div class="line-group">
              <div class="top">
                <div class="dash"></div>
                <div class="plane">
                    <svg
                                        width="24"
                                        height="24"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                      >
                                        <g clip-path="url(#clip0_1658_9665)">
                                          <path
                                            d="M10.0203 6.25406L10.6879 6.21198L13.4492 8.45066L11.1202 8.53443L10.0203 6.25406Z"
                                            fill="#6F5B90"
                                          />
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
                                            <rect
                                              width="24"
                                              height="24"
                                              fill="white"
                                            />
                                          </clipPath>
                                        </defs>
                                      </svg>
                </div>
                <div class="solid"></div>
              </div>
              <div class="bottom">${formatDuration(flight.flightDetails.legDuration)}</div>
            </div>
            <div class="text">${flight.arrivalLocation} ${formatToHHMM(flight.arrivalDate + "T" + flight.arrivalTime)}</div>
          </div>
        </div>
        <div class="flight-detail-container">
          <div class="seat-section">
            <div class="label">
              <div>
                <svg
                                      width="24"
                                      height="24"
                                      viewBox="0 0 24 24"
                                      fill="none"
                                      xmlns="http://www.w3.org/2000/svg"
                                    >
                                      <path
                                        d="M7.59 5.66207C6.81 4.88207 6.81 3.61207 7.59 2.83207C8.37 2.05207 9.64 2.05207 10.42 2.83207C11.2 3.61207 11.2 4.88207 10.42 5.66207C9.63 6.45207 8.37 6.45207 7.59 5.66207ZM6 16.2521V7.25207H4V16.2521C4 19.0121 6.24 21.2521 9 21.2521H15V19.2521H9C7.34 19.2521 6 17.9121 6 16.2521ZM20 20.3221L14.93 15.2521H11.5V11.5721C12.9 12.7221 15.1 13.7321 17 13.7321V11.5721C15.34 11.5921 13.39 10.7021 12.33 9.53207L10.93 7.98207C10.74 7.77207 10.5 7.60207 10.24 7.48207C9.95 7.34207 9.62 7.25207 9.28 7.25207H9.25C8.01 7.25207 7 8.26207 7 9.50207V15.2521C7 16.9121 8.34 18.2521 10 18.2521H15.07L18.57 21.7521L20 20.3221Z"
                                        fill="#6F5B90"
                                      />
                                    </svg>
              </div>
              <div>
                <strong>Seat Available</strong>
                <a href="#" class="seat-detail-modal">
                 <svg
                                        width="16"
                                        height="16"
                                        viewBox="0 0 16 16"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                      >
                                        <path
                                          d="M7.99967 14.6663C4.31767 14.6663 1.33301 11.6817 1.33301 7.99967C1.33301 4.31767 4.31767 1.33301 7.99967 1.33301C11.6817 1.33301 14.6663 4.31767 14.6663 7.99967C14.6663 11.6817 11.6817 14.6663 7.99967 14.6663ZM7.33301 7.33301V11.333H8.66634V7.33301H7.33301ZM7.33301 4.66634V5.99967H8.66634V4.66634H7.33301Z"
                                          fill="#351964"
                                        />
                                      </svg>
                </a>
              </div>
            </div>
            <div class="seat-list">${formatSeatList(flight.productClassDetail)}</div>
          </div>
          <div class="aircraft-section">
            <div><strong>Aircraft Type:</strong></div>
            <div>${flight.flightDetails.typeOfAircraft}</div>
          </div>
        </div>
        <div class="seat-detail">
		<ul>
										<li>
											<p>
												<strong>Class</strong>
											</p>
											<p>Business = C, D, J, I (Staff = R)</p>
											<p>Premium Economy = U (Staff = E)</p>
											<p>Economy = Y, B, M, H, Q, T, K, S, X, V, W, L (Staff = N)</p>
										</li>
										<li>
											<p>
												<strong>Number of seat available</strong>
											</p>
											<p>9 = 9 or more than 9 seats available</p>
											<p>RL, EL, NL = waitlisted for bookable ticket</p>
										</li>
										<li>
											<p>
												<strong>Please note that number of seat shown is a
													rough information.</strong>
											</p>
										</li>
									</ul>
        </div>
      </div>
    `;

		flightInfoContainer.appendChild(flightItem);

		document.querySelectorAll('input[type="radio"].selecte-flight-data').forEach(function(radio) {
			radio.addEventListener('change', function() {
				// หา checkbox ที่อยู่ภายใน label เดียวกันกับ radio button นี้

				document.querySelectorAll('input[type="radio"].selecte-flight-data').forEach(function(radio) {
					const label = radio.closest('label'); // หา label ที่เป็น parent ของ radio button
					const relatedCheckbox = label.querySelector('input[name="flightSelects"]'); // หา checkbox ที่มี name="flight-selects" ภายใน label เดียวกัน
					// ถ้า radio เป็น on ให้เปลี่ยน checkbox เป็น select, ถ้าไม่ใช่ให้เป็น not-select
					if (radio.checked) {
						relatedCheckbox.value = "select";
					} else {
						relatedCheckbox.value = "not-select";
					}
				});
			});
		});
	});
}


// Function to fetch flight information
function fetchFlightInfoReturn(departure, arrival, date, e, row, part, formAction) {
	$.ajax({
		url: formAction,
		type: 'POST',
		data: { form: departure, to: arrival, date: date, action: 'GET_FLIGHT_INFO' },
		success: function(response) {
			console.log('response return', response)
			displayFlightInfoReturn(response, e, row, part);

		},
		error: function(xhr, status, error) {
			console.error("Error: " + error);
		}
	});
}

// Function to display flight information
//function displayFlightInfoReturn(flights, e, row, part) {
//	const flightInfoContainer = e;
//	flightInfoContainer.html(``);// ล้างผลลัพธ์ก่อนหน้า
//	console.log(flightInfoContainer);
//
//	flights.forEach(flight => {
//		const flightItem = $('<label>');
//		console.log('flight.productClassDetail',flight.productClassDetail)
//		flightItem.html(`
//  
//       <input type="radio" class="selecte-flight-data onchange="setSelecteFlight()" ${row.attr('tab')}-${row.attr('data-in')}" name="flight-select-${row.attr('tab')}-${row.attr('data-in')}-${row.attr('data-index')}" data-part="${part}-${row.attr('data-index')}" hidden />
//       <input type="hidden" name="flightSelects" value="not-select"  />
//	   <input type="hidden" name="BoardPoints" value="${flight.departureLocation}">
//	   <input type="hidden" name="OffPoints" value="${flight.arrivalLocation}"> 
//	   <input type="hidden" name="FlightDates" value="${formatDate(flight.departureDate)}"> 
//	   <input type="hidden" name="FlightNumbers" value="${flight.marketingCompany + flight.flightIdentification}">     
//	   <input type="hidden" name="routeType" value="${part}">                    
//	   <div class="flight-info-result-item">
//                            <div class="flight-line-container">
//          <div class="flight-code">${flight.marketingCompany}${flight.flightIdentification}</div>
//          <div class="route-line">
//            <div class="text">${flight.departureLocation} ${formatToHHMM(flight.departureDate + "T" + flight.departureTime)}</div>
//            <div class="line-group">
//              <div class="top">
//                <div class="dash"></div>
//                <div class="plane">
//                    <svg
//                                        width="24"
//                                        height="24"
//                                        viewBox="0 0 24 24"
//                                        fill="none"
//                                        xmlns="http://www.w3.org/2000/svg"
//                                      >
//                                        <g clip-path="url(#clip0_1658_9665)">
//                                          <path
//                                            d="M10.0203 6.25406L10.6879 6.21198L13.4492 8.45066L11.1202 8.53443L10.0203 6.25406Z"
//                                            fill="#6F5B90"
//                                          />
//                                          <path
//                                            d="M2.3026 7.33172L2.66389 7.31406L4.83451 9.91507L5.06111 10.2109L5.44519 10.1859L20.5475 9.76252C20.6737 9.75597 20.799 9.77351 20.9161 9.8141C21.0333 9.85469 21.1398 9.9175 21.2294 9.99884C21.3191 10.0802 21.39 10.1784 21.438 10.2876C21.4861 10.3969 21.5102 10.515 21.509 10.6349C21.5114 10.7548 21.4884 10.8747 21.4415 10.9876C21.3946 11.1006 21.3246 11.2042 21.2358 11.2924C21.147 11.3807 21.0412 11.4517 20.9245 11.5014C20.8078 11.551 20.6827 11.5782 20.5565 11.5814L14.9644 11.7782L14.6819 11.7958L14.4729 11.9614L7.88043 17.3537L7.23908 17.3133L10.6215 13.174L11.6545 11.9071L9.99948 11.9712L3.6544 12.1894L2.3026 7.33172Z"
//                                            fill="#6F5B90"
//                                          />
//                                          <path
//                                            fill-rule="evenodd"
//                                            clip-rule="evenodd"
//                                            d="M16.4533 14.4521C16.6024 14.1826 16.8558 13.9767 17.1579 13.8796C17.4601 13.7825 17.786 13.8022 18.0642 13.9344C18.3424 14.0665 18.5499 14.3004 18.6412 14.5844C18.7325 14.8684 18.7 15.1793 18.5509 15.4488C18.4019 15.7183 18.1484 15.9242 17.8463 16.0213C17.5442 16.1184 17.2182 16.0987 16.94 15.9665C16.6619 15.8344 16.4543 15.6006 16.363 15.3166C16.2718 15.0325 16.3042 14.7216 16.4533 14.4521Z"
//                                            fill="#6F5B90"
//                                          />
//                                        </g>
//                                        <defs>
//                                          <clipPath id="clip0_1658_9665">
//                                            <rect
//                                              width="24"
//                                              height="24"
//                                              fill="white"
//                                            />
//                                          </clipPath>
//                                        </defs>
//                                      </svg>
//                </div>
//                <div class="solid"></div>
//              </div>
//				<div class="bottom">${formatDuration(flight.flightDetails.legDuration)}</div>
//				</div>
//				<div class="text">${flight.arrivalLocation} ${formatToHHMM(flight.arrivalDate + "T" + flight.arrivalTime)}</div>
//			</div>
//			</div>
//			<div class="flight-detail-container">
//			<div class="seat-section">
//				<div class="label">
//				<div>
//					<svg
//										width="24"
//										height="24"
//										viewBox="0 0 24 24"
//                                      fill="none"
//                                      xmlns="http://www.w3.org/2000/svg"
//                                    >
//                                      <path
//                                        d="M7.59 5.66207C6.81 4.88207 6.81 3.61207 7.59 2.83207C8.37 2.05207 9.64 2.05207 10.42 2.83207C11.2 3.61207 11.2 4.88207 10.42 5.66207C9.63 6.45207 8.37 6.45207 7.59 5.66207ZM6 16.2521V7.25207H4V16.2521C4 19.0121 6.24 21.2521 9 21.2521H15V19.2521H9C7.34 19.2521 6 17.9121 6 16.2521ZM20 20.3221L14.93 15.2521H11.5V11.5721C12.9 12.7221 15.1 13.7321 17 13.7321V11.5721C15.34 11.5921 13.39 10.7021 12.33 9.53207L10.93 7.98207C10.74 7.77207 10.5 7.60207 10.24 7.48207C9.95 7.34207 9.62 7.25207 9.28 7.25207H9.25C8.01 7.25207 7 8.26207 7 9.50207V15.2521C7 16.9121 8.34 18.2521 10 18.2521H15.07L18.57 21.7521L20 20.3221Z"
//                                        fill="#6F5B90"
//                                      />
//                                    </svg>
//              </div>
//              <div>
//                <strong>Seat Available</strong>
//                <a href="#" class="seat-detail-modal">
//                 <svg
//                                        width="16"
//                                        height="16"
//                                        viewBox="0 0 16 16"
//                                        fill="none"
//                                        xmlns="http://www.w3.org/2000/svg"
//                                      >
//                                        <path
//                                          d="M7.99967 14.6663C4.31767 14.6663 1.33301 11.6817 1.33301 7.99967C1.33301 4.31767 4.31767 1.33301 7.99967 1.33301C11.6817 1.33301 14.6663 4.31767 14.6663 7.99967C14.6663 11.6817 11.6817 14.6663 7.99967 14.6663ZM7.33301 7.33301V11.333H8.66634V7.33301H7.33301ZM7.33301 4.66634V5.99967H8.66634V4.66634H7.33301Z"
//                                          fill="#351964"
//                                        />
//                                      </svg>
//                </a>
//              </div>
//            </div>
//            <div class="seat-list">${formatSeatList(flight.productClassDetail)}</div>
//          </div>
//          <div class="aircraft-section">
//            <div><strong>Aircraft Type:</strong></div>
//            <div>${flight.flightDetails.typeOfAircraft}</div>
//          </div>
//        </div>
//        <div class="seat-detail">
//          <ul>
//            <li>
//              <p><strong>Class (2)</strong></p>
//              <p>Business = C, D, J, I, R</p>
//              <p>Economy = Y, B, M, H, Q, T, K, S, X, V, W, L, N</p>
//            </li>
//            <li>
//              <p><strong>Number of seat available</strong></p>
//              <p>9 = 9 or more than 9 seats available</p>
//              <p>RL, NL = waitlisted for bookable ticket</p>
//            </li>
//            <li>
//              <p><strong>Please note that number of seat shown is rough information.</strong></p>
//            </li>
//          </ul>
//        </div>
//      </div>
//    `);
//		console.log(flightItem);
//
//		flightItem.appendTo(flightInfoContainer);
//		document.querySelectorAll('input[type="radio"].selecte-flight-data').forEach(function(radio) {
//			radio.addEventListener('change', function() {
//				// หา checkbox ที่อยู่ภายใน label เดียวกันกับ radio button นี้
//
//				document.querySelectorAll('input[type="radio"].selecte-flight-data').forEach(function(radio) {
//					const label = radio.closest('label'); // หา label ที่เป็น parent ของ radio button
//					const relatedCheckbox = label.querySelector('input[name="flightSelects"]'); // หา checkbox ที่มี name="flight-selects" ภายใน label เดียวกัน
//					// ถ้า radio เป็น on ให้เปลี่ยน checkbox เป็น select, ถ้าไม่ใช่ให้เป็น not-select
//					if (radio.checked) {
//						relatedCheckbox.value = "select";
//					} else {
//						relatedCheckbox.value = "not-select";
//					}
//				});
//			});
//		});
//
//
//	});
//}
// ฟังก์ชันช่วยเหลือ
function formatTime(date, time) {
	const formattedDate = new Date(`${date}T${time}`);
	return formattedDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function formatDuration(duration) {
	const hours = parseInt(duration.substring(0, 2), 10);
	const minutes = parseInt(duration.substring(2, 4), 10);
	return `${hours} hrs ${minutes} mins`;
}

function formatSeatList(productClassDetail) {
	
  return productClassDetail
    .filter(item => !['O', 'I', 'G', 'X', 'F','A','P'].includes(item.serviceClass.charAt(0))) // ตัดตัวที่ไม่ต้องการ
    .map(item => `${item.serviceClass}${item.availabilityStatus}`)
    .join(', ');
}

function formatTime(date, time) {
	const formattedDate = new Date(`${date}T${time}`);
	return formattedDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}


function formatDuration(duration) {
	const hours = duration.substring(0, 2);
	const minutes = duration.substring(2, 4);
	return `${hours} hrs ${minutes} mins`;
}




function checkAndFetchFlightInfo(formAction) {
	const departure = document.getElementById("one-way-from").value;
	const arrival = document.getElementById("one-way-to").value;
	const date = document.getElementById("one-way-date").value;
	console.log(`departure : ${departure} arrival : ${arrival} date : ${date}`);
	if (departure && arrival && date) {
		fetchFlightInfo(departure, arrival, date, formAction);
	}
}
var partTemp = "";
function checkAndFetchFlightInfoReturn(element, part, formAction) {
	var row = $(element).closest('.input-group-dynamic-row-container');


	// ดึงค่า index จาก data-index
	var index = row.attr('data-index');
	console.log(index);

	var departureSelect = row.find('select[name="filterFrom"]');
	var arrivalSelect = row.find('select[name="filterTo"]');
	var dateInput = row.find('input[name="filterDate"]');
	var flight_select = row.find('.flight-select');

	var departure = departureSelect.val();
	var arrival = arrivalSelect.val();
	var date = dateInput.val();

	if (!part) {
		part = partTemp
	}
	partTemp = part
	console.log(`returning departure : ${departure} arrival : ${arrival} date : ${date} part : ${part}`);
	if (departure && arrival && date) {
		countDeparting();
		fetchFlightInfoReturn(departure, arrival, date, flight_select, row, part, formAction);
	}
}
function removeOriginDestinationRow(e) {
	e.preventDefault();
	var item = $(this).closest('.input-group-dynamic-row-container');
	var container = item.closest('.location-select');


	if (container.find('.input-group-dynamic-row-container').length > 1) {
		item.remove();
		updateRowCount(container);
		updateRowIndices(container);
	} else {

		console.log("Cannot remove the last row");
	}
}
//function addReturnRow(location) {
//
//
//
//	$('.add-row-button .button', location).click(function() {
//		var container = $(this).closest('.location-select');
//		var rowCount = container.find('.input-group-dynamic-row-container').length;
//		console.log(rowCount);
//		console.log('location : ', location);
//		if (rowCount < 3) {
//			var originalRow = container.find('.input-group-dynamic-row-container').first();
//
//			// Destroy Select2 บนองค์ประกอบต้นฉบับ
//			originalRow.find('.select-2').select2('destroy');
//
//			// Clone องค์ประกอบโดยไม่ clone data และ events
//			var newRow = originalRow.clone(false);
//
//			// Re-initialize Select2 บนองค์ประกอบต้นฉบับ
//			originalRow.find('.select-2').select2();
//
//			// ลบคลาส 'no-button' จากแถวใหม่
//			newRow.removeClass('no-button');
//
//			// ผูกเหตุการณ์ลบกับปุ่มลบในแถวใหม่
//			newRow.find('.remove-button .button').click(removeOriginDestinationRow);
//
//			// หาองค์ประกอบเป้าหมายที่ต้องการแทรกก่อนหน้า
//			var addButton = container.find('.add-row-button');
//
//			// แทรกแถวใหม่ก่อนปุ่มเพิ่ม
//			newRow.insertBefore(addButton);
//
//			// Re-initialize Select2 บนองค์ประกอบที่ clone มา
//			newRow.find('.select-2').select2();
//			console.log(newRow.find('.flight-select'));
//
//			newRow.find('.flight-select').html(``);
//			// ผูกเหตุการณ์ใหม่กับแถวที่ clone มา
//			newRow.find('input').each(function() {
//				this.addEventListener('change', function(e) {
//					checkAndFetchFlightInfoReturn(this);
//				});
//			});
//			newRow.find('select').on('select2:select', function() {
//				checkAndFetchFlightInfoReturn(this);
//			});
//
//			// Initialize Flatpickr บน datepicker ที่ clone มา
//			newRow.find('.datepicker').flatpickr({
//				dateFormat: "d/m/Y",
//			});
//
//			updateRowCount(container);
//			updateRowIndices(container); // อัปเดต index หลังจากเพิ่มแถวใหม่
//		}
//	});
//
//	// ผูกเหตุการณ์ลบกับปุ่มลบในแถวที่มีอยู่แล้ว
//	$('.remove-button .button', location).click(removeOriginDestinationRow);
//
//	updateRowCount($(location));
//	updateRowIndices($(location)); // ตั้งค่า index เริ่มต้น
//}
//
//function updateRowCount(container) {
//	var rowCount = container.find('.input-group-dynamic-row-container').length;
//	container.find('.add-row-button .button').prop('disabled', rowCount >= 3);
//}
//
//function updateRowIndices(container) {
//	container.find('.input-group-dynamic-row-container').each(function(index) {
//		$(this).attr('data-index', index);
//		const data_in = $(this).attr('data-in');
//		const data_part = $(this).attr('data-part');
//		const tap = $(this).attr('tap');
//		// อัปเดต name ของ input[type="radio"] ทุกตัวตาม data-index
//		$(this).find('input[type="radio"]').each(function(radioIndex) {
//			$(this).attr('name', `flight-select-${data_part}-${data_in}-${index}`);
//			$(this).attr('data-part', `${data_in}-${index}`);
//		});
//	});
//}
//
//
//var isMyTripSelectSegment = $('.master-data-container.ticket-requisition');
//addReturnRow(isMyTripSelectSegment);
//
//function resetSelectedFlightData() {
//	document.querySelectorAll('input[type="radio"].selecte-flight-data').forEach(function(input) {
//		input.checked = false;
//	});
//}
//
//document.querySelectorAll('.type-select-row label').forEach(function(label) {
//	label.addEventListener('click', function() {
//		resetSelectedFlightData();
//	});
//});

$('#contactName').bind('keypress', function(e) {
	return common_Validate(e, 'STRING_AND_SPACE');
});
$('#tel').bind('keypress', function(e) {
	return common_Validate(e, 'NUMBER_ONLY');
});



function countDeparting() {
	countDepart++;
	console.log('countDepart : ', countDepart);
}
document.querySelectorAll('.entitled-ticket-of').forEach(element => {
	element.style.display = 'none';
});
function handleCheckboxChange(checkbox) {
	const age = parseInt(checkbox.getAttribute("data-age").split(".")[0], 10);
	const bussinessRadio = document.getElementById("bussiness");
	const economyRadio = document.getElementById("economy");
	const familyCode = checkbox.getAttribute("data-family-code");
	const citizen = checkbox.getAttribute("data-citizen");
	economyRadio.checked = false;
	bussinessRadio.checked = false;
	if (checkbox.checked && (age < 12 || familyCode === "COM")) {
		bussinessRadio.disabled = true;
	} else {
		const disableRadio = Array.from(document.querySelectorAll(".passenger-checkbox")).some(cb => cb.checked && ((parseInt(cb.getAttribute("data-age").split(".")[0], 10) < 12) || cb.getAttribute("data-family-code") === "COM"));
		bussinessRadio.disabled = disableRadio;
	}
	const disableEntitledTicketOf = Array.from(document.querySelectorAll(".passenger-checkbox")).some(cb => cb.checked && cb.getAttribute("data-family-code") === "COM");
	if (disableEntitledTicketOf) {
		document.querySelectorAll('.entitled-ticket-of').forEach(element => {
			element.style.display = 'grid';
		});
	} else {
		document.querySelectorAll('.entitled-ticket-of').forEach(element => {
			element.style.display = 'none';
		});
	}
	const data = {
		familyCode: familyCode,
		age: age,
		citizen: citizen

	}

	if (checkbox.checked) {
		if (age < 2) {
			childList.push(data)
		}
		if (checkbox.checked && familyCode === "EMP" || familyCode === "SPOUSE" || familyCode === "FE" || familyCode === "ME") {
			childList.push(data)
		}
	} else {
		const index = childList.findIndex((i) => i.citizen === citizen);
		if (index !== -1) {
			childList.splice(index, 1);
		}
	}
}

function handleCheckboxChangeRType(checkbox) {
	const age = parseInt(checkbox.getAttribute("data-age").split(".")[0], 10);
	const bussinessRadio = document.getElementById("bussiness");
	const economyRadio = document.getElementById("economy");
	const familyCode = checkbox.getAttribute("data-family-code");
	const citizen = checkbox.getAttribute("data-citizen");
	const data = {
		familyCode: familyCode,
		age: age,
		citizen: citizen

	}

	if (checkbox.checked) {
		if (age < 2) {
			childList.push(data)
		}
		if (checkbox.checked && familyCode === "EMP" || familyCode === "SPOUSE" || familyCode === "FE" || familyCode === "ME") {
			childList.push(data)
		}
	} else {
		const index = childList.findIndex((i) => i.citizen === citizen);
		if (index !== -1) {
			childList.splice(index, 1);
		}
	}
}
////////////////////////////////////////////
let dep = []
let re = []
let startDate = "";
var endDate = null;
$(document).ready(function() {
	let element = document.getElementById("min-date");
	let minDate = formatDateToDMY(new Date())
	if (element !== null && (element.value !== "" && element.value !== null)) {
		minDate = element.value;
	}
//	let maxDate = getDatePlus3Months()
//	console.log('minDate : ', minDate)
//	console.log('maxDate : ', maxDate)
//	flatpickr(".endDate", {
//		enableTime: false,
//		dateFormat: "d/m/Y",
//		minDate: minDate,
//		maxDate: maxDate
//	});
});
$(document).ready(function() {
	let maxDate = getDatePlus3Months()
	console.log('maxDate : ', maxDate)
	flatpickr(".datepicker", {
		enableTime: false,
		disableMobile: true,
		dateFormat: "d/m/Y",
		maxDate: maxDate
	});
});
function formatDateToDMY(date) {
	const day = String(date.getDate()).padStart(2, "0"); // Get day and pad with leading zero
	const month = String(date.getMonth() + 1).padStart(2, "0"); // Get month (0-based) and pad
	const year = date.getFullYear(); // Get full year

	return `${day}/${month}/${year}`;
}
function returnId() {

	return (rcount++);
}
function departingId() {

	return (dcount++);
}
function onewayId() {

	return (dcount++);
}
const departingIdTemp = [0]
const returningIdTemp = [0]
const onewayIdTemp = [0]
document.getElementById('addNewRowOneWay').addEventListener('click', async function() {
	const addSegmentButton = document.getElementById('addNewRowOneWay');
	if (onewayIdTemp.length < 3) {
		const id = onewayId();
		onewayIdTemp.push(id)
		if (onewayIdTemp.length === 3) {
			addSegmentButton.disabled = true;
			addSegmentButton.classList.add('disabled');
		}
		console.log("airportList",airportList)
		generateSelectFromToReturn(id, 'oneway-departing', airportList)
	} else {
		addSegmentButton.disabled = true;
		addSegmentButton.classList.add('disabled');
	}
});
document.getElementById('addNewRowD').addEventListener('click', async function() {
	const addSegmentButton = document.getElementById('addNewRowD');
	if (departingIdTemp.length < 3) {
		const id = departingId();
		departingIdTemp.push(id)
		if (departingIdTemp.length === 3) {
			addSegmentButton.disabled = true;
			addSegmentButton.classList.add('disabled');
		}
		generateSelectFromToReturn(id, 'departing', airportList)
	} else {
		addSegmentButton.disabled = true;
		addSegmentButton.classList.add('disabled');
	}
});
document.getElementById('addNewRowR').addEventListener('click', async function() {
	const addSegmentButton = document.getElementById('addNewRowR');
	if (returningIdTemp.length < 3) {
		const id = returnId();
		returningIdTemp.push(id)
		if (returningIdTemp.length === 3) {
			addSegmentButton.disabled = true;
			addSegmentButton.classList.add('disabled');
		}
		generateSelectFromToReturn(id, 'returning', airportListReturning)
	} else {
		addSegmentButton.disabled = true;
		addSegmentButton.classList.add('disabled');
	}

});

function generateSelectFromToReturn(id, part, airPort) {
	console.log('departingId : ', departingIdTemp)
	console.log('returningId : ', returningIdTemp)
	const newRow = document.createElement('div');
	newRow.className = `return-${part}-dynamic clearDataSelect-${part}`;
	newRow.innerHTML = `
		    <div class="input-group-row  ${part === 'oneway-departing' ? 'no-button' : ''}">
		        <div class="input-section-search">
		            <div class="input-group">
		                <label>
		                    <span>
		                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
		                            <path
		                                d="M20.2544 6.5592C20.3513 6.553 20.4514 6.5561 20.5453 6.58403C20.6921 6.62497 20.8233 6.70917 20.9216 6.82567C21.02 6.94217 21.081 7.08557 21.0967 7.23721C21.1124 7.38886 21.0822 7.54173 21.0098 7.67594C20.9375 7.81015 20.8264 7.91947 20.6911 7.9897L16.3515 10.341L16.1087 10.462L16.0117 10.7289L13.1275 17.6626L12.7877 17.8077L13.6123 13.2261L13.9032 11.6505L12.4968 12.4022L7.60019 15.0444L4.52121 11.6986L4.64223 11.6257L7.47918 12.8871L7.84223 13.0562L8.15719 12.8622L19.9642 6.63212C20.0544 6.58681 20.1535 6.56191 20.2544 6.5592Z"
		                                fill="#6F5B90"
		                            />
		                            <path d="M10.5333 7.57777L13.5153 8.30466L11.915 9.12929L10.1695 7.79576L10.5333 7.57777Z" fill="#6F5B90" />
		                        </svg>
		                    </span>
		                    <span>From</span>
		                </label>
		                <select class="select-2 orign" name="${part}-origin-select-${id}" id="${part}-origin-select-${id}" onchange="getFlightInfo(${id},'${part}','${formAction}','false')">
		                    <option disabled selected value="">Select</option>
							${airPort.map(i => `<option value="${i.airPortCode}">${i.airPortCode}:${i.cityName}</option>`).join('')}
		                </select>
		            </div>
		            <div class="input-group">
		                <label>
		                    <span>
		                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
		                            <g clip-path="url(#clip0_1571_7488)">
		                                <path d="M10.0206 6.25418L10.6882 6.2121L13.4495 8.45078L11.1204 8.53456L10.0206 6.25418Z" fill="#6F5B90" />
		                                <path
		                                    d="M2.30285 7.33184L2.66414 7.31418L4.83475 9.91519L5.06136 10.211L5.44543 10.186L20.5477 9.76264C20.6739 9.75609 20.7992 9.77363 20.9164 9.81422C21.0335 9.85481 21.14 9.91763 21.2297 9.99896C21.3193 10.0803 21.3903 10.1785 21.4383 10.2877C21.4863 10.397 21.5104 10.5151 21.5093 10.6351C21.5116 10.7549 21.4887 10.8748 21.4417 10.9877C21.3948 11.1007 21.3249 11.2043 21.2361 11.2926C21.1473 11.3808 21.0414 11.4518 20.9247 11.5015C20.8081 11.5511 20.6829 11.5783 20.5568 11.5816L14.9647 11.7784L14.6821 11.7959L14.4731 11.9615L7.88067 17.3538L7.23932 17.3134L10.6218 13.1742L11.6548 11.9072L9.99973 11.9713L3.65464 12.1895L2.30285 7.33184Z"
		                                    fill="#6F5B90"
		                                />
		                                <path
		                                    fill-rule="evenodd"
		                                    clip-rule="evenodd"
		                                    d="M16.4535 14.4522C16.6026 14.1828 16.8561 13.9768 17.1582 13.8797C17.4603 13.7826 17.7863 13.8023 18.0644 13.9345C18.3426 14.0667 18.5502 14.3005 18.6414 14.5845C18.7327 14.8685 18.7002 15.1794 18.5512 15.4489C18.4021 15.7184 18.1486 15.9243 17.8465 16.0214C17.5444 16.1185 17.2184 16.0988 16.9403 15.9666C16.6621 15.8345 16.4546 15.6007 16.3633 15.3167C16.272 15.0327 16.3045 14.7217 16.4535 14.4522Z"
		                                    fill="#6F5B90"
		                                />
		                            </g>
		                            <defs>
		                                <clipPath id="clip0_1571_7488">
		                                    <rect width="24" height="24" fill="white" />
		                                </clipPath>
		                            </defs>
		                        </svg>
		                    </span>
		                    <span>To</span>
		                </label>
		                <select class="select-2 destination" name="${part}-destination-select-${id}" id="${part}-destination-select-${id}" onchange="getFlightInfo(${id},'${part}','${formAction}','false')">
		                   	<option disabled selected value="">Select</option>
							${airPort.map(i => `<option value="${i.airPortCode}">${i.airPortCode}:${i.cityName}</option>`).join('')}
		                </select>
		            </div>
		            <div class="input-group">
		                <label>
		                    <span>
		                        <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg">
		                            <path
		                                d="M15.9005 12.1825C15.9587 12.2406 16.0049 12.3095 16.0364 12.3855C16.0679 12.4614 16.0841 12.5428 16.0841 12.625C16.0841 12.7072 16.0679 12.7886 16.0364 12.8645C16.0049 12.9405 15.9587 13.0094 15.9005 13.0675L12.1505 16.8175C12.0925 16.8757 12.0235 16.9219 11.9475 16.9534C11.8716 16.9849 11.7902 17.0011 11.708 17.0011C11.6258 17.0011 11.5444 16.9849 11.4685 16.9534C11.3925 16.9219 11.3236 16.8757 11.2655 16.8175L9.39051 14.9425C9.3324 14.8844 9.2863 14.8154 9.25485 14.7395C9.2234 14.6636 9.20722 14.5822 9.20722 14.5C9.20722 14.4178 9.2234 14.3364 9.25485 14.2605C9.2863 14.1846 9.3324 14.1156 9.39051 14.0575C9.50787 13.9401 9.66704 13.8742 9.83301 13.8742C9.91519 13.8742 9.99656 13.8904 10.0725 13.9218C10.1484 13.9533 10.2174 13.9994 10.2755 14.0575L11.708 15.4913L15.0155 12.1825C15.0736 12.1243 15.1425 12.0781 15.2185 12.0466C15.2944 12.0151 15.3758 11.9989 15.458 11.9989C15.5402 11.9989 15.6216 12.0151 15.6975 12.0466C15.7735 12.0781 15.8425 12.1243 15.9005 12.1825Z"
		                                fill="#6F5B90"
		                            />
		                            <path
		                                d="M6.70801 2C6.87377 2 7.03274 2.06585 7.14995 2.18306C7.26716 2.30027 7.33301 2.45924 7.33301 2.625V3.25H17.333V2.625C17.333 2.45924 17.3989 2.30027 17.5161 2.18306C17.6333 2.06585 17.7922 2 17.958 2C18.1238 2 18.2827 2.06585 18.4 2.18306C18.5172 2.30027 18.583 2.45924 18.583 2.625V3.25H19.833C20.496 3.25 21.1319 3.51339 21.6008 3.98223C22.0696 4.45107 22.333 5.08696 22.333 5.75V19.5C22.333 20.163 22.0696 20.7989 21.6008 21.2678C21.1319 21.7366 20.496 22 19.833 22H4.83301C4.16997 22 3.53408 21.7366 3.06524 21.2678C2.5964 20.7989 2.33301 20.163 2.33301 19.5V5.75C2.33301 5.08696 2.5964 4.45107 3.06524 3.98223C3.53408 3.51339 4.16997 3.25 4.83301 3.25H6.08301V2.625C6.08301 2.45924 6.14886 2.30027 6.26607 2.18306C6.38328 2.06585 6.54225 2 6.70801 2ZM4.83301 4.5C4.50149 4.5 4.18354 4.6317 3.94912 4.86612C3.7147 5.10054 3.58301 5.41848 3.58301 5.75V19.5C3.58301 19.8315 3.7147 20.1495 3.94912 20.3839C4.18354 20.6183 4.50149 20.75 4.83301 20.75H19.833C20.1645 20.75 20.4825 20.6183 20.7169 20.3839C20.9513 20.1495 21.083 19.8315 21.083 19.5V5.75C21.083 5.41848 20.9513 5.10054 20.7169 4.86612C20.4825 4.6317 20.1645 4.5 19.833 4.5H4.83301Z"
		                                fill="#6F5B90"
		                            />
		                            <path
		                                d="M5.45801 7C5.45801 6.83424 5.52386 6.67527 5.64107 6.55806C5.75828 6.44085 5.91725 6.375 6.08301 6.375H18.583C18.7488 6.375 18.9077 6.44085 19.025 6.55806C19.1422 6.67527 19.208 6.83424 19.208 7V8.25C19.208 8.41576 19.1422 8.57473 19.025 8.69194C18.9077 8.80915 18.7488 8.875 18.583 8.875H6.08301C5.91725 8.875 5.75828 8.80915 5.64107 8.69194C5.52386 8.57473 5.45801 8.41576 5.45801 8.25V7Z"
		                                fill="#6F5B90"
		                            />
		                        </svg>
		                    </span>
		                    <span>Travel Date</span>
		                </label>
						<input type="text" class="datepicker-flight-date ${part === "returning" ? 'endDate' : ''}" placeholder="Select Date" id="${part}-picker-${id}" name="${part}-picker-${id}" required="required" onchange="getFlightInfo(${id},'${part}','${formAction}','false')"/>
						
		            </div>
					<div class="input-group">
						<div class="action">
						<button class="link" type="button" onclick="removeRow(this,'${part}','${id}');">
						        <svg width="24" height="32" viewBox="0 0 24 32" fill="none" xmlns="http://www.w3.org/2000/svg">
						            <path
						                d="M12 22.5C9.21523 22.5 6.54451 21.3938 4.57538 19.4246C2.60625 17.4555 1.5 14.7848 1.5 12C1.5 9.21523 2.60625 6.54451 4.57538 4.57538C6.54451 2.60625 9.21523 1.5 12 1.5C14.7848 1.5 17.4555 2.60625 19.4246 4.57538C21.3938 6.54451 22.5 9.21523 22.5 12C22.5 14.7848 21.3938 17.4555 19.4246 19.4246C17.4555 21.3938 14.7848 22.5 12 22.5ZM12 24C15.1826 24 18.2348 22.7357 20.4853 20.4853C22.7357 18.2348 24 15.1826 24 12C24 8.8174 22.7357 5.76515 20.4853 3.51472C18.2348 1.26428 15.1826 0 12 0C8.8174 0 5.76515 1.26428 3.51472 3.51472C1.26428 5.76515 0 8.8174 0 12C0 15.1826 1.26428 18.2348 3.51472 20.4853C5.76515 22.7357 8.8174 24 12 24Z"
						                fill="black"
						            />
						            <path
						                d="M6 12C6 11.8011 6.07902 11.6103 6.21967 11.4697C6.36032 11.329 6.55109 11.25 6.75 11.25H17.25C17.4489 11.25 17.6397 11.329 17.7803 11.4697C17.921 11.6103 18 11.8011 18 12C18 12.1989 17.921 12.3897 17.7803 12.5303C17.6397 12.671 17.4489 12.75 17.25 12.75H6.75C6.55109 12.75 6.36032 12.671 6.21967 12.5303C6.07902 12.3897 6 12.1989 6 12Z"
						                fill="black"
						            />
						        </svg>
						</button>
						</div>
					</div>
		        </div>


		    </div>
		    <div class="flight-select">
		        <div class="return-${part}-${id}"></div>
		    </div>
		`;
	const container = document.querySelector(`.${part}-select .input-group-dynamic-row-container`);

	if (container) {
		container.appendChild(newRow);
		$('.select-2').select2();
		let maxDate = getDatePlus3Months()
		let element = document.getElementById("min-date");
					let minDate = formatDateToDMY(new Date())
					if (element !== null && (element.value !== "" && element.value !== null)) {
						minDate = element.value;
					}
					console.log('minDate : ', minDate)
					console.log('maxDate : ', maxDate)
					flatpickr(".datepicker-flight-date", {
						enableTime: false,
						disableMobile: true,
						dateFormat: "d/m/Y",
						minDate: minDate,
						maxDate: maxDate
					});

//		$(".datepicker-flight-date").flatpickr({
//			dateFormat: "d/m/Y",
//			maxDate:maxDate,
//			minDate:"today"
//		});
//		if (part === "returning") {
//			let element = document.getElementById("min-date");
//			let minDate = formatDateToDMY(new Date())
//			if (element !== null && (element.value !== "" && element.value !== null)) {
//				minDate = element.value;
//			}
//			let maxDate = getDatePlus3Months()
//			console.log('minDate : ', minDate)
//			console.log('maxDate : ', maxDate)
//			flatpickr(".endDate", {
//				enableTime: false,
//				dateFormat: "d/m/Y",
//				minDate: minDate,
//				maxDate: maxDate
//			});
//		}
	} else {
		console.error('Container not found');
	}

}
function removeRow(button, part, id) {
	const row = button.closest(`.return-${part}-dynamic`);
	row.remove();
	console.log('id ', id);
	console.log('part ', part);
	if (part !== null && part !== "") {
		

		
		const idInt = parseInt(id);
		if (part === "departing") {
			const index = departingIdTemp.indexOf(idInt);
			if (index > -1) {
				departingIdTemp.splice(index, 1); // ลบค่าออกจากอาร์เรย์
			}
			if (departingIdTemp.length < 3) {
				const addSegmentButton = document.getElementById('addNewRowD');
				addSegmentButton.disabled = false;
				addSegmentButton.classList.remove('disabled');
			}
			console.log('departingId : ', departingIdTemp);
		} else if (part === "returning") {
			const index = returningIdTemp.indexOf(idInt);
			if (index > -1) {
				returningIdTemp.splice(index, 1); // ลบค่าออกจากอาร์เรย์
			}
			if (returningIdTemp.length < 3) {
				const addSegmentButton = document.getElementById('addNewRowR');
				addSegmentButton.disabled = false;
				addSegmentButton.classList.remove('disabled');
			}
			console.log('returningId : ', returningIdTemp);
		} else if (part === "oneway-departing") {
			const index = onewayIdTemp.indexOf(idInt);
			if (index > -1) {
				onewayIdTemp.splice(index, 1); // ลบค่าออกจากอาร์เรย์
			}
			if (onewayIdTemp.length < 3) {
				const addSegmentButton = document.getElementById('addNewRowOneWay');
				addSegmentButton.disabled = false;
				addSegmentButton.classList.remove('disabled');
			}
			console.log('onewayIdTemp : ', onewayIdTemp);
		}
		let element = document.getElementById("min-date");
		const dateInputs = document.querySelectorAll('.datepicker-flight-date');
		
		const dateStrings = [];

		dateInputs.forEach((input, index) => {
		    const value = input.value.trim(); // ตัดช่องว่างหัว-ท้าย
		    if (value) {
		        console.log(`Date ${index + 1}: ${value}`);
		        dateStrings.push(value);
		    }
		});

		// แปลงวันที่เป็น Date object แบบปลอดภัย
		const dates = dateStrings.map(dateStr => {
		    const [day, month, year] = dateStr.split('/');
		    return new Date(`${year}-${month}-${day}`); // new Date("2025-05-16")
		}).filter(date => !isNaN(date)); // กรอง Invalid Date ออก

		// เช็คก่อนใช้งาน
		if (dates.length > 0) {
		    const dateLast = new Date(Math.max(...dates));
		    console.log("dateLast: " + dateLast.toISOString().split('T')[0]); // แสดง yyyy-MM-dd
		    element.value = dateLast.toLocaleDateString('en-GB'); // ฟอร์แมต dd/MM/yyyy
		} else {
		    console.log("ไม่พบวันที่ที่ถูกต้อง");
		    element.value = "";
		}
		
		let maxDate = getDatePlus3Months()
		let minDate = document.getElementById("min-date").value;
		console.log('minDate : ', minDate)
		console.log('maxDate : ', maxDate)
		flatpickr(".datepicker-flight-date", {
				enableTime: false,
				disableMobile: true,
				dateFormat: "d/m/Y",
				minDate: minDate,
				maxDate: maxDate
		});			
	}
}
function parseDate(dateStr) {
	// Split the date string into parts (DD/MM/YYYY)
	const [day, month, year] = dateStr.split("/").map(Number);
	// Create a Date object (JavaScript months are zero-based)
	return new Date(year, month - 1, day);
}

const dateNotSelect = new Proxy([], {
  set(target, property, value) {
    target[property] = value;
	const latestSelectedDate = getLatestSelectedDate();
	const today = new Date();
	const minSelectableDate = latestSelectedDate > today ? latestSelectedDate : today;
	let maxDate = getDatePlus3Months()
	flatpickr(".datepicker", {
				enableTime: false,
				disableMobile: true,
				dateFormat: "d/m/Y",
				maxDate: maxDate,
				disable: target.map(d => formatDateToYMD(d)),
				minDate:"today"
			});

    return true;
  }
});

document.addEventListener('DOMContentLoaded', function () {
  let maxDate = getDatePlus3Months();
  console.log("maxDate:", maxDate); // ตรวจสอบค่า maxDate

  flatpickr(".datepicker", {
    enableTime: false,
	disableMobile: true,
    dateFormat: "d/m/Y",
    maxDate: maxDate,
    minDate: "today"
  });

  // ตรวจสอบว่า flatpickr ติดตั้งและใช้งานกับทุก input หรือไม่
  const datepickerElements = document.querySelectorAll(".datepicker-flight-date");
  console.log("datepicker elements after initialization:", datepickerElements); // ตรวจสอบว่า flatpickr ติดตั้งแล้ว
});
function formatDateToYMD(dateString) {
  const parts = dateString.split('/');
  return `${parts[2]}-${parts[1]}-${parts[0]}`;
}
function getLatestSelectedDate() {
  if (dateNotSelect.length === 0) return new Date();

  const dates = dateNotSelect.map(d => {
    const parts = d.split('/');
    return new Date(`${parts[2]}-${parts[1]}-${parts[0]}`);
  });

  return new Date(Math.max(...dates));
}
function getFlightInfo(id, part, formAction, isOneWay) {
	console.log('isOneWay', isOneWay)
	var form = ""
	var to = ""
	var date = ""
	let isDup = false;
	


	if (isOneWay === 'true') {
		form = document.getElementById(`${part}-origin-select-${id}`).value;
		to = document.getElementById(`${part}-destination-select-${id}`).value;
		date = document.getElementById(`${part}-picker-${id}`).value;
		const div = document.querySelector(`.oneway-departing-0`);
		if (div) {
			const labels = div.querySelectorAll('label');
			labels.forEach(label => label.remove());
		} else {
			console.log('Div not found');
		}
		let minDate = document.getElementById("min-date");
		if (minDate !== null && (minDate.value !== "" && minDate.value !== null)) {
			let date1 = parseDate(minDate.value);
			let date2 = parseDate(date);
			if (date1.getTime() < date2.getTime()) {
				document.getElementById("min-date").value = date;
				console.log("date : ", date)

			} else {
				console.log("minDate.value : ", minDate.value)
			}
		} else {
			document.getElementById("min-date").value = date;
		}
	} else {

		console.log(`id : ${id} part : ${part} isOneWay : ${isOneWay}`)
		form = document.getElementById(`${part}-origin-select-${id}`).value;
		to = document.getElementById(`${part}-destination-select-${id}`).value;
		date = document.getElementById(`${part}-picker-${id}`).value;
		let minDate = document.getElementById("min-date");
		if (minDate !== null && (minDate.value !== "" && minDate.value !== null)) {
			let date1 = parseDate(minDate.value);
			let date2 = parseDate(date);
			if (date1.getTime() < date2.getTime()) {
				document.getElementById("min-date").value = date;
				console.log("date : ", date)

			} else {
				console.log("minDate.value : ", minDate.value)
			}
		} else {
			document.getElementById("min-date").value = date;
		}
		if(part==="departing"){
			let minDate = document.getElementById("min-date");

			const oldInput = document.getElementById("returning-picker-0");

			const newInput = document.createElement("input");
			newInput.type = "text";
			newInput.className = "datepicker-flight-date";
			newInput.placeholder = "Select Date";
			newInput.id = "returning-picker-0";
			newInput.name = "returning-picker-0";
			newInput.required = true;
			newInput.setAttribute("onchange", `getFlightInfo('0','returning','${formAction}','false')`);

			// แทนที่ input เดิม
			oldInput.parentNode.replaceChild(newInput, oldInput);
			let maxDate = getDatePlus3Months()
			// ถ้ามีไลบรารีเช่น flatpickr ต้อง reinit ใหม่
			flatpickr("#returning-picker-0", {
			  enableTime: false,
			  dateFormat: "d/m/Y",
			  disableMobile: true,
			  minDate: minDate.value,
			  maxDate:maxDate
			});
		}
		if (form && to && date) {
			const obj = {
				from: form,
				to: to,
				date: date,
				id: id
			}

			if (part === "departing") {

				const isDuplicate = dep.find(item => item.from === obj.from && item.to === obj.to && item.id !== id);
				if (isDuplicate) {
					isDup = true;
					common_Noti("error", "Route is Duplicate");
				} else {

//					let maxDate = getDatePlus3Months()
//					endDate = flatpickr(".endDate", {
//						enableTime: false,
//						dateFormat: "d/m/Y",
//						minDate: minDate.value,
//						maxDate: maxDate
//					});
				}
			}

			if (part === 'returning') {
				const isDuplicate = dep.find(item => item.from === obj.from && item.to === obj.to && item.id !== id);
				if (isDuplicate) {
					isDup = true;
					common_Noti("error", "Route is Duplicate");
				} else {
					re.push(obj);
				}
			}
		}

	}


	console.log(`form : ${form} to : ${to} date : ${date}`)
	if (form && to && date && !isDup) {
		let loadingContainer = document.getElementById("loading-container");

		// HTML ของ Loading Modal
		let loadingModalHTML = `
		    <div id="loadingModal">
		        <div class="loading-content">
		            <div class="spinner"></div>
		            <p>Loading...</p>
		            <br />
		        </div>
		    </div>
		`;

		// เพิ่ม HTML ลงไปใน #loading-container
		loadingContainer.innerHTML = loadingModalHTML;
		clearFlightInfo(part, id)
		console.log("formAction : ",formAction)
		$.ajax({
			url: formAction,
			type: 'POST',
			data: { form: form, to: to, date: date, action: 'GET_FLIGHT_INFO' },
			success: function(response) {
				console.log('response55', response)
				if(response.length < 1){
					common_Noti("error", "Flight does not operate on this date");
				}
				let modal = document.getElementById("loadingModal");
							modal.style.display = "none";
				response.forEach(function(obj) {
					let modal = document.getElementById("loadingModal");
								modal.style.display = "none";
					const flightNumber = obj.marketingCompany + obj.flightIdentification
					const departure = obj.departureLocation + " " + formatToHHMM(obj.departureDate + "T" + obj.departureTime)
					const arrival = obj.arrivalLocation + " " + formatToHHMM(obj.arrivalDate + "T" + obj.arrivalTime)
					const hr = obj?.flightDetails?.legDuration.substring(0, 2)
					const min = obj?.flightDetails?.legDuration.substring(2, 4)
					const typeOfAircraft = obj?.flightDetails?.typeOfAircraft

					let productClasses =formatSeatList(obj.productClassDetail) 
					console.log(`departure : ${departure} arrival : ${arrival}`)
					addFlightInfo(isOneWay, id, part, flightNumber, departure, arrival, hr, min, typeOfAircraft, productClasses)
				})

			},
			error: function(xhr, status, error) {
				console.error("Error: " + error);
				let modal = document.getElementById("loadingModal");
							modal.style.display = "none";
			}
		});
	}

}

function clearFlightInfo(part, id) {
	const div = document.querySelector(`.return-${part}-${id}`);
	if (div) {
		const labels = div.querySelectorAll('label');
		labels.forEach(label => label.remove());
	} else {
		console.log('Div not found');
	}
}
function clearSelect(type) {
	const selects = document.querySelectorAll(
		`select[id^="departing-origin-select-"], select[id^="departing-destination-select-"], 
		select[id^="returning-origin-select-"], 
		select[id^="returning-destination-select-"],
		select[id^="oneway-departing-origin-select-"], select[id^="oneway-departing-destination-select-"]
		`
	);

	selects.forEach(function(select) {
		select.value = "";
		select.dispatchEvent(new Event('change', { bubbles: true, cancelable: true }));
	});

	const selectDate = document.querySelectorAll('select[id^="departing-picker-"], select[id^="returning-picker-"], select[id^="oneway-departing-picker-"]')
	selectDate.forEach(function(select) {
		select.value = "";
	});
	const allSelects = document.querySelectorAll(`.clearDataSelect-departing, .clearDataSelect-returning, .clearDataSelect-oneway-departing`);
	allSelects.forEach(select => {
		select.remove();
	})
	const selectLabel = document.querySelectorAll(
		'div[id^="return-departing-"], div[id^="return-returning-"], div[id^="oneway-departing-"]'
	);
	console.log('selectLabel', selectLabel)
	// Check if there are any selected elements
	if (selectLabel.length > 0) {
		selectLabel.forEach(div => {
			const labels = div.querySelectorAll('label'); // Get labels within the current div
			labels.forEach(label => label.remove()); // Remove each label
		});
	} else {
		console.log('Div not found');
	}

	document.getElementById("type").value = type;
	dcount = 1
	departingIdTemp.length = 0;
	departingIdTemp.push(0)
	rcount = 1
	returningIdTemp.length = 0;
	returningIdTemp.push(0)
	onewayIdTemp.length = 0;
	onewayIdTemp.push(0)


	if (departingIdTemp.length < 3) {
		const addSegmentButton = document.getElementById('addNewRowD');
		addSegmentButton.disabled = false;
		addSegmentButton.classList.remove('disabled');
	}
	if (returningIdTemp.length < 3) {
		const addSegmentButton = document.getElementById('addNewRowR');
		addSegmentButton.disabled = false;
		addSegmentButton.classList.remove('disabled');
	}
	if (onewayIdTemp.length < 3) {
		const addSegmentButton = document.getElementById('addNewRowOneWay');
		addSegmentButton.disabled = false;
		addSegmentButton.classList.remove('disabled');
	}
}
function handleFindClass(flightClass) {
	document.getElementById("check-class").value = flightClass;
}
function addFlightInfo(isOneWay, id, part, flightNumber, departure, arrival, hr, min, typeOfAircraft, productClasses) {
	console.log('productClasses', productClasses)
	const flightInfoHTML = `
    <label>
        <input type="radio" name="${part}-flight-${id}" hidden value="${flightNumber}" onchange="handleFindClass('${productClasses}')"/>
		<input type="hidden" name="${part}-dep-time-${id}" id="${part}-dep-time-${id}" value="${departure}"/>
		<input type="hidden" name="${part}-arr-time-${id}" id="${part}-arr-time-${id}" value="${arrival}"/>
		<input type="hidden" name="${part}-aircraft-${id}" id="${part}-aircraft-${id}" value="${typeOfAircraft}"/>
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
												<strong>Class</strong>
											</p>
											<p>Business = C, D, J, I (Staff = R)</p>
											<p>Premium Economy = U (Staff = E)</p>
											<p>Economy = Y, B, M, H, Q, T, K, S, X, V, W, L (Staff = N)</p>
										</li>
										<li>
											<p>
												<strong>Number of seat available</strong>
											</p>
											<p>9 = 9 or more than 9 seats available</p>
											<p>RL, EL, NL = waitlisted for bookable ticket</p>
										</li>
										<li>
											<p>
												<strong>Please note that number of seat shown is a
													rough information.</strong>
											</p>
										</li>
									</ul>
		</div>

        </div>
    </label>
    `;

	if (isOneWay === 'true') {
		const div = document.querySelector(`.oneway-departing-0`);
		if (div) {
			div.insertAdjacentHTML('beforeend', flightInfoHTML);
			div.id = `oneway-departing-0`;
		} else {
			console.log('Div not found');
		}
	} else {
		const div = document.querySelector(`.return-${part}-` + id);
		if (div) {
			div.insertAdjacentHTML('beforeend', flightInfoHTML);
			div.id = `return-${part}-` + id;
		} else {
			console.log('Div not found');
		}
	}

}
function countElementsWithIdPrefix(prefix) {
	const allElements = document.querySelectorAll('[id]');
	const filteredElements = Array.from(allElements).filter(element => element.id.startsWith(prefix));
	return filteredElements.length;
}

function handleSubmit(id) {
	let departingElements = document.querySelectorAll('.input-group-dynamic-row-container[data-in="departing"]');
	console.log("departingElements: ", departingElements);
	for (let i = 0; i < departingElements.length; i++) {
		departingIdTemp.push(i); // เพิ่มค่าลงใน array
	}

	let returningElements = document.querySelectorAll('.input-group-dynamic-row-container[data-in="returning"]');
	console.log("returningElements: ", returningElements);
	for (let i = 0; i < returningElements.length; i++) {
		returningIdTemp.push(i); // เพิ่มค่าลงใน array
	}

	console.log("departingIdTemp: ", departingIdTemp.join(","));
	console.log("returningIdTemp: ", returningIdTemp.join(","));
	document.getElementById('departing-id').value = departingIdTemp.join(",");
	document.getElementById('returning-id').value = returningIdTemp.join(",");
	document.getElementById('oneway-id').value = onewayIdTemp.join(",");
	validate_form(id)
}

function validate_form(id) {

	var isReadySubmit = true;

	console.log("validateDataOnSubmit")
	const selectTicketType = document.getElementById("ticket_type").value;
	console.log('selectTicketType : ', selectTicketType)
	if (selectTicketType === null || selectTicketType === "" || selectTicketType === "null" || selectTicketType === "Select") {
		isReadySubmit = false;
		common_Noti("error", "Please enter Ticket Type");
	}


	const passengers = $('.passenger-checkbox:checked').length
	const passengerArray = $('.passenger-checkbox:checked')
	console.log('passengers : ', passengers)
	console.log('passengerArray : ', passengerArray)
	if (passengers === 0) {
		isReadySubmit = false;
		common_Noti("error", "Please enter Passengers");
	}
	console.log("childList : ", childList)
	if (childList.length > 0) {
		if (childList.filter((i) => i.familyCode === "C" || i.familyCode === "CD").length > 0) {
			if (childList.filter((i) => i.familyCode === "EMP" || i.familyCode === "SPOUSE").length > 0) {
				isReadySubmit = true;
			} else {
				isReadySubmit = false;
				common_Noti("error", "Please select infant’s parent.");
			}
		}
	}
	const routeDeparting = document.getElementById("part_zone").value;
	console.log('routeDeparting : ', routeDeparting)
	if (routeDeparting === null || routeDeparting === "" || routeDeparting === "null" || routeDeparting === "Please Select") {
		isReadySubmit = false;
		common_Noti("error", "Please enter Entitled Of Ticket");
	}
	

	const flightType = document.querySelector('input[name="trip-type"]:checked').value;
	console.log('flightType: ', flightType);
	
	console.log("flightType[",flightType,"]")
	console.log("Ticket Type[",selectTicketType,"]")
	if(selectTicketType==="R2100"){

		if(flightType && flightType !=="one-way"){
			const useRightDeparting = document.getElementById("departing-entitled-route").value;
			console.log(`useRightDeparting[${useRightDeparting}]`)
			if(!useRightDeparting || useRightDeparting ==="Please Select"){
				isReadySubmit = false;
				common_Noti("error", "Please enter Entitled Ticket of Departing");	
			}
			
			
			const useRightReturning = document.getElementById("returning-entitled-route").value;
			console.log(`useRightReturning[${useRightReturning}]`)
			if(!useRightReturning || useRightReturning ==="Please Select"){
				isReadySubmit = false;
				common_Noti("error", "Please enter Entitled Ticket of Returning");	
			}

		}else{
			const useRightOnewayDeparting = document.getElementById("oneway-entitled-route").value;
			console.log(`useRightOnewayDeparting[${useRightOnewayDeparting}]`)
			if(!useRightOnewayDeparting || useRightOnewayDeparting ==="Please Select"){
				isReadySubmit = false;
				common_Noti("error", "Please enter Entitled Ticket of Departing");	
			}
			
		}
	}
	//	document.querySelectorAll('input[name="entitledClass"]').forEach((radio) => {
	//	  radio.addEventListener('change', (event) => {
	//		console.log("event : ",event)
	//	    const selectedValue = event.target.value;
	//	    console.log("Selected Value Class:", selectedValue);
	//	  });
	//	});
	
	const selectedRadio = document.querySelector('input[name="entitledClass"]:checked');

	if (selectedRadio) {
	    console.log('Selected Radio Value:', selectedRadio.value);
	} else {

	    const ticketType = document.getElementById("ticket_type").value;

	    if (ticketType.startsWith("Z")) {
	        console.log('No radio button is selected');
	        isReadySubmit = false;
	        common_Noti("error", "Please Select class");
	    }

	}


	//	const flightClassSelect = document.getElementById("check-class");
	//	if (flightClassSelect) {
	//		flightClass = flightClassSelect.value;
	//		console.log('flightClass : ', flightClass)
	//		const flightClassArray = flightClass.split(",");
	//		console.log('flightClassArray : ', flightClassArray)
	//		if (selectedRadio.value === "R") {
	//			if (flightClassArray.filter(item => item.startsWith("R")).length > 0) {
	//				isReadySubmit = true;
	//			} else {
	//				isReadySubmit = false;
	//				common_Noti("error", "Flight is not Support Travel Class");
	//			}
	//		}
	//	}


	if (flightType === "one-way") {



		const routeYear = document.getElementById("oneway-entitled-ticket-year")?.value;
		console.log('routeYear : ', routeYear)
		if (routeYear === null || routeYear === "" || routeYear === "null" || routeYear === "Please Select") {
			isReadySubmit = false;
			common_Noti("error", "Please enter Entitled Ticket Year");
		}

		const selectedFlight = document.querySelector(`input[name="oneway-departing-flight-0"]:checked`);
		console.log("selectedFlight : ", selectedFlight)


		if (!selectedFlight) {
			isReadySubmit = false;
			common_Noti("error", "Please enter Flight one way");
		}
	} else {
		let isDeparting = false;
		let isReturning = false;





		for (let i = 0; i < departingIdTemp.length; i++) {
			let rowIndex = departingIdTemp[i];
			const departingOrigin = document.querySelector(`#departing-origin-select-${rowIndex}`).value;
			const departingDestination = document.querySelector(`#departing-destination-select-${rowIndex}`).value;
			const departingPicker = document.querySelector(`#departing-picker-${rowIndex}`).value;

			if (departingOrigin && departingDestination && departingPicker) {
				isDeparting = true;
				//						const departingEntitledRoute = document.getElementById("departing-entitled-route").value;
				//						if (departingEntitledRoute === null || departingEntitledRoute === "" || departingEntitledRoute === "null" || departingEntitledRoute === "Please Select") {
				//							isDeparting = false;
				//							common_Noti("error", "Please enter Entitled Of Ticket");
				//						}

				//				const departingEntitledTicketYear = document.getElementById("departing-entitled-ticket-year").value;
				//				if (departingEntitledTicketYear === null || departingEntitledTicketYear === "" || departingEntitledTicketYear === "null" || departingEntitledTicketYear === "Please Select") {
				//					isReadySubmit = false;
				//					common_Noti("error", "Please enter Entitled Ticket Year");
				//				}
				const selectedFlight = document.querySelector(`input[name="departing-flight-${rowIndex}"]:checked`);
				console.log("selectedFlight : ", selectedFlight)
				if (!selectedFlight) {
					isDeparting = false;
					common_Noti("error", "Please enter Flight");
				}
				break;
			}
		}





		for (let i = 0; i < returningIdTemp.length; i++) {
			let rowIndex = returningIdTemp[i];
			const returningOrigin = document.querySelector(`#returning-origin-select-${rowIndex}`).value;
			const returningDestination = document.querySelector(`#returning-destination-select-${rowIndex}`).value;
			const returningPicker = document.querySelector(`#returning-picker-${rowIndex}`).value;

			if (returningOrigin && returningDestination && returningPicker) {
				isReturning = true;
				//						const returningEntitledRoute = document.getElementById("returning-entitled-route").value;
				//						if (returningEntitledRoute === null || returningEntitledRoute === "" || returningEntitledRoute === "null" || returningEntitledRoute === "Please Select") {
				//							isReturning = false;
				//							common_Noti("error", "Please enter Entitled Of Ticket");
				//						}

				//				const returningEntitledTicketYear = document.getElementById("returning-entitled-ticket-year").value;
				//				if (returningEntitledTicketYear === null || returningEntitledTicketYear === "" || returningEntitledTicketYear === "null" || returningEntitledTicketYear === "Please Select") {
				//					isReadySubmit = false;
				//					common_Noti("error", "Please enter Entitled Ticket Year");
				//				}
				const selectedFlight = document.querySelector(`input[name="returning-flight-${rowIndex}"]:checked`);
				console.log("selectedFlight : ", selectedFlight)
				if (!selectedFlight) {
					isReturning = false;
					common_Noti("error", "Please enter Flight");
				}
				break;
			}
		}
		//		let isDeparting = false;
		//		let isReturning = false;
		//
		//		var departingIdTemp = document.querySelectorAll('.input-group-dynamic-row-container[data-in="departing"]');
		//
		//		console.log("departingIdTemp : ", departingIdTemp);
		//		console.log("departingIdTemp length : ", departingIdTemp.length);
		//
		//		for (let i = 0; i < departingIdTemp.length; i++) {
		//			let rowIndex = i;
		//			var element = document.querySelector(`input[name="flight-select-return-departing-${rowIndex}"]`);
		//			if (element) {
		//				const selectedFlight = document.querySelector(`input[name="flight-select-return-departing-${rowIndex}"]:checked`);
		//				console.log("selectedFlight : ", selectedFlight)
		//				if (!selectedFlight) {
		//					isDeparting = false;;
		//					common_Noti("error", "Please enter Flight");
		//				} else {
		//					isDeparting = true;
		//				}
		//			} else {
		//				isDeparting = false;
		//			}
		//
		//		}
		//
		//		var returningIdTemp = document.querySelectorAll('.input-group-dynamic-row-container[data-in="returning"]');
		//
		//		console.log("returningIdTemp : ", returningIdTemp);
		//		console.log("returningIdTemp length : ", returningIdTemp.length);
		//
		//		for (let i = 0; i < returningIdTemp.length; i++) {
		//			let rowIndex = i;
		//			var element = null;
		//			if (returningIdTemp.length === 1) {
		//				rowIndex = 1;
		//				element = document.querySelector(`input[name="flight-select-return-returning-${rowIndex}"]`);
		//				if (!element) {
		//					rowIndex = 0;
		//					element = document.querySelector(`input[name="flight-select-return-returning-${rowIndex}"]`);
		//				}
		//			} else {
		//				element = document.querySelector(`input[name="flight-select-return-returning-${rowIndex}"]`);
		//			}
		//
		//			if (element) {
		//				const selectedFlight = document.querySelector(`input[name="flight-select-return-returning-${rowIndex}"]:checked`);
		//				console.log('Returning selectedFlight : ', selectedFlight)
		//				console.log("selectedFlight : ", selectedFlight)
		//				if (!selectedFlight) {
		//					isReturning = false;
		//					common_Noti("error", "Please enter Flight");
		//				} else {
		//					isReturning = true;
		//				}
		//			} else {
		//				isReturning = false;
		//			}
		//
		//		}
		console.log('isDeparting : ', isDeparting, ' isReturning : ', isReturning);
		if (!isDeparting || !isReturning) {
			isReadySubmit = false;
			common_Noti("error", "Please enter Route in Returning");
		}
	}
	const paymentType = document.querySelector('input[name="payment_type"]:checked');
	console.log('paymentType : ', paymentType);

	if (paymentType) {
		if (!paymentType.value) {
			isReadySubmit = false;
			common_Noti("error", "Please enter Payment Type");
		}
	} else {
		isReadySubmit = false;
		common_Noti("error", "Please enter Payment Type");
	}


	const elementTravel = document.querySelector('input[name="passenger"]');
	if (elementTravel) {
		const travel = document.querySelector('input[name="passenger"]:checked');
		console.log('travel : ', travel);

		if (travel) {
			if (!travel.value) {
				isReadySubmit = false;
				common_Noti("error", "Please enter Travel Class");
			}
		} else {
			isReadySubmit = false;
			common_Noti("error", "Please enter Travel Class");
		}
	}


	const contactName = document.getElementById("contactName").value;
	if (contactName === null || contactName === "" || contactName === "null") {
		isReadySubmit = false;
		common_Noti("error", "Contact Name Not Found.");
	}
	const phone = document.getElementById("tel").value;
	if (phone === null || phone === "" || phone === "null") {
		isReadySubmit = false;
		common_Noti("error", "Phone Not Found.");
	}
	const email = document.getElementById("email").value;
	if (email === null || email === "" || email === "null") {
		isReadySubmit = false;
		common_Noti("error", "Email Not Found.");
	} else {
		if (!validateEmail(email)) {
			isReadySubmit = false;
			common_Noti("error", "The email format is incorrect.");
		}
	}

	
	
	
	if (isReadySubmit) {
		var form = $(`#${id}`);
		const button = document.getElementById("submit-btn");
		button.disabled = true;
		button.textContent = "Loading...";
		onLoading();
		//form.submit();
		const formData = form.serialize();
		$.ajax({
			url: form.attr('action'), // URL from the form's action attribute
			type: form.attr('method'), // HTTP method (GET or POST)
			data: formData, // Form data
			success: function(response) {
				
				console.log('response : ',response)
				if (response?.status === false) {
					console.log('Success:', response);
					common_Noti("error", response?.message);
					button.disabled = false;
					button.textContent = "Submit";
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
	}

}

function handleGetTicketNoDetail(baseUrl, ticketNo, perno) {
	console.log('baseUrl : ', baseUrl);
	console.log('ticketNo : ', ticketNo);
	console.log('perno : ', perno);
	if (baseUrl && ticketNo && perno) {
		const fullUrl = `${baseUrl}?service=ViewTicketDetail&ticket_no=${ticketNo}&perno=${perno}`;
		console.log('fullUrl : ', fullUrl)
		$.ajax({
			url: fullUrl,
			type: 'GET',
			success: function(response) {
				console.log('response ', response)
				$('#container-ticket-number-detail').html(response?.html);
				$('#ticket-number-detail').modal('show');
			},
			error: function(error) {
				console.error('Error:', error);
			}
		});
		//		const result = {
		//			"html": "<center>ELECTRONIC TICKET</br>PASSENGER ITINERARY RECEIPT</br></br></center>*BOOKING REFERENCE FOR KIOSK/INTERNET CHECK-IN :   6IEIZ4</br></br>THAI INT ID ETK        DATE: 26DEC24 </br>HEAD OFFICE BKK        NAME: MELON/APPLE TEST MRS</br>TH /SK</br>FQTV : TG PER34145</br>IATA : 35393610</br></br></br>ISSUING AIRLINE : THAI AIRWAYS INTL <br/>TICKET NUMBER : ETKT 2172341157135 <br/></br>..................................................................................</br>BOOKING REF :                                 AIRLINE : TG/6IEIZ4</br>..................................................................................</br><table><tr><td class='FixedWidth' align='center' style='padding-right: 5px;'>FROM / TO</td><td class='FixedWidth' align='center'  style='padding-right: 5px;'>FLIGHT</td><td class='FixedWidth' align='center'  style='padding-right: 5px;'>CL</td><td class='FixedWidth' align='center'  style='padding-right: 5px;'>DATE</td><td class='FixedWidth' align='center'  style='padding-right: 5px;'>DEP</td><td class='FixedWidth' align='center'  style='padding-right: 5px;'>FAREBASIS</td><td class='FixedWidth' align='center'  style='padding-right: 5px;'>S</td><td class='FixedWidth' align='center'  style='padding-right: 5px;'>NVB</td><td class='FixedWidth' align='center'  style='padding-right: 5px;'>NVA</td><td class='FixedWidth' align='center'  style='padding-right: 5px;'>BAG</td><td class='FixedWidth' align='right'  style='padding-right: 5px;'>ST</td></tr><tr><td class='FixedWidth' align='center'>BKKCNX</td><td class='FixedWidth' align='center'>102</td><td class='FixedWidth' align='center'>N</td><td class='FixedWidth' align='center'>27DEC</td><td class='FixedWidth' align='center'>0725</td><td class='FixedWidth' align='center'>YIDZL0R1/ZEA</td><td class='FixedWidth' align='center'>OPEN</td><td class='FixedWidth' align='center'> .. </td><td class='FixedWidth' align='center'>26MAR25</td><td class='FixedWidth' align='center'>30K</td><td class='FixedWidth' align='center'>OK</td></tr></table><br/>ENDORESTMENTS :DOE07082024 YOS000419/STR947223/ENTN/OP-06A/RP-46/RC-Y<br/>FARE CALCULATION  :BKK TG CNX32.00USD32.00END RATE USED 1USD/34.166THB<br/><br/>PAYMENT :M2/PER34145/STR947223<br/><br/>FARE F : USD 32.00<br/>EQUIV : THB 1095<br/>TOTALTAX :THB 130TS <br/>TOTAL : THB 1225<br/>"
		//		}
		//		$('#container-ticket-number-detail').html(result.html);
		//		$('#ticket-number-detail').modal('show');
	}

}
function handleSendEmail(baseUrl, ticketNo, perno,email,formAction) {
    console.log('baseUrl : ', baseUrl);
    console.log('ticketNo : ', ticketNo);
    console.log('perno : ', perno);

    const ticketList = ticketNo.split(",");
    console.log("ticketList : ", ticketList);

    let content = "";
    let ajaxCalls = []; // เก็บ AJAX requests ทั้งหมด

    for (let i = 0; i < ticketList.length; i++) {
        if (ticketList[i] !== '') {
            let tr = ticketList[i];
            const fullUrl = `${baseUrl}?service=ViewTicketDetail&ticket_no=${tr}&perno=${perno}`;
            console.log('fullUrl : ', fullUrl);

            // เก็บ Promise ของแต่ละ AJAX request
            let ajaxCall = $.ajax({
                url: fullUrl,
                type: 'GET'
            }).done(function(response) {
                console.log('response ', response);
                content += response?.html + "<br/>";
            }).fail(function(error) {
                console.error('Error:', error);
            });

            ajaxCalls.push(ajaxCall);
        }
    }

    // รอให้ทุก AJAX request ทำงานเสร็จก่อน แล้วค่อย console.log(content)
    $.when.apply($, ajaxCalls).done(function() {
        console.log('Final content : ', content);
		$.ajax({
		    url: formAction, // URL ของ Servlet ที่คุณต้องการส่งข้อมูลไป
		    type: 'POST', // ใช้ POST แทน GET
		    data: { 
		        action: "SEND_EMAIL",
		        email: email,
		        content: content
		    }, 
		    success: function(response) {
		        console.log('response ', response);
		    },
		    error: function(error) {
		        console.error('Error:', error);
		    }
		});

    });
}

function handleSelectYear(selectElement) {
	const year = selectElement.value;

	// ซ่อนทุก div ที่มี class 'summary-section'
	document.querySelectorAll('.summary-section').forEach(section => {
		section.style.display = 'none';
	});

	// แสดง div ที่ตรงกับปีที่เลือก
	const selectedSection = document.getElementById(`ticket-right-${year}`);
	if (selectedSection) {
		selectedSection.style.display = 'block';
	}

}

function handleRedirect(url){
	window.location.href=url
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

document.addEventListener("DOMContentLoaded", function () {
  const paymentRadios = document.querySelectorAll('input[name="payment_type"]');
  const creditCardMsg = document.querySelector('.credit-card-msg');

  function toggleCreditCardMsg() {
    const selected = document.querySelector('input[name="payment_type"]:checked');
    if (selected && selected.value === 'CC') {
      creditCardMsg.style.display = 'block';
    } else {
      creditCardMsg.style.display = 'none';
    }
  }

  // เรียกใช้เมื่อโหลดหน้า (กรณีมีค่าที่เลือกไว้แล้ว)
  toggleCreditCardMsg();

  // ผูก event ให้ทุก radio button
  paymentRadios.forEach(radio => {
    radio.addEventListener('change', toggleCreditCardMsg);
  });
});
document.addEventListener("DOMContentLoaded", function () {
  const creditCardRadio = document.querySelector('input[name="payment_type"][value="CC"]');
  const checkbox = document.querySelector('input[name="accept-credit-card"]');
  const submitBtn = document.getElementById("submit-btn");
  const allRadios = document.querySelectorAll('input[name="payment_type"]');

  function updateSubmitState() {
    if (creditCardRadio.checked) {
      submitBtn.disabled = !checkbox.checked;
    } else {
      submitBtn.disabled = false;
    }
  }

  // เมื่อเปลี่ยนการเลือกวิธีชำระเงิน
  allRadios.forEach(radio => {
    radio.addEventListener('change', () => {
      updateSubmitState();
    });
  });

  // เมื่อเปลี่ยนสถานะ checkbox
  checkbox.addEventListener('change', () => {
    updateSubmitState();
  });

  // เรียกหนึ่งครั้งเมื่อโหลดหน้า
  updateSubmitState();
});

document.addEventListener('click', function (e) {
  const trigger = e.target.closest('.seat-detail-modal');
  if (trigger) {
    e.preventDefault();

    // หา parent flight item (label) ที่กด
    const flightItem = trigger.closest('label');

    if (flightItem) {
      const seatDetail = flightItem.querySelector('.seat-detail');
      const modalBody = document.querySelector('#seatDetailModal .modal-body');

      if (seatDetail && modalBody) {
        modalBody.innerHTML = seatDetail.innerHTML;
      }

	  const modal = new bootstrap.Modal(document.getElementById('seatDetailModal'), {
	    backdrop: true,   // กด backdrop แล้วปิด
	    keyboard: true    // กด ESC แล้วปิด
	  });
      modal.show();
    }
  }
});
