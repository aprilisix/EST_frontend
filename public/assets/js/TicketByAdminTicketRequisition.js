var childList = [];
$(document).ready(function() {
	let element = document.getElementById("min-date");
	let minDate = formatDateToDMY(new Date())
	if (element !== null && (element.value !== "" && element.value !== null)) {
		minDate = element.value;
	}
	let maxDate = getDatePlus3Months()
	console.log('minDate : ', minDate)
	console.log('maxDate : ', maxDate)
	flatpickr(".endDate", {
		enableTime: false,
		dateFormat: "d/m/Y",
		minDate: minDate,
		maxDate: maxDate
	});
});
$(document).ready(function() {
	let maxDate = getDatePlus3Months()
	console.log('maxDate : ', maxDate)
	flatpickr(".datepicker", {
		enableTime: false,
		dateFormat: "d/m/Y",
		maxDate: maxDate
	});
});
function handleValidateTravelDate(part, dateElement) {
	console.log('part', part)
	if (part === "departing") {
		let element = document.getElementById("min-date");
		let minDate = formatDateToDMY(new Date())
		if (element !== null && (element.value !== "" && element.value !== null)) {
			minDate = element.value;
		}
		let maxDate = getDatePlus3Months()
		console.log('minDate : ', minDate)
		console.log('maxDate : ', maxDate)
		flatpickr(".endDate", {
			enableTime: false,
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
function formatDateToDMY(date) {
	const day = String(date.getDate()).padStart(2, "0"); // Get day and pad with leading zero
	const month = String(date.getMonth() + 1).padStart(2, "0"); // Get month (0-based) and pad
	const year = date.getFullYear(); // Get full year

	return `${day}/${month}/${year}`;
}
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

      const modal = new bootstrap.Modal(document.getElementById('seatDetailModal'));
      modal.show();
    }
  }
});
function handleSelectTicketType(selectElement, formAction, peno, system) {
	console.log("formAction : ", formAction);
	console.log("passengerList : ", passengerList);
	const selectedValue = selectElement.value;
	const entitledTicketYearDiv = document.querySelector('.input-group.entitled-ticket-year');
	const entitledTicketYearDivDeparting = document.querySelector('.input-group.entitled-ticket-year-return-departing');
	const entitledTicketYearDivReturn = document.querySelector('.input-group.entitled-ticket-year-return-returning');
	// Check if the value starts with 'Z' or is 'R2100' and hide the div if it matches
	if (selectedValue.startsWith("Z") || selectedValue === "R2100") {
		console.log("value starts with 'Z' or is 'R2100'")
		entitledTicketYearDiv.style.display = "grid"; // Show the div otherwise
		entitledTicketYearDivDeparting.style.display = "grid";
		entitledTicketYearDivReturn.style.display = "grid";
	} else {
		console.log("value Not starts with 'Z' or is 'R2100'")
		entitledTicketYearDiv.style.display = "none";
		entitledTicketYearDivDeparting.style.display = "none";
		entitledTicketYearDivReturn.style.display = "none";
		document.getElementById("oneway-entitled-ticket-year").value = null;
		document.getElementById("departing-entitled-ticket-year").value = null;
		document.getElementById("returning-entitled-ticket-year").value = null;
	}
	if (selectedValue === "R2100") {
		$.ajax({
		    url: formAction,
		    type: 'POST',
		    data: { action: 'GET_ENTITLETICKETYEAR' },
		    success: function(response) {
		        console.log('response rightsOfYear : ', response);
		        
		        // Parse JSON response (if it's a string)
		        const rightsOfYear = Array.isArray(response) ? response : JSON.parse(response);

		        // Get the select elements
		        const oneway = document.getElementById('oneway-entitled-ticket-year');
		        const departing = document.getElementById('departing-entitled-ticket-year');
		        const returning = document.getElementById('returning-entitled-ticket-year');
		        
		        // Clear existing options
		        oneway.innerHTML = "";
		        departing.innerHTML = "";
		        returning.innerHTML = "";

		        // Add a placeholder option
		        const placeholder = document.createElement('option');
		        oneway.add(placeholder);
		        departing.add(placeholder.cloneNode(true));
		        returning.add(placeholder.cloneNode(true));

		        // Add new options from rightsOfYear
		        rightsOfYear.forEach(year => {
		            const option = document.createElement('option');
		            option.text = year;
		            option.value = year;

		            oneway.add(option);
		            departing.add(option.cloneNode(true)); // Clone for other selects
		            returning.add(option.cloneNode(true));
		        });

		        // Set the last option as selected
		        if (rightsOfYear.length > 0) {
		            oneway.value = rightsOfYear[rightsOfYear.length - 1];
		            departing.value = rightsOfYear[rightsOfYear.length - 1];
		            returning.value = rightsOfYear[rightsOfYear.length - 1];
		        }
		    },
		    error: function(xhr, status, error) {
		        console.error("Error: " + error);
		    }
		});

	} else {
	    const oneway = document.getElementById('oneway-entitled-ticket-year');
	    const departing = document.getElementById('departing-entitled-ticket-year');
	    const returning = document.getElementById('returning-entitled-ticket-year');

	    // Clear existing options
	    oneway.innerHTML = "";
	    departing.innerHTML = "";
	    returning.innerHTML = "";

	    // Add current year as an option
	    const newOption = document.createElement('option');
	    newOption.text = new Date().getFullYear();
	    newOption.value = new Date().getFullYear();

	    oneway.add(newOption);
	    departing.add(newOption.cloneNode(true)); // Clone for other selects
	    returning.add(newOption.cloneNode(true));
	}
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
		data: { perno: peno, ticketTypeTemp: selectedValue, action: 'GET_PASSENGERS', system: system },
		success: function(response) {
			console.log('response', response)
			
			let modal = document.getElementById("loadingModal");
			modal.style.display = "none";
			let data = response.data;
			const emp = data.find((i)=> i.family_code=="EMP")
			if(emp){
				document.getElementById('worklocation').value=emp.work_location_code;
				document.getElementById('job-status-code').value=emp.job_status_code;
			}
			let familyCodeObj = $.parseJSON(familyCodeTemp);
			console.log("familyCodeObj", familyCodeObj);
			$("#passenger").empty();
			console.log("passenger : ",data)
			for (let i = 0; i <= data.length; i++) {
				if (!data[i]) continue;
				let title = data[i].salutation_desc_global ? data[i].salutation_desc_global : "";
				let fristName = data[i].first_name_global ? data[i].first_name_global : "";
				let lastName = data[i].last_name_global ? data[i].last_name_global : ""
				let middleName = data[i].middle_name_global ? data[i].middle_name_global : ""
				let age = data[i].birthdate ? calculateAge2Digit(data[i]?.birthdate,"d/m/yyyy") : "";
				let identification_number = data[i].identification_number
				let passenger = data[i].family_code
				let seq = data[i].family_sequence? data[i].family_sequence:"";
				let birthdate = data[i]?.birthdate ? data[i].birthdate : ""
				let familyDesc = familyCodeObj.find((i) => i.code.trim() === passenger.trim()) ? familyCodeObj.find((i) => i.code.trim() === passenger.trim())?.desc : "";
				let numage= age.split(".")[0];
				let newRow = `
				    <div class="row">
				        <div>
						<input type="checkbox" 
							class="passenger-checkbox" 
							id="passengers"  
							name="passengers" 
							value="${identification_number}" 
							data-age="${age}" 
							data-citizen="${identification_number}" 
							data-family-code="${passenger}" 
							onchange="handleCheckboxChange(this)"
							${age !== "" && age <= 2 ? "disabled" : ""} />	   
				        </div>
				        <div>${familyDesc}</div>
				        <div>${seq}</div>
				        <div>${title} ${fristName} ${middleName} ${lastName}</div>
				        <div>${birthdate && birthdate}</div>
				        <div>${age}</div>
				        <div></div>
				    </div>
				`;
				$("#passenger").append(newRow);

			}

		},
		error: function(xhr, status, error) {
			console.error("Error: " + error);
			let modal = document.getElementById("loadingModal");
			modal.style.display = "none";
		}
	});
}
function handleCheckboxChange(checkbox) {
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
function form_validate() {
	//console.log("departingCount",countElementsWithIdPrefix("departing-origin"));   	
	//console.log("returningCount",countElementsWithIdPrefix("returning-origin"));  
	//console.log("departingIdTemp",departingIdTemp)
	//console.log(" save TICKET_REQUISITION_PAGE ");   	
	document.getElementById('count-departing').value = countElementsWithIdPrefix("departing-origin");
	document.getElementById('count-returning').value = countElementsWithIdPrefix("returning-origin");
	document.getElementById('departing-id').value = departingIdTemp.join(",");
	document.getElementById('returning-id').value = returningIdTemp.join(",");
	document.getElementById('oneway-id').value = onewayIdTemp.join(",");
	
	const worklocation = document.getElementById('worklocation').value;
	const jobStatusCode= document.getElementById('job-status-code').value;
	//console.log(" save TICKET_REQUISITION_PAGE ");

	validateDataOnSubmit(worklocation,jobStatusCode)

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
var departingIdTemp = [0]
var returningIdTemp = [0]
var onewayIdTemp = [0]
document.getElementById('addNewRowOneWay').addEventListener('click', async function() {
	const addSegmentButton = document.getElementById('addNewRowOneWay');
	if (onewayIdTemp.length < 3) {
		const id = onewayId();
		onewayIdTemp.push(id)
		if (onewayIdTemp.length === 3) {
			addSegmentButton.disabled = true;
			addSegmentButton.classList.add('disabled');
		}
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

function countElementsWithIdPrefix(prefix) {
	const allElements = document.querySelectorAll('[id]');
	const filteredElements = Array.from(allElements).filter(element => element.id.startsWith(prefix));
	return filteredElements.length;
}
function removeRow(button, part, id) {
	const row = button.closest(`.return-${part}-dynamic`);
	row.remove();
	console.log('id ', id);

	if (part !== null && part !== "") {
		if (part === "departing") {
			departingIdTemp = departingIdTemp.filter((i) => i !== parseInt(id));
			if (departingIdTemp.length < 3) {
				const addSegmentButton = document.getElementById('addNewRowD');
				addSegmentButton.disabled = false;
				addSegmentButton.classList.remove('disabled');
			}
			console.log('departingId : ', departingIdTemp);
		} else if (part === "returning") {
			returningIdTemp = returningIdTemp.filter((i) => i !== parseInt(id));
			if (returningIdTemp.length < 3) {
				const addSegmentButton = document.getElementById('addNewRowR');
				addSegmentButton.disabled = false;
				addSegmentButton.classList.remove('disabled');
			}
			console.log('returningId : ', returningIdTemp);
		} else if (part === "oneway-departing") {
			onewayIdTemp = onewayIdTemp.filter((i) => i !== parseInt(id));
			if (onewayIdTemp.length < 3) {
				const addSegmentButton = document.getElementById('addNewRowOneWay');
				addSegmentButton.disabled = false;
				addSegmentButton.classList.remove('disabled');
			}
			console.log('onewayIdTemp : ', onewayIdTemp);
		}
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
					dateFormat: "d/m/Y",
					minDate: minDate,
					maxDate: maxDate
			});			
}

function getCityAirPort(id, formAction, part, isOneWay) {
	const selectElement = document.getElementById("select-tickettype");
	const selectedValue = selectElement.value;
	console.log('ticketValue : ', selectedValue)
	onLoading();
	$.ajax({
		url: formAction,
		type: 'POST',
		data: { entitledTicket: id, action: 'GET_CITY_AIRPORT', ticketType: selectedValue },
		success: function(response) {
			onCloseLoading();
			console.log('response', response)

			airportList = []

			response.forEach(function(item) {
				airportList.push({
					airPortCode: item.airPortCode,
					cityName: item.airPortCode + ' : ' + item.cityName
				});
			})

			deleteSelectsWithIdPrefix(part, isOneWay)
		},
		error: function(xhr, status, error) {
			onCloseLoading();
			console.error("Error: " + error);
		}
	});
}

function getCityAirPortReturning(id, formAction, part) {
	const selectElement = document.getElementById("select-tickettype");
	const selectedValue = selectElement.value;
	console.log('ticketValue : ', selectedValue)
	onLoading();
	$.ajax({
		url: formAction,
		type: 'POST',
		data: { entitledTicket: id, action: 'GET_CITY_AIRPORT', ticketType: selectedValue },
		success: function(response) {
			console.log('response', response)
			onCloseLoading();
			airportListReturning = []

			response.forEach(function(item) {
				airportListReturning.push({
					airPortCode: item.airPortCode,
					cityName: item.airPortCode + ' : ' + item.cityName
				});
			})

			deleteSelectsWithIdPrefix(part, 'false')
		},
		error: function(xhr, status, error) {
			onCloseLoading();
			console.error("Error: " + error);
		}
	});
}
function addOptionsToSelect(selectElement, airportList) {
	selectElement.innerHTML = '';
	const defaultOption = document.createElement('option');
	defaultOption.value = '';
	defaultOption.textContent = 'Select';
	defaultOption.disabled = true;
	defaultOption.selected = true;
	selectElement.appendChild(defaultOption);
	airportList.forEach(airport => {
		const option = document.createElement('option');
		option.value = airport.airPortCode;
		option.textContent = airport.cityName;
		selectElement.appendChild(option);
	});
}
function deleteSelectsWithIdPrefix(part, isOneWay) {
	let origin, destination;

	if (part === "departing") {
		if (isOneWay == 'true') {
			origin = document.getElementById("oneway-departing-origin-select-0");
			destination = document.getElementById("oneway-departing-destination-select-0");
		} else {
			origin = document.getElementById("departing-origin-select-0");
			destination = document.getElementById("departing-destination-select-0");
		}

		if (origin) {
			origin.value = "";
			while (origin.options.length > 0) {
				origin.remove(0);
			}
		}

		if (destination) {
			destination.value = "";
			while (destination.options.length > 0) {
				destination.remove(0);
			}
		}
		addOptionsToSelect(origin, airportList);
		addOptionsToSelect(destination, airportList);
		const allSelects = document.querySelectorAll(`.clearDataSelect-${part}`);
		allSelects.forEach(select => {
			select.remove();
		});
		dcount = 1
		departingIdTemp = [0]
	} else if (part === "returning") {
		origin = document.getElementById("returning-origin-select-0");
		destination = document.getElementById("returning-destination-select-0");
		if (origin) {
			origin.value = "";
			while (origin.options.length > 0) {
				origin.remove(0);
			}
		}

		if (destination) {
			destination.value = "";
			while (destination.options.length > 0) {
				destination.remove(0);
			}
		}
		addOptionsToSelect(origin, airportListReturning);
		addOptionsToSelect(destination, airportListReturning);
		const allSelects = document.querySelectorAll(`.clearDataSelect-${part}`);
		allSelects.forEach(select => {
			select.remove();
		});
		rcount = 1
		returningIdTemp = [0]
	}
}
let dep = []
let re = []
let startDate = "";
var endDate = null;

function generateSelectFromToReturn(id, part, airPort) {
	console.log('departingId : ', departingIdTemp)
	console.log('returningId : ', returningIdTemp)
	const newRow = document.createElement('div');
	newRow.className = `return-${part}-dynamic clearDataSelect-${part}`;
	newRow.innerHTML = `
		    <div class="input-group-row">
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
		                <select class="select-2 orign" name="${part}-origin-select-${id}" id="${part}-origin-select-${id}">
		                    <option disabled selected value="">Select</option>
							${airPort.map(i => `<option value="${i.airPortCode}">${i.cityName}</option>`).join('')}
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
		                <select class="select-2 destination" name="${part}-destination-select-${id}" id="${part}-destination-select-${id}">
		                   	<option disabled selected value="">Select</option>
							${airPort.map(i => `<option value="${i.airPortCode}">${i.cityName}</option>`).join('')}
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
						<input type="text" class="datepicker-flight-date ${part === "returning" ? 'endDate' : ''}" placeholder="Select Date" id="${part}-picker-${id}" name="${part}-picker-${id}" required="required" />
		            </div>
					<div class="input-group">
						<div class="action">
					    <button class="link" type="button" onclick="getFlightInfo(${id},'${part}','${formActiom}','false')">
					        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
					            <rect width="24" height="24" rx="4" fill="#F7D002" />
					            <g clip-path="url(#clip0_2285_81565)">
					                <path
					                    d="M15.7429 14.3441C16.7112 13.0228 17.1449 11.3846 16.9572 9.75725C16.7695 8.12991 15.9743 6.63344 14.7307 5.56723C13.487 4.50102 11.8866 3.9437 10.2497 4.00678C8.61282 4.06985 7.06008 4.74866 5.90217 5.90741C4.74425 7.06615 4.06655 8.61938 4.00465 10.2563C3.94274 11.8933 4.50121 13.4933 5.56831 14.7361C6.6354 15.979 8.13244 16.7732 9.75992 16.9597C11.3874 17.1462 13.0253 16.7113 14.3459 15.7421H14.3449C14.3749 15.7821 14.4069 15.8201 14.4429 15.8571L18.2929 19.7071C18.4804 19.8947 18.7348 20.0002 19 20.0003C19.2653 20.0004 19.5198 19.8951 19.7074 19.7076C19.895 19.5201 20.0005 19.2657 20.0006 19.0005C20.0007 18.7352 19.8954 18.4807 19.7079 18.2931L15.8579 14.4431C15.8221 14.4069 15.7837 14.3735 15.7429 14.3431V14.3441ZM16.0009 10.5001C16.0009 11.2224 15.8586 11.9376 15.5822 12.6049C15.3058 13.2722 14.9007 13.8785 14.39 14.3892C13.8793 14.8999 13.2729 15.305 12.6057 15.5814C11.9384 15.8578 11.2232 16.0001 10.5009 16.0001C9.77863 16.0001 9.06343 15.8578 8.39614 15.5814C7.72885 15.305 7.12253 14.8999 6.61181 14.3892C6.10109 13.8785 5.69596 13.2722 5.41956 12.6049C5.14316 11.9376 5.0009 11.2224 5.0009 10.5001C5.0009 9.04141 5.58036 7.64246 6.61181 6.61101C7.64326 5.57956 9.04221 5.0001 10.5009 5.0001C11.9596 5.0001 13.3585 5.57956 14.39 6.61101C15.4214 7.64246 16.0009 9.04141 16.0009 10.5001Z"
					                    fill="#545454"
					                />
					            </g>
					            <defs>
					                <clipPath id="clip0_2285_81565">
					                    <rect width="16" height="16" fill="white" transform="translate(4 4)" />
					                </clipPath>
					            </defs>
					        </svg>
					    </button>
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
						dateFormat: "d/m/Y",
						minDate: minDate,
						maxDate: maxDate
					});
//		$(".datepicker").flatpickr({
//			dateFormat: "d/m/Y",
//
//		});
//		if (part === "returning") {
//			if (part === "returning") {
//				let element = document.getElementById("min-date");
//				let minDate = formatDateToDMY(new Date())
//				if (element !== null && (element.value !== "" && element.value !== null)) {
//					minDate = element.value;
//				}
//				let maxDate = getDatePlus3Months()
//				console.log('minDate : ', minDate)
//				console.log('maxDate : ', maxDate)
//				flatpickr(".endDate", {
//					enableTime: false,
//					dateFormat: "d/m/Y",
//					minDate: minDate,
//					maxDate: maxDate
//				});
//			}
//		}
	} else {
		console.error('Container not found');
	}

}
function handleFindClass(flightClass) {
	document.getElementById("check-class").value = flightClass;
}
function addFlightInfo(isOneWay, id, part, flightNumber, departure, arrival, hr, min, typeOfAircraft, productClasses) {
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
			div.id = `oneway-departing-${id}`;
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
function formatToHHMM(dateTimeString) {
	const date = new Date(dateTimeString);
	return date.toLocaleTimeString('en-US', {
		hour: '2-digit',
		minute: '2-digit',
		hour12: false // Use 24-hour format
	});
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
		'div[id^="return-departing-"], div[id^="return-returning-"], div[id^="return-oneway-departing-"]'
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
	departingIdTemp = [0]
	rcount = 1
	returningIdTemp = [0]

	onewayIdTemp = [0]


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
//		form = document.getElementById(`${part}-origin-select-${id}`).value;
//		to = document.getElementById(`${part}-destination-select-${id}`).value;
//		date = document.getElementById(`${part}-picker-${id}`).value;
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
			newInput.setAttribute("onchange", "getFlightInfo('0','returning','<%=formAction%>','false')");

			// แทนที่ input เดิม
			oldInput.parentNode.replaceChild(newInput, oldInput);
			let maxDate = getDatePlus3Months()
			// ถ้ามีไลบรารีเช่น flatpickr ต้อง reinit ใหม่
			flatpickr("#returning-picker-0", {
			  enableTime: false,
			  dateFormat: "d/m/Y",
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
					let maxDate = getDatePlus3Months()
					endDate = flatpickr(".endDate", {
						enableTime: false,
						dateFormat: "d/m/Y",
						minDate: minDate.value,
						maxDate: maxDate
					});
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
		clearFlightInfo(part, id)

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
			data: { form: form, to: to, date: date, action: 'GET_FLIGHT_INFO' },
			success: function(response) {
				console.log('response', response)
				let modal = document.getElementById("loadingModal");
				modal.style.display = "none";
				if(response.length < 1){
					common_Noti("error", "Flight does not operate on this date");
				}
				response.forEach(function(obj) {
					const flightNumber = obj.marketingCompany + obj.flightIdentification
					const departure = obj.departureLocation + " " + formatToHHMM(obj.departureDate + "T" + obj.departureTime)
					const arrival = obj.arrivalLocation + " " + formatToHHMM(obj.arrivalDate + "T" + obj.arrivalTime)
					const hr = obj?.flightDetails?.legDuration.substring(0, 2)
					const min = obj?.flightDetails?.legDuration.substring(2, 4)
					const typeOfAircraft = obj?.flightDetails?.typeOfAircraft
					//let productClasses = ""
//					obj.productClassDetail.forEach(function(i) {
//						productClasses = productClasses + i.serviceClass + i.availabilityStatus + ","
//					})
					let productClasses = formatSeatList(obj.productClassDetail);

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
function formatSeatList(productClassDetail) {
  return productClassDetail
    .filter(item => !['O', 'I', 'G', 'X', 'F','A','P'].includes(item.serviceClass.charAt(0))) // ตัดตัวที่ไม่ต้องการ
    .map(item => `${item.serviceClass}${item.availabilityStatus}`)
    .join(', ');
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
window.addEventListener('load', function() {
	document.getElementById("type").value = "oneway";
});



$('#phoneNo').bind('keypress', function(e) {
	return common_Validate(e, 'NUMBER_ONLY');
});
$('#contactPerson').bind('keypress', function(e) {
	return common_Validate(e, 'STRING_AND_SPACE');
});
async function validateDataOnSubmit(worklocation,jobStatusCode) {
	var isReadySubmit = true;
	onLoading()
	console.log('worklocation',worklocation)
	console.log('jobStatusCode',jobStatusCode)
	console.log("validateDataOnSubmit")
	const selectTicketType = document.getElementById("select-tickettype").value;
	console.log('selectTicketType : ', selectTicketType)
	if (selectTicketType === null || selectTicketType === "" || selectTicketType === "null" || selectTicketType === "Select") {
		isReadySubmit = false;
		onCloseLoading()
		common_Noti("error", "Please enter Ticket Type");
	}


	const passengers = $('.passenger-checkbox:checked').length
	console.log('passengers : ', passengers)
	if (passengers === 0) {
		isReadySubmit = false;
		onCloseLoading()
		common_Noti("error", "Please enter Passengers");
	}
	console.log("childList : ", childList)
//	if (childList.length > 0) {
//		if (childList.filter((i) => i.familyCode === "C" || i.familyCode === "CD").length > 0) {
//			if (childList.filter((i) => i.familyCode === "EMP" || i.familyCode === "SPOUSE").length > 0) {
//				isReadySubmit = true;
//			} else {
//				isReadySubmit = false;
//				common_Noti("error", "Please select infant’s parent.");
//			}
//		}
//	}

	const flightType = document.querySelector('input[name="trip-type"]:checked').value;
	console.log('flightType: ', flightType);

	const flightClassSelect = document.getElementById("check-class");
	//	if (flightClassSelect) {
	//		flightClass = flightClassSelect.value;
	//		console.log('flightClass : ', flightClass)
	//		const flightClassArray = flightClass.split(",");
	//		console.log('flightClassArray : ', flightClassArray)
	//
	//		if (selectTicketType === "ZLR1C" || selectTicketType === "ZLR2C" || selectTicketType === "ZHR2C") {
	//			if (flightClassArray.filter(item => item.startsWith("R")).length > 0) {
	//				isReadySubmit = true;
	//			} else {
	//				isReadySubmit = false;
	//				common_Noti("error", "Flight is not Support Travel Class");
	//			}
	//		}
	//
	//	}
	if (flightType === "one-way") {

		const routeDeparting = document.getElementById("oneway-entitled-route").value;
		console.log('routeDeparting : ', routeDeparting)
		if (routeDeparting === null || routeDeparting === "" || routeDeparting === "null" || routeDeparting === "Please Select") {
			isReadySubmit = false;
			onCloseLoading()
			common_Noti("error", "Please enter Entitled Of Ticket");
		}

		//		const routeYear = document.getElementById("oneway-entitled-ticket-year").value;
		//		console.log('routeYear : ', routeYear)
		//		if (routeYear === null || routeYear === "" || routeYear === "null" || routeYear === "Please Select") {
		//			isReadySubmit = false;
		//			common_Noti("error", "Please enter Entitled Ticket Year");
		//		}

		const origin = document.getElementById("oneway-departing-origin-select-0").value;
		console.log("origin : ", origin)
		if (origin === null || origin === "" || origin === "null") {
			isReadySubmit = false;
			onCloseLoading()
			common_Noti("error", "Please enter Route From");
		}
		if((selectTicketType==="S1100" || selectTicketType==="S2100")&&(jobStatusCode==="ExpatAbroad" || jobStatusCode==="ExpatThailand") ){
			console.log('formActiom : ',formActiom)
			const origin = document.getElementById("oneway-departing-origin-select-0").value;
			console.log("origin2222 ",origin)
			let isPass =await handleCheckExpat(formActiom, worklocation,jobStatusCode, origin)
			console.log("isPass : ",isPass )
			if(!isPass){
				isReadySubmit = false;
				onCloseLoading()
				common_Noti("error", "You are not authorized to issue a ticket");
			}
		}
		
		const destination = document.getElementById("oneway-departing-destination-select-0").value;
		console.log("destination : ", destination)
		if (destination === null || destination === "" || destination === "null") {
			isReadySubmit = false;
			onCloseLoading()
			common_Noti("error", "Please enter Route To");
		}

		const picker = document.getElementById("oneway-departing-picker-0").value;
		console.log("picker : ", picker)
		if (picker === null || picker === "" || picker === "null") {
			isReadySubmit = false;
			onCloseLoading()
			common_Noti("error", "Please enter Route Date");
		}
		const selectedFlight = document.querySelector(`input[name="oneway-departing-flight-0"]:checked`);
		console.log("selectedFlight : ", selectedFlight)
		if (!selectedFlight) {
			isReadySubmit = false;
			onCloseLoading()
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
				const departingEntitledRoute = document.getElementById("departing-entitled-route").value;
				if (departingEntitledRoute === null || departingEntitledRoute === "" || departingEntitledRoute === "null" || departingEntitledRoute === "Please Select") {
					isDeparting = false;
					onCloseLoading()
					common_Noti("error", "Please enter Entitled Of Ticket");
				}
				if((selectTicketType==="S1100" || selectTicketType==="S2100")&&(jobStatusCode==="ExpatAbroad" || jobStatusCode==="ExpatThailand") && i==0){
					let isPass =await handleCheckExpat(formActiom, worklocation,jobStatusCode, departingOrigin)
					if(!isPass){
						isReadySubmit = false;
						onCloseLoading()
						common_Noti("error", "You are not authorized to issue a ticket");
					}
				}
				
				//				const departingEntitledTicketYear = document.getElementById("departing-entitled-ticket-year").value;
				//				if (departingEntitledTicketYear === null || departingEntitledTicketYear === "" || departingEntitledTicketYear === "null" || departingEntitledTicketYear === "Please Select") {
				//					isReadySubmit = false;
				//					common_Noti("error", "Please enter Entitled Ticket Year");
				//				}
				const selectedFlight = document.querySelector(`input[name="departing-flight-${rowIndex}"]:checked`);
				console.log("selectedFlight : ", selectedFlight)
				if (!selectedFlight) {
					isDeparting = false;
					onCloseLoading()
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
				const returningEntitledRoute = document.getElementById("returning-entitled-route").value;
				if (returningEntitledRoute === null || returningEntitledRoute === "" || returningEntitledRoute === "null" || returningEntitledRoute === "Please Select") {
					isReturning = false;
					onCloseLoading()
					common_Noti("error", "Please enter Entitled Of Ticket");
				}

				//				const returningEntitledTicketYear = document.getElementById("returning-entitled-ticket-year").value;
				//				if (returningEntitledTicketYear === null || returningEntitledTicketYear === "" || returningEntitledTicketYear === "null" || returningEntitledTicketYear === "Please Select") {
				//					isReadySubmit = false;
				//					common_Noti("error", "Please enter Entitled Ticket Year");
				//				}
				const selectedFlight = document.querySelector(`input[name="returning-flight-${rowIndex}"]:checked`);
				console.log("selectedFlight : ", selectedFlight)
				if (!selectedFlight) {
					isReturning = false;
					onCloseLoading()
					common_Noti("error", "Please enter Flight");
				}
				break;
			}
		}


		if (!isDeparting || !isReturning) {
			isReadySubmit = false;
			onCloseLoading()
			common_Noti("error", "Please enter Route in Returning");
		}
	}
	const paymentType = document.getElementById("payment-type").value;
	if (paymentType === null || paymentType === "" || paymentType === "null" || paymentType === "Select") {
		isReadySubmit = false;
		onCloseLoading()
		common_Noti("error", "Please enter Payment Type");
	}

	const phone = document.getElementById("phoneNo").value;
	if (phone === null || phone === "" || phone === "null") {
		isReadySubmit = false;
		onCloseLoading()
		common_Noti("error", "Phone Not Found.");
	}

	const email = document.getElementById("email").value;
	if (email === null || email === "" || email === "null") {
		isReadySubmit = false;
		onCloseLoading()
		common_Noti("error", "Email Not Found.");
	} else {
		if (!validateEmail(email)) {
			isReadySubmit = false;
			onCloseLoading()
			common_Noti("error", "The email format is incorrect.");
		}
	}
	const contactPerson = document.getElementById("contactPerson").value;
	if (contactPerson === null || contactPerson === "" || contactPerson === "null") {
		isReadySubmit = false;
		onCloseLoading()
		common_Noti("error", "Contact Person Not Found.");
	}
	if (isReadySubmit) {
		var form = $('#ticket_requisition_form');
		const button = document.getElementById("submit-btn");
		button.disabled = true;
		button.textContent = "Loading...";
		//form.submit();
		const formData = form.serialize();
		onLoading()
		$.ajax({
			url: form.attr('action'), // URL from the form's action attribute
			type: form.attr('method'), // HTTP method (GET or POST)
			data: formData, // Form data
			success: function(response) {
				console.log('Response Submit',response)
				if (response?.status === false) {
					onCloseLoading()
					console.log('Success:', response);
					common_Noti("error", response?.message);
					button.disabled = false;
					button.textContent = "Submit";
				} else {
					window.location.href = response?.redirect;
				}

			},
			error: function(error) {
				// Handle error response
				onCloseLoading()
				console.error('Error:', error);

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

async function handleCheckExpat(baseUrl, worklocation, jobStatusCode, from) {
    console.log('baseUrl : ', baseUrl);
    console.log('worklocation : ', worklocation);
    console.log('jobStatusCode : ', jobStatusCode);
    console.log('from : ', from);

    const fullUrl = `${baseUrl}?action=CHECK_EXPAT&worklocation=${worklocation}&from=${from}`;

    return new Promise((resolve, reject) => {
        $.ajax({
            url: fullUrl,
            type: 'GET',
            success: function(response) {
                console.log('check Expat response : ', response);
                resolve(response.data); // Return ค่า response.data
            },
            error: function(error) {
				onCloseLoading()
                console.error('Error:', error);
                resolve(false); // Return false กรณี error
            }
        });
    });
}

function handleSendEmail(baseUrl, ticketNo, perno,email,formAction,paymentType) {
	console.log("Payment Type : ",paymentType)
	if(paymentType!=="CA"){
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

function handlePaymentChange(value) {
  const creditCardMsg = document.querySelector('.credit-card-msg');
  const checkbox = document.querySelector('input[name="accept-credit-card"]');
  const submitBtn = document.getElementById("submit-btn");

  if (value === 'CC') {
    creditCardMsg.style.display = 'block';
    submitBtn.disabled = !checkbox.checked;
  } else {
    creditCardMsg.style.display = 'none';

    // ✅ ยกเลิกการติ๊ก checkbox
    checkbox.checked = false;

    // ✅ เปิดปุ่ม submit
    submitBtn.disabled = false;
  }
}

 // สำหรับโหลดครั้งแรก (ถ้ามีค่า selected อยู่)
 document.addEventListener("DOMContentLoaded", function () {
   const select = document.getElementById("payment-type");
   if (select) {
     handlePaymentChange(select.value);
   }
 });
 
 document.addEventListener("DOMContentLoaded", function () {
   const paymentSelect = document.getElementById("payment-type");
   const checkbox = document.querySelector('input[name="accept-credit-card"]');
   const submitBtn = document.getElementById("submit-btn");
   const creditCardMsg = document.querySelector('.credit-card-msg');

   function updateUI() {
     const selectedPayment = paymentSelect.value;
     const checkboxChecked = checkbox.checked;

     console.log("Payment Type:", selectedPayment);
     console.log("Checkbox Checked:", checkboxChecked);

     if (selectedPayment === "CC") {
       creditCardMsg.style.display = "block";
       submitBtn.disabled = !checkboxChecked;
     } else {
       creditCardMsg.style.display = "none";
       submitBtn.disabled = false;
     }
   }

   if (paymentSelect && checkbox && submitBtn && creditCardMsg) {
     paymentSelect.addEventListener("change", updateUI);
     checkbox.addEventListener("change", updateUI);
     updateUI(); // call once on load
   } else {
     console.error("❌ Missing element(s): Check your IDs and classes.");
   }
 });