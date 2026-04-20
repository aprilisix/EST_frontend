function formatDate(input) {
	let value = input.value.replace(/[^\d]/g, '');
	let formatted = '';

	if (value.length >= 1) {
		formatted = value.substring(0, 2);
	}
	if (value.length >= 3) {
		formatted += '/' + value.substring(2, 4);
	}
	if (value.length >= 5) {
		formatted += '/' + value.substring(4, 8);
	}

	input.value = formatted;
}
function formatDateYos(input) {
	let value = input.value.replace(/[^\d]/g, '');
	let formatted = '';

	if (value.length >= 1) {
		formatted = value.substring(0, 2);
	}
	if (value.length >= 3) {
		formatted += '-' + value.substring(2, 4);
	}
	if (value.length >= 5) {
		formatted += '-' + value.substring(4, 6);
	}

	input.value = formatted;
}
// Parse date from dd/mm/yyyy to Date object
function parseDate(dateString) {
	if (!dateString) return null;
	const parts = dateString.split('/');
	if (parts.length !== 3) return null;
	const day = parseInt(parts[0]);
	const month = parseInt(parts[1]) - 1; // Month is 0-indexed
	const year = parseInt(parts[2]);
	return new Date(year, month, day);
}

// Format Date object to dd/mm/yyyy string
function formatDateString(date) {
	if (!date) return '';
	const day = String(date.getDate()).padStart(2, '0');
	const month = String(date.getMonth() + 1).padStart(2, '0');
	const year = date.getFullYear();
	return `${day}/${month}/${year}`;
}

// Auto-fill gender description
document.getElementById('gender_code').addEventListener('change', function() {
	const genderDesc = document.getElementById('gender_desc');
	if (this.value === 'M') {
		genderDesc.value = 'Male';
	} else if (this.value === 'F') {
		genderDesc.value = 'Female';
	} else {
		genderDesc.value = '';
	}
});
window.addEventListener('load', function() {
  const genderDesc = document.getElementById('gender_desc');
  const genderCode = document.getElementById('gender_code').value;
  if(genderCode==="M"){
	genderDesc.value = 'Male';
  }else if(genderCode==="F"){
	genderDesc.value = 'Female';
  }
  
  
  
});
// Auto-fill marital status descriptions
document.getElementById('marital_code').addEventListener('change', function() {
	const maritalDescLocal = document.getElementById('marital_desc_local');
	const maritalDescGlobal = document.getElementById('marital_desc_global');

	const maritalMap = {
		'S': { local: 'โสด', global: 'Single' },
		'M': { local: 'สมรส', global: 'Married' },
		'D': { local: 'หย่าร้าง', global: 'Divorced' },
		'W': { local: 'หม้าย', global: 'Widowed' }
	};

	if (maritalMap[this.value]) {
		maritalDescLocal.value = maritalMap[this.value].local;
		maritalDescGlobal.value = maritalMap[this.value].global;
	} else {
		maritalDescLocal.value = '';
		maritalDescGlobal.value = '';
	}
});
window.addEventListener('load', function() {
	const maritalDescLocal = document.getElementById('marital_desc_local');
	const maritalDescGlobal = document.getElementById('marital_desc_global');
	
	const maritalCode=document.getElementById('marital_code').value;
	
	const maritalMap = {
		'S': { local: 'โสด', global: 'Single' },
		'M': { local: 'สมรส', global: 'Married' },
		'D': { local: 'หย่าร้าง', global: 'Divorced' },
		'W': { local: 'หม้าย', global: 'Widowed' }
	};
	
	if (maritalMap[maritalCode]) {
		maritalDescLocal.value = maritalMap[maritalCode].local;
		maritalDescGlobal.value = maritalMap[maritalCode].global;
	} else {
		maritalDescLocal.value = '';
		maritalDescGlobal.value = '';
	}
});
// Validate dates logic
function validateDates() {
	const birthdate = parseDate(document.getElementById('birthdate').value);
	const joinDate = parseDate(document.getElementById('join_date').value);
	const terminateDate = parseDate(document.getElementById('terminate_date').value);
	const marriageDate = parseDate(document.getElementById('marriage_date').value);
	const divorceDate = parseDate(document.getElementById('divorced_date').value);
	const today = new Date();

	// Birthdate should not be in the future
	if (birthdate && birthdate > today) {
		showError(document.getElementById('birthdate'), 'วันเกิดต้องไม่เป็นวันในอนาคต');
		return false;
	}

	// Join date should be after birthdate
	if (birthdate && joinDate && joinDate < birthdate) {
		showError(document.getElementById('join_date'), 'วันที่เริ่มงานต้องหลังวันเกิด');
		return false;
	}

	// Terminate date should be after join date
	if (joinDate && terminateDate && terminateDate < joinDate) {
		showError(document.getElementById('terminate_date'), 'วันที่ออกจากงานต้องหลังวันที่เริ่มงาน');
		return false;
	}

	// Divorce date should be after marriage date
	if (marriageDate && divorceDate && divorceDate < marriageDate) {
		showError(document.getElementById('divorced_date'), 'วันหย่าร้างต้องหลังวันแต่งงาน');
		return false;
	}

	return true;
}

