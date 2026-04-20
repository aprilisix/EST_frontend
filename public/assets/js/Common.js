function common_Noti(type, info) {
	console.log('noti type : ',type)
	console.log('noti info : ',info)
	// https://codeseven.github.io/toastr/demo.html
	// Immediately remove current toasts without using animation
	// toastr.remove();

	// Remove current toasts using animation
	// toastr.clear();

	// Override global options
	// toastr.success("We do have the Kapua suite available.", "Turtle Bay Resort", {
	//   timeOut: 5000,
	// });

	if (type !== '') {
		if (type === 'success') {
			toastr.success(info, 'Success');

		} else if (type === 'warning') {
			toastr.warning(info, 'Warning');

		} else if (type === 'error') {
			toastr.error(info, 'Error');
		}
	}
}

// String
function common_ConvertStringUppercase(v) {
	return v.toUpperCase();
}
function sortTable(column, form_id) {
	var form = document.getElementById(form_id);
	var sortByField = form.querySelector('#sortBy');
	var sortOrderField = form.querySelector('#sortOrder');
	var currentSortBy = sortByField.value;
	var currentSortOrder = sortOrderField.value;
	var newSortOrder = 'asc';

	if (currentSortBy === column && currentSortOrder === 'asc') {
		newSortOrder = 'desc';
	}

	sortByField.value = column;
	sortOrderField.value = newSortOrder;
	form.submit();
}

function common_Validate(e, type) {
	console.log('type : ', type)
	if (type === 'NUMBER_ONLY') {

		var charCode = (e.which) ? e.which : window.event.keyCode;

		if (charCode <= 13) {
			return true;

		} else {
			var keyChar = String.fromCharCode(charCode);
			var re = /[0-9]/
			return re.test(keyChar);

		}

	}else 	if (type === 'NUMBER_VALUE') {

	    var charCode = (e.which) ? e.which : window.event.keyCode;

	    if (charCode <= 13) {
	        return true;
	    } else {
	        var keyChar = String.fromCharCode(charCode);
	        var re = /[0-9-]/; // เพิ่มเครื่องหมายลบ (-)
	        return re.test(keyChar);
	    }
	} else if (type === 'STRING_ONLY') {

		var charCode = (e.which) ? e.which : window.event.keyCode;

		if (charCode <= 13) {
			return true;

		} else {
			var keyChar = String.fromCharCode(charCode);
			var re = /[a-zA-Z]/
			return re.test(keyChar);

		}

	}	else if (type === 'STRING_ONLY_AND_SPACEBAR') {
	    var charCode = (e.which) ? e.which : window.event.keyCode;

	    // อนุญาต Enter, Backspace, Tab, และ Spacebar (32)
	    if (charCode <= 13 || charCode === 32) {
	        return true;
	    } else {
	        var keyChar = String.fromCharCode(charCode);
	        var re = /^[a-zA-Z ]$/; // อนุญาตตัวอักษรและช่องว่าง
	        return re.test(keyChar);
	    }
	} else if (type === 'NUMBER_AND_STRING') {

		var charCode = (e.which) ? e.which : window.event.keyCode;

		if (charCode <= 13) {
			return true;

		} else {
			var keyChar = String.fromCharCode(charCode);
			var re = /[a-zA-Z0-9]/
			return re.test(keyChar);

		}

	} else if (type === 'NUMBER_AND_STRING_AND_SPECIAL') {

		var charCode = (e.which) ? e.which : window.event.keyCode;

		if (charCode <= 13) {
			return true;

		} else {
			var keyChar = String.fromCharCode(charCode);
			var re = /[a-zA-Z0-9_]/
			return re.test(keyChar);

		}

	} else if (type === "STRING_AND_SPACE") {
		console.log('STRING_AND_SPACE')
		console.log('type : ', type)
		var charCode = (e.which) ? e.which : window.event.keyCode;

		if (charCode <= 13) {
			return true;

		} else {
			var keyChar = String.fromCharCode(charCode);
			var re = /^[a-zA-Z\s]+$/;
			return re.test(keyChar);

		}
	}else if (type === 'NUMBER_DECIMAL') {

		var charCode = e.which || e.keyCode;
		  var keyChar = String.fromCharCode(charCode);
		  
		  // Regular expression to allow only numbers and a single decimal point
		  const regex = /^[0-9.]$/;
		  
		  // Check if character is valid
		  if (!regex.test(keyChar)) {
		      e.preventDefault(); // Prevent invalid characters
		  } else {
		      // Additional check to allow only one decimal point
		      const input = e.target;
		      if (keyChar === '.' && input.value.includes('.')) {
		          e.preventDefault(); // Prevent adding a second decimal
		      }
		  }
	}else if(type === 'NUMBER_AND_STRING_NO_SPACE'){
		
		    var charCode = e.which ? e.which : window.event.keyCode;
		    if (charCode <= 13 || charCode === 8 || charCode === 46) {
		        return true;
		    } else {
		        var keyChar = String.fromCharCode(charCode).toUpperCase();
		        var re = /^[A-Z0-9]+$/; 
		        if (re.test(keyChar)) {
		            e.target.value += keyChar; 
		            return false;
		        }
		        return false;
		    }
		
	} else {
		return false;
	}

}
function checkDecimalInput(input) {
	let isValidate=true;
    const decimalPattern = /^\d+\.\d+$/;
    if (!decimalPattern.test(input.value)) {
        input.value = ''; // Clear input if it’s not in decimal format
		isValidate=false;
    }
	return isValidate;
}
function common_CallApi() {
	alert('call_api1');
}
const validateEmail = (email) => {
  return email.match(
    /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
  );
};
function calculateAge(birthDateString) {
	
	  // dd/mm/yyyy
		var v = birthDateString.split("/");
		var birthDate = new Date(v[2], v[1], v[0]);
		
    // Check if the date is valid
    if (isNaN(birthDate.getTime())) {
        return "-";
    }

    const today = new Date();
    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {
        months--;
        days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    }
    if (months < 0) {
        years--;
        months += 12;
    }
		
		years = years < 10 ? '0' + years : years;
		months = months < 10 ? '0' + months : months;
		days = days < 10 ? '0' + days : days;

    return `${years}.${months}.${days}`;
}