// Validate date format dd/mm/yyyy
function validateDateFormat(input) {
	if (!input.value) return true;

	const regex = /^(\d{2})\/(\d{2})\/(\d{4})$/;
	const match = input.value.match(regex);

	if (!match) {
		showError(input, 'รูปแบบวันที่ไม่ถูกต้อง (dd/mm/yyyy)');
		return false;
	}

	const day = parseInt(match[1]);
	const month = parseInt(match[2]);
	const year = parseInt(match[3]);

	// Check valid ranges
	if (month < 1 || month > 12) {
		showError(input, 'เดือนต้องอยู่ระหว่าง 01-12');
		return false;
	}

	const daysInMonth = new Date(year, month, 0).getDate();
	if (day < 1 || day > daysInMonth) {
		showError(input, `วันที่ต้องอยู่ระหว่าง 01-${daysInMonth} สำหรับเดือนนี้`);
		return false;
	}

	clearError(input);
	return true;
}

// Show error message
function showError(input, message) {
	input.classList.add('error');
	const errorDiv = input.nextElementSibling;
	if (errorDiv && errorDiv.classList.contains('error-message')) {
		errorDiv.textContent = message;
		errorDiv.classList.add('show');
	}
}

// Clear error message
function clearError(input) {
	input.classList.remove('error');
	const errorDiv = input.nextElementSibling;
	if (errorDiv && errorDiv.classList.contains('error-message')) {
		errorDiv.classList.remove('show');
	}
}

// Validate single field
function validateField(field) {
	clearError(field);
	const emp = document.getElementById("family_code").value;
	// Check required
//	if(emp=== "EMP"){
//		if (field.hasAttribute('required') && !field.value.trim()) {
//			console.log("field : ",field)
//			showError(field, field.nextElementSibling.textContent);
//			return false;
//		}
//	}
	if (field.hasAttribute('required') && !field.value.trim()) {
				console.log("field : ",field)
				showError(field, field.nextElementSibling.textContent);
				return false;
			}

	// Check pattern
	if (field.hasAttribute('pattern') && field.value) {
		// Special handling for date fields
		if (field.placeholder === 'dd/mm/yyyy') {
			return validateDateFormat(field);
		}

		const pattern = new RegExp(field.getAttribute('pattern'));
		if (!pattern.test(field.value)) {
			showError(field, field.nextElementSibling.textContent);
			return false;
		}
	}

	// Check email
	if (field.type === 'email' && field.value) {
		const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		if (!emailPattern.test(field.value)) {
			showError(field, 'กรุณากรอกอีเมลที่ถูกต้อง');
			return false;
		}
	}

	return true;
}

// Add real-time validation
document.querySelectorAll('input, select, textarea').forEach(field => {
	field.addEventListener('blur', function() {
		validateField(this);
	});

	field.addEventListener('input', function() {
		if (this.classList.contains('error')) {
			validateField(this);
		}
	});
});

// Add date validation on blur
document.querySelectorAll('input[placeholder="dd/mm/yyyy"]').forEach(field => {
	field.addEventListener('blur', function() {
		validateDateFormat(this);
	});
});
function isVisible(el) {
	return !!( el.offsetWidth || el.offsetHeight || el.getClientRects().length );
}
// Form submission
document.getElementById('employeeForm').addEventListener('submit', function(e) {
	e.preventDefault();

	let isValid = true;
	const citizen = document.getElementById("identification_number").value;
	const passport = document.getElementById("passport_no").value;

	// 🔹 ตรวจ citizen/passport
	if (!citizen && !passport) {
		common_Noti('error','Invalid Citizen ID');
		isValid = false;
	} else if (citizen && !checkSum(citizen)) {
		common_Noti('error','Invalid Citizen ID');
		isValid = false;
	}

	// 🔹 ตรวจ required fields
	document.querySelectorAll('[required]').forEach(field => {
		if (!isVisible(field)) return;
		console.log(field)
		if (!validateField(field)) {
			const fieldName = field.getAttribute('name');
			common_Noti('error', `Please fill out the required field: ${fieldName}`);
			isValid = false;
		}
	});

	// 🔹 ตรวจ pattern fields
	document.querySelectorAll('[pattern]').forEach(field => {
		if (field.value && !validateField(field)) {
			const fieldName = field.getAttribute('name') || 'Unknown field';
			common_Noti('error', `Invalid format in field: ${fieldName}`);
			isValid = false;
		}
	});

	// 🔹 ตรวจวันที่
	if (!validateDates()) {
		isValid = false;
	}

	if (isValid) {
		const formData = new FormData(this);
		const data = {};

		for (let [key, value] of formData.entries()) {
			data[key] = value;
		}

		data.DMI_FLAG = document.getElementById('dmi_flag').checked ? 'Y' : 'N';

		console.log('Form Data:', data);
		alert('ข้อมูลถูกต้อง! ระบบพร้อมบันทึกข้อมูล\nData is valid! Ready to save.');

		// ✅ ป้องกันการ loop แล้ว submit จริง
		this.removeEventListener('submit', arguments.callee);
		this.submit();
	} else {
		alert('กรุณาตรวจสอบข้อมูลที่ไม่ถูกต้อง\nPlease check the invalid fields.');
		const firstError = document.querySelector('.error');
		if (firstError) {
			firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
			firstError.focus();
		}
	}
});


// Reset form function
function resetForm() {
	if (confirm('ต้องการล้างข้อมูลทั้งหมด?\nAre you sure you want to clear all data?')) {
		document.getElementById('employeeForm').reset();
		document.querySelectorAll('.error').forEach(field => {
			clearError(field);
		});
	}
}

// Auto-calculate service years when dates change
document.getElementById('join_date').addEventListener('blur', calculateServiceYears);
document.getElementById('terminate_date').addEventListener('blur', calculateServiceYears);

window.addEventListener('load', function() {
	calculateServiceYears()
	calculateServiceYearDeduct()
	const terminateCode = document.getElementById("terminate_reason_code").value;
	setTerminateDesc(terminateCode)
});


function calculateServiceYears() {
	const joinDateStr = document.getElementById('join_date').value;
	const terminateDateStr = document.getElementById('terminate_date').value;

	if (joinDateStr) {
		const startDate = parseDate(joinDateStr);
		const endDate = terminateDateStr ? parseDate(terminateDateStr) : new Date();

		if (startDate && endDate && endDate >= startDate) {
			let years = endDate.getFullYear() - startDate.getFullYear();
			let months = endDate.getMonth() - startDate.getMonth();
			let days = endDate.getDate() - startDate.getDate();

			if (days < 0) {
				months--;
				days += 30;
			}

			if (months < 0) {
				years--;
				months += 12;
			}

			// ✅ ทำให้ months และ days เป็น 2 หลัก
			const mm = String(months).padStart(2, '0');
			const dd = String(days).padStart(2, '0');

			document.getElementById('service_year_ymd').value = `${years}-${mm}-${dd}`;
			document.getElementById('service_year_desc_local').value = `${years} ปี ${mm} เดือน ${dd} วัน`;
			document.getElementById('service_year_desc_global').value = `${years} years ${mm} months ${dd} days`;
		}
	}
}