function calculateAge2Digit(birthdate, format) {
    if (!birthdate) {
        return "-";
    }

    // Parse the birthdate string
    const birthDateParts = birthdate.split(format === "d/m/yyyy" ? "/" : "-");
    const day = parseInt(birthDateParts[0], 10);
    const month = parseInt(birthDateParts[1], 10) - 1; // JavaScript months are 0-based
    const year = parseInt(birthDateParts[2], 10);

    const birthDate = new Date(year, month, day);

    // Get today's date and add 1 day to include the current day (inclusive)
    const now = new Date();
    const currentDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);

    let years = currentDate.getFullYear() - birthDate.getFullYear();
    let months = currentDate.getMonth() - birthDate.getMonth();
    let days = currentDate.getDate() - birthDate.getDate();

    if (days < 0) {
        months--;
        // Get days in the previous month
        const lastMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 0);
        days += lastMonth.getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    return `${String(years).padStart(2, "0")}.${String(months).padStart(2, "0")}.${String(days).padStart(2, "0")}`;
}


// Example usage:
const birthdate = "10/12/2024";
const format = "d/m/yyyy";
console.log(calculateAge(birthdate, format));  // Output: "0.00.0" (depending on the current date)

function onLoading(){
	console.log('Loading......')
	let loadingContainer = document.getElementById("loading-container");
	let loadingModalHTML = `
	    <div id="loadingModal">
	        <div class="loading-content">
	            <div class="spinner"></div>
	            <p>Loading...</p>
	            <br />
	        </div>
	    </div>
	`;
	loadingContainer.innerHTML = loadingModalHTML;
}
function onLoadingMenu(sessionName,url){
	
	fetch(url+'/clear-session', {
	       method: 'POST',
	       headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
	       body: 'name=' + encodeURIComponent(sessionName)
	   }).then(response => {
	       if (response.ok) {
	           console.log('Session cleared:', sessionName);
	       } else {
	           console.error('Failed to clear session');
	       }
	   });
	console.log('Loading......')
	let loadingContainer = document.getElementById("loading-container");
	let loadingModalHTML = `
	    <div id="loadingModal">
	        <div class="loading-content">
	            <div class="spinner"></div>
	            <p>Loading...</p>
	            <br />
	        </div>
	    </div>
	`;
	loadingContainer.innerHTML = loadingModalHTML;
}
function onCloseLoading(){
	let modal = document.getElementById("loadingModal");
	modal.style.display = "none";
}