// Auto-calculate service years when dates change
document.getElementById('service_year_deduct_ymd').addEventListener('blur', calculateServiceYearDeduct);

function calculateServiceYearDeduct() {
	const yos = document.getElementById('service_year_deduct_ymd').value;
	if(yos){
		const yosSplit = yos.split("-");
		let year= yosSplit[0]
		let month = yosSplit[1]
		let day=yosSplit[2]
		
		if(!year || year=="undefined"){
			year=""
		}
		if(!month || month=="undefined"){
			month=""
		}
		if(!day || day=="undefined"){
			day=""
		}
		
		
		document.getElementById('service_year_deduct_desc_local').value = `${year} ปี ${month} เดือน ${day} วัน`;
		document.getElementById('service_year_deduct_desc_global').value = `${year} years ${month} months ${day} days`;
		
	}

			
		
	
}
$('.number-only').bind('keypress', function(e) {
	return common_Validate(e, 'NUMBER_ONLY');
});
$('.string-special-only').bind('keypress', function(e) {
	return common_Validate(e, 'NUMBER_AND_STRING_AND_SPECIAL');
});


function setTerminateDesc(value) {
    let descGlobal = "";
    let descLocal = "";

	switch (value) {
	    case "00": descGlobal = "Resign"; descLocal = "ลาออก(อายุงาน>= 20 ปี)"; break;
	    case "01": descGlobal = "ลาออก (อายุงานครบ 20 ปี)"; descLocal = "ลาออก(อายุงาน < 20ป๊)"; break;
	    case "02": descGlobal = "ลาออก อายุงาน >= 20 ปี (ไม่ได้สิทธิ)"; descLocal = "ลาออก อายุงาน >= 20 ปี (ไม่ได้สิทธิ)"; break;
	    case "10": descGlobal = "C/A Golden Handshake >=15 Y"; descLocal = "C/A Golden Handshake >=15 Y"; break;
	    case "11": descGlobal = "ลาออก (C/A Golden H.) >= 20 ปี"; descLocal = "ลาออก (C/A Golden H.) >= 20 ปี"; break;
	    case "12": descGlobal = "ลาออก (C/A G/H) >= 15 to<20 ปี"; descLocal = "ลาออก (C/A G/H) >= 15 to<20 ปี"; break;
	    case "20": descGlobal = "20-Golden Handshake อายุงาน>=20ปี"; descLocal = "20-Golden Handshake อายุงาน>=20ปี"; break;
	    case "21": descGlobal = "Golden Handshake>= 15 to<20 ปี"; descLocal = "Golden Handshake>= 15 to<20 ปี"; break;
	    case "22": descGlobal = "Golden Handshake Offline Station (01 มี.ค. 53 ปิดสถานี PHS, UBP, HGN) อายุงาน <15 ปี"; descLocal = "Golden Handshake Offline Station (01 มี.ค. 53 ปิดสถานี PHS, UBP, HGN) อายุงาน <15 ปี"; break;
	    case "23": descGlobal = "ลาออกMSP-D1 >=20 ปี"; descLocal = "ลาออกMSP-D1 >=20 ปี"; break;
	    case "24": descGlobal = "ลาออกMSP-D1 <20 ปี"; descLocal = "ลาออกMSP-D1 <20 ปี"; break;
	    case "25": descGlobal = "ลาออกMSP-D2>=20ปี"; descLocal = "ลาออกMSP-D2>=20ปี"; break;
	    case "26": descGlobal = "ลาออกMSP-D2<20ปี"; descLocal = "ลาออกMSP-D2<20ปี"; break;
	    case "27": descGlobal = "ลาออกMSP-D3>=20ปี"; descLocal = "ลาออกMSP-D3>=20ปี"; break;
	    case "28": descGlobal = "ลาออกMSP-D3<20ปี"; descLocal = "ลาออกMSP-D3<20ปี"; break;
	    case "30": descGlobal = "MSP ร่วมใจจากองค์กร อายุงาน >= 20 ปี"; descLocal = "ลาออก MSP (สิทธิเกษียณอายุ)"; break;
	    case "31": descGlobal = "Resignation"; descLocal = "ลาออก (โครงการ MSP)อายุงาน<20"; break;
	    case "32": descGlobal = "MSP A อายุงาน >= 20 ปี"; descLocal = "ลาออกMSP-A >=20 ปี"; break;
	    case "33": descGlobal = "ลาออกMSP-A <20 ปี"; descLocal = "ลาออกMSP-A <20 ปี"; break;
	    case "34": descGlobal = "ลาออกMSP-B >=20 ปี"; descLocal = "ลาออกMSP-B >=20 ปี"; break;
	    case "35": descGlobal = "ลาออกMSP-B <20 ปี"; descLocal = "ลาออกMSP-B <20 ปี"; break;
	    case "36": descGlobal = "ลาออกMSP-C5 >=20 ปี"; descLocal = "ลาออกMSP-C5 >=20 ปี"; break;
	    case "37": descGlobal = "ลาออกMSP-C5 <20 ปี"; descLocal = "ลาออกMSP-C5 <20 ปี"; break;
	    case "40": descGlobal = "40 เกษียณอายุ (RETIREMENT)"; descLocal = "เกษียณอายุ"; break;
	    case "41": descGlobal = "เกษียณอายุก่อนกำหนด อายุตัว 50ปี อายุงาน >= 15 ปี"; descLocal = "เกษียณอายุก่อนกำหนด อายุตัว 50ปี อายุงาน >= 15 ปี"; break;
	    case "42": descGlobal = "ลาออกMSP-Bs>=20ปี"; descLocal = "ลาออกMSP-Bs>=20ปี"; break;
	    case "43": descGlobal = "ลาออกMSP-Bs<20ปี"; descLocal = "ลาออกMSP-Bs<20ปี"; break;
	    case "44": descGlobal = "ลาออกMSP-Cs>=20ปี"; descLocal = "ลาออกMSP-Cs>=20ปี"; break;
	    case "45": descGlobal = "ลาออกMSP-Cs<20ปี"; descLocal = "ลาออกMSP-Cs<20ปี"; break;
	    case "50": descGlobal = "เกษียณอายุตามข้อตกลง MSP=RETI."; descLocal = "เกษียณอายุตามข้อตกลง MSP=RETI."; break;
	    case "51": descGlobal = "เกษียณอายุตามข้อตกลง MSP<20 ปี"; descLocal = "เกษียณอายุตามข้อตกลง MSP<20 ปี"; break;
	    case "52": descGlobal = "MSP C1 อายุงาน >= 20 ปี"; descLocal = "ลาออกMSP-C1 >=20 ปี"; break;
	    case "53": descGlobal = "ลาออกMSP-C1 <20 ปี"; descLocal = "ลาออกMSP-C1 <20 ปี"; break;
	    case "54": descGlobal = "ลาออกMSP-C2 >=20 ปี"; descLocal = "ลาออกMSP-C2 >=20 ปี"; break;
	    case "55": descGlobal = "MSP C2 อายุงานน้อยกว่า 20 ปี"; descLocal = "ลาออกMSP-C2 <20 ปี"; break;
	    case "56": descGlobal = "ลาออกMSP-C3 >=20 ปี"; descLocal = "ลาออกMSP-C3 >=20 ปี"; break;
	    case "57": descGlobal = "MSP C3 อายุงานน้อยกว่า 20 ปี"; descLocal = "ลาออกMSP-C3 <20 ปี"; break;
	    case "58": descGlobal = "ลาออกMSP-C4 >=20 ปี"; descLocal = "ลาออกMSP-C4 >=20 ปี"; break;
	    case "59": descGlobal = "MSP C4 อายุงานน้อยกว่า 20 ปี"; descLocal = "ลาออกMSP-C4 <20 ปี"; break;
	    case "60": descGlobal = "เสียชีวิตในหน้าที่ (Kill on Duty)"; descLocal = "เสียชีวิตจากการปฏิบัติหน้าที่"; break;
	    case "63": descGlobal = "เสียชีวิตระหว่างเป็นพนักงาน อายุงาน >= 10 ปี"; descLocal = "เสียชีวิตระหว่างเป็นพนักงาน อายุงาน >= 10 ปี"; break;
	    case "64": descGlobal = "เสียชีวิตระหว่างเป็นพนักงาน อายุงาน >= 5 to < 10 ปี"; descLocal = "เสียชีวิต (งดใช้งาน)"; break;
	    case "70": descGlobal = "บอกเลิกสัญญาจ้าง/ยกเลิกสัญญาฯ"; descLocal = "บอกเลิกสัญญาจ้าง/ยกเลิกสัญญาฯ"; break;
	    case "71": descGlobal = "เปลี่ยนเงื่อนไขสัญญาจ้าง"; descLocal = "เปลี่ยนเงื่อนไขสัญญาจ้าง"; break;
	    case "72": descGlobal = "สิ้นสุดสัญญาจ้าง CA ต่างชาติ >= 20 ปี"; descLocal = "72-สิ้นสุดสญCAต่างชาติ/พนง.>=20ปี"; break;
	    case "73": descGlobal = "เลิกจ้างเนื่องจากสิ้นสุดสัญญาจ้าง CA ต่างชาติ < 20 ปี"; descLocal = "สิ้นสุดสัญญาจ้าง"; break;
	    case "74": descGlobal = "เลิกจ้างเนื่องจากสิ้นสุดสัญญาจ้าง ไม่ได้สิทธิ"; descLocal = "สิ้นสุดสัญญาจ้าง"; break;
	    case "80": descGlobal = "ไล่ออก"; descLocal = "ไล่ออก"; break;
	    case "81": descGlobal = "ปลดออก"; descLocal = "ปลดออก"; break;
	    case "82": descGlobal = "ให้ออก"; descLocal = "ให้ออก"; break;
	    case "83": descGlobal = "เลิกจ้าง"; descLocal = "เลิกจ้าง"; break;
	    case "84": descGlobal = "เลิกจ้าง เนื่องจากสุขภาพจากการทำงาน ประสบอันตรายหรือเจ็บป่วยจากการปฏิบัติงานตามหน้าที่"; descLocal = "เลิกจ้าง"; break;
	    case "85": descGlobal = "เลิกจ้าง เนื่องจากเจ็บป่วยหรือสุขภาพไม่สมบรูณ์ < 10 ปี"; descLocal = "เลิกจ้าง"; break;
	    case "86": descGlobal = "เลิกจ้าง เนื่องจากเจ็บป่วยหรือสุขภาพไม่สมบรูณ์ >= 10 ปี"; descLocal = "เลิกจ้าง"; break;
	    case "87": descGlobal = "เลิกจ้างพนักงานกลุ่มNoRelaunch"; descLocal = "เลิกจ้างพนักงานกลุ่มNoRelaunch"; break;
	    case "90": descGlobal = "ปิด Station (Local Staff) อายุงาน >= 20 ปี"; descLocal = "ปิดสถานี"; break;
	    case "91": descGlobal = "ปิด Station (Local Staff) อายุงานน้อยกว่า 20 ปี"; descLocal = "ปิดสถานี"; break;
	    case "92": descGlobal = "ไม่ผ่านการกลั่นกรอง>=20 ปี"; descLocal = "ไม่ผ่านการกลั่นกรอง>=20 ปี"; break;
	    case "93": descGlobal = "ไม่ผ่านการกลั่นกรอง<20 ปี"; descLocal = "ไม่ผ่านการกลั่นกรอง<20 ปี"; break;
	    case "94": descGlobal = "ไม่ผ่านการกลั่นกรองไม่ได้สิทธิ"; descLocal = "ไม่ผ่านการกลั่นกรองไม่ได้สิทธิ"; break;
	    case "95": descGlobal = "Outstation Exits (Local Staff) >=20ปี"; descLocal = "Outstation Exits"; break;
	    case "96": descGlobal = "Outstation Exits YOS < 20 ปี"; descLocal = "Outstation Exits"; break;
	    case "99": descGlobal = "รอผลการพิจารณาการสอบสวน"; descLocal = "รอผลการพิจารณา(Pending)"; break;
	    case "BUSINESS": descGlobal = "Business owner or family business "; descLocal = "ทำธุรกิจส่วนตัว"; break;
	    case "CAREER": descGlobal = "Change career path "; descLocal = "เปลี่ยนสายงาน"; break;
	    case "CLOSESTATION": descGlobal = "Closed Station"; descLocal = "ปิดสถานี"; break;
	    case "DISCHARGED": descGlobal = "Discharged"; descLocal = "ให้ออก"; break;
	    case "DISMISSED": descGlobal = "Dismissed"; descLocal = "ปลดออก"; break;
	    case "EDU": descGlobal = "Education"; descLocal = "ศึกษาต่อ"; break;
	    case "ENDCONTRACT": descGlobal = "End of Contract"; descLocal = "สิ้นสุดสัญญาจ้าง"; break;
	    case "FIRED": descGlobal = "Fired"; descLocal = "ไล่ออก"; break;
	    case "GOLDENHANDSHAKE": descGlobal = "GOLDEN HANDSHAKE>= 15 TO<20 ปี"; descLocal = "GOLDEN HANDSHAKE>= 15 TO<20 ปี"; break;
	    case "HAZARD": descGlobal = "Health hazard"; descLocal = "ความเสี่ยงต่อสุขภาพ"; break;
	    case "HEALTH": descGlobal = "Health problem"; descLocal = "ปัญหาสุขภาพ"; break;
	    case "HOMETOWN": descGlobal = "Locate to hometown"; descLocal = "กลับบ้านต่างจังหวัด"; break;
	    case "LAYOFF": descGlobal = "Lay off"; descLocal = "เลิกจ้าง"; break;
	    case "NEWJOB": descGlobal = "New Job"; descLocal = "ได้งานใหม่"; break;
	    case "OTHER": descGlobal = "Other"; descLocal = "อื่นๆ"; break;
	    case "OUTSTATIONEXITS": descGlobal = "Outstation Exits"; descLocal = "Outstation Exits"; break;
	    case "RESIGN": descGlobal = "Resign"; descLocal = "ลาออก"; break;
	    case "RETIREMENT": descGlobal = "Retirement"; descLocal = "เกษียณอายุ"; break;
		case "CLOSESTATION":
		       descGlobal = "Close Station";
		       descLocal  = "ปิดสถานี";
		       break;

		   case "DISCHARGED":
		       descGlobal = "Discharged";
		       descLocal  = "ให้ออกจากงาน";
		       break;

		   case "ENDCONTRACT":
		       descGlobal = "End of Contract";
		       descLocal  = "สิ้นสุดสัญญาจ้าง";
		       break;

		   case "GOLDENHANDSHAKE":
		       descGlobal = "Golden Handshake";
		       descLocal  = "โครงการเกษียณก่อนกำหนด";
		       break;

		   case "OUTSTATIONEXITS":
		       descGlobal = "Outstation Exit";
		       descLocal  = "ย้ายออกจากสถานี";
		       break;

		   case "RESIGN":
		       descGlobal = "Resignation";
		       descLocal  = "ลาออก";
		       break;

		   case "CHANGEE":
		       descGlobal = "Change Employment";
		       descLocal  = "เปลี่ยนสภาพการจ้าง";
		       break;

		   case "CLOSESTT":
		       descGlobal = "Close Status";
		       descLocal  = "ปิดสถานะพนักงาน";
		       break;

		   case "COMMU":
		       descGlobal = "Commute Issue";
		       descLocal  = "ปัญหาการเดินทาง";
		       break;

		   case "CONEXP":
		       descGlobal = "Contract Expired";
		       descLocal  = "สัญญาจ้างหมดอายุ";
		       break;

		   case "CREWHAND":
		       descGlobal = "Crew Handling";
		       descLocal  = "การจัดการลูกเรือ";
		       break;

		   case "ELYRETIRE":
		       descGlobal = "Early Retirement";
		       descLocal  = "เกษียณก่อนกำหนด";
		       break;

		   case "EARLY":
		       descGlobal = "Early Exit";
		       descLocal  = "ออกก่อนกำหนด";
		       break;

		   case "NCON":
		       descGlobal = "Non-Confirmation";
		       descLocal  = "ไม่ผ่านการทดลองงาน";
		       break;

		   case "FAMILY":
		       descGlobal = "Family Reason";
		       descLocal  = "เหตุผลด้านครอบครัว";
		       break;

		   case "CONFLICT":
		       descGlobal = "Conflict of Interest";
		       descLocal  = "ผลประโยชน์ทับซ้อน";
		       break;

		   case "MCP":
		       descGlobal = "Medical Condition Program";
		       descLocal  = "เหตุผลด้านสุขภาพ";
		       break;

		   case "OUTSTATION":
		       descGlobal = "Outstation Transfer";
		       descLocal  = "ย้ายไปประจำต่างสถานี";
		       break;

		   case "RES":
		       descGlobal = "Restructure";
		       descLocal  = "ปรับโครงสร้างองค์กร";
		       break;

		   case "RET":
		       descGlobal = "Retirement";
		       descLocal  = "เกษียณอายุ";
		       break;

		   case "WORKLOAD":
		       descGlobal = "Workload Issue";
		       descLocal  = "ภาระงานสูง";
		       break;

		   default:
		       descGlobal = "Unknown";
		       descLocal  = "ไม่ระบุ";
		       break;
	}


    document.getElementById("terminate_reason_desc_global").value = descGlobal;
    document.getElementById("terminate_reason_desc_local").value = descLocal;
}
function checkSum(idCardTemp) {
  if (idCardTemp && idCardTemp.trim() !== "") {
    let idCard = idCardTemp.replace(/-/g, "");
    if (idCard.trim().length === 13) {

      // ✅ กรณีรหัสที่ขึ้นต้นด้วย 2000, 3000, 4000, 5000 หรือ 00000
      if (
        idCard.startsWith("2000") ||
        idCard.startsWith("3000") ||
        idCard.startsWith("4000") ||
        idCard.startsWith("5000") ||
        idCard.startsWith("00000")
      ) {
        return true;
      }

      const lastIdCard = idCard.substring(12); // ตัวเลขหลักสุดท้าย
      idCard = idCard.substring(0, 12); // ตัดเลข 12 หลักแรก
      
      let sum = 0;
      for (let i = 0; i < 12; i++) {
        const digit = parseInt(idCard.charAt(i), 10);
        sum += digit * (13 - i);
      }

      const checkbit = (11 - (sum % 11)) % 10;
      return checkbit === parseInt(lastIdCard, 10);
    } else {
      return false;
    }
  } else {
    return false;
  }
}

document.addEventListener("DOMContentLoaded", function () {
    const select = document.getElementById("family_code");
    const empSection = document.querySelector(".section.emp-info");
	const empContact = document.querySelector(".section.emp-contact");
	const empYos = document.querySelector(".section.emp-yos");
	const empOther = document.querySelector(".section.emp-other");
    function toggleEmpSection() {
        if (select.value !== "EMP") {
            empSection.style.display = "none";
			empContact.style.display = "none";
			empYos.style.display = "none";
			empOther.style.display = "none";
        } else {
            empSection.style.display = "";
			empContact.style.display = "";
			empYos.style.display = "";
			empOther.style.display = "";
        }
    }

    // ✅ เรียกใช้ตอนโหลดหน้า
    toggleEmpSection();

    // ✅ เรียกใช้เมื่อมีการเปลี่ยนค่า
    select.addEventListener("change", toggleEmpSection);
});
function handleOnSubmit(){
	document.getElementById("employeeForm").submit();
	
}
function handleBack(){
	
	document.getElementById('backForm').submit();
}