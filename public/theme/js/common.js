$(document).ready(function() {

	$(".date-time-picker").flatpickr({
		enableTime: true,
		dateFormat: "d/m/Y H:i",
		disableMobile: true,
	});
	$(".date-time-picker-2").flatpickr({
	    enableTime: true,
		enableSeconds: true,
	    dateFormat: "d/m/Y H:i:S",
	    time_24hr: true,
	    disableMobile: true,
	});

	$(".datepicker").flatpickr({
		dateFormat: "d/m/Y",
		disableMobile: true,
	});

	$(".month-year-picker").flatpickr({
			disableMobile: true,
			  plugins: [
	              new monthSelectPlugin({
	                  shorthand: true,  // Show abbreviated month names
	                  dateFormat: "m/Y",  // Format as month.year
	                  altFormat: "F Y",   // Alternative format (full month and year)
	              })
	          ]
		});
		//let maxDate = getDatePlus90Days()
		let maxDate555= getDatePlus3Months();
		console.log('max Date : ',maxDate555)
		$(".datepicker-flight-date").flatpickr({
			dateFormat: "d/m/Y",
			minDate:"today",
			maxDate:getDatePlus3Months(),
			disableMobile: true,
		});
		
		function getDatePlus90Days() {
			const currentDate = new Date(); // Get the current date
			currentDate.setDate(currentDate.getDate() + 89); // Add 90 days

			// Format the date to d/m/YYYY
			const day = String(currentDate.getDate()).padStart(2, "0");
			const month = String(currentDate.getMonth() + 1).padStart(2, "0"); // Months are 0-based
			const year = currentDate.getFullYear();

			return `${day}/${month}/${year}`;
		}
	// ⌛️ Loading Modal
	const loadingModal = document.getElementById('loadingModal')
	if (loadingModal) {
		//const closeButton = loadingModal.querySelector('.loading-content .close')
		const timeout = setTimeout(function() {
			loadingModal.remove();
			clearTimeout(timeout)
		}, 100)
//		closeButton.addEventListener('click', function() {
//			loadingModal.remove();
//		})
	}

	const captchaElement = document.getElementById('captcha');
	if (captchaElement) {
		console.log('captchaElement');
		var captcha = sliderCaptcha({
			id: 'captcha',
			repeatIcon: 'fa fa-redo',
			loadingText : 'Loading...',
			failedText : 'Try again',
			barText : 'Slide to Verify',
			setSrc : function() {
				return '/HREST/assets/img/captcha.png';
			},
			onSuccess: function() {
				$('.auth-page-container .form-group .submit-button').attr("disabled", false);
				document.addEventListener('keydown', function(event) {
					if (event.key === 'Enter') {
						$('.auth-page-container .form-group .submit-button').click();
					}
				});
			}
		});
	}

	const toastSuccess = document.getElementById('liveToast')
	if (toastSuccess) {
		const toastBootstrap = bootstrap.Toast.getOrCreateInstance(toastSuccess)
		toastBootstrap.show()
	}


	// 📄 Mobile Menu
	// Toggle Mobile Menu
	$('header .mobile-toggle button').on('click', function() {
		$('header .nav-section .mobile-menu').toggleClass('open');
		$('body').toggleClass('no-scroll')
	})

	// Toggle Mobile submenu
	$('header .mobile-menu .has-sub .has-sub-sub-menu .expand').on('click', function() {
		$(this).parents('.has-sub-sub-menu').find('.sub-sub-menu').slideToggle();
	});

	// Toggle Mobile sub-sub-menu
	$('header .mobile-menu .has-sub .menu-item').on('click', function() {
		$(this).parents('.has-sub').find('.sub-menu').slideToggle();
	});
	// 📄 หน้า Register Consent
	// const consentStep = document.querySelector('.consent-step')
	// if (consentStep) { 
	//   var exStaff = $('.input-row #exStaff', consentStep)
	//   var myID = $('.input-row #myId', consentStep)
	//   var isCheckedAll = false;

	//   myID.on('click', function () { 
	//     if (!isCheckedAll) {
	//       exStaff.prop('checked', true)
	//       isCheckedAll = true
	//     } else {
	//       exStaff.prop('checked', false)
	//       isCheckedAll = false
	//     }
	//   })
	// }

	// 📄 หน้า Portal
	// Initial Modal Consent startup
	var portalConsentModal = document.getElementById('portalConsentModal')
	if (portalConsentModal) {
		var portalConsentModalConfig = new bootstrap.Modal(portalConsentModal, {
			backdrop: 'static',
			keyboard: false
		});
		$(portalConsentModal).modal("show");
	}

	// 📄 หน้า Annoucement
	// Initial Modal Consent startup
	var consentModal = document.getElementById('consentModal')
	if (consentModal) {
		$(consentModal).modal("show");
	}
	// pill-button-wrapper
	// แสดงชื่อ Tab แบบ Mobile ในหน้า Announcement
	$.each($('.page-title'), function() {
		var currentPillTabText = $('.pill-button-wrapper .pill-button-group .active', this).text()
		var pillButtonToggle = $('.pill-button-wrapper .pill-button-current', this)
		var pillButtonListGroup = $('.pill-button-wrapper .pill-button-group', this)
		var displayCurrentTab = $('.pill-button-wrapper .pill-button-current span.text', this);
		displayCurrentTab.text(currentPillTabText)

		// Change display text
		$('.pill-button-wrapper .pill-button-group button').on('click', function() {
			var currentPillTabText = $(this).text()
			displayCurrentTab.text(currentPillTabText)
		})

		pillButtonToggle.on('click', function() {
			pillButtonListGroup.toggleClass('open')
		})
		pillButtonListGroup.on('click', function() {
			pillButtonListGroup.removeClass('open')
		})
	})

	// 📄 หน้า Inquire Fare 
	// ปุ่มเพิ่มแถวใน Tab Return
	var isInquireFare = $('.inquire-fare-segment-select')
	addReturnRow(isInquireFare)

	// Tax modal
	var taxModal = document.getElementById('taxModal')
	if (taxModal) {
		var taxModalItem = new bootstrap.Modal(taxModal, {})
		$('.inquire-fare-summary .see-all-tax').on('click', function(e) {
			e.preventDefault();
			taxModalItem.show();
		})
	}

	// 📄 หน้า My Trip
	// Date Picker
	// if ($(".datepicker")) {
	//   $(".datepicker").each(function (i, item) {
	//     $(item).datepicker({ dateFormat: 'dd/mm/yy' });
	//   })
	// }
	// ทำให้ Modal แสดงคำอธิบายเมื่อกดปุ่ม Information
	var explanationModal = document.getElementById('explanationModal') // My Trip
	if (explanationModal) {
		var explanation = new bootstrap.Modal(explanationModal, {})
		$('.my-trip-select-group .item-group .item button').on('click', function(e) {
			e.preventDefault();
			var text = $(this).parents('.item').find('.modal-body').html();
			$('#explanationModal .modal-content .modal-body').html(text)
			explanation.show();
		})
		explanationModal.addEventListener('hidden.bs.modal', event => {
			$('.modal-body .container', explanationModal).html(null)
		})
	}

	// 📄 หน้า My Trip Form
	// ปุ่มเพิ่มแถวใน Tab Return
	var isMyTripSelectSegment = $('.my-trip-select-segment')
	addReturnRow(isMyTripSelectSegment)

	// แสดง Modal Change Email.
	var changeEmailModal = document.getElementById('changeEmailModal');
	if (changeEmailModal) {
		var ChangeEmail = new bootstrap.Modal(changeEmailModal, {})
		$('.my-trip-contact-form .email-form button').on('click', function(e) {
			e.preventDefault();
			ChangeEmail.show();
		})
	}
	// แสดง Modal Seat detail
	var seatDetailModal = document.getElementById('seatDetailModal') // My Trip Form
	if (seatDetailModal) {
		var seat = new bootstrap.Modal(seatDetailModal, {})
		$('.my-trip-select-segment .type-select-container .flight-select .seat-detail-modal').on('click', function(e) {
			e.preventDefault();
			var text = $(this).parents('.flight-info-result-item').find('.seat-detail').html();
			$('#seatDetailModal .modal-content .modal-body').html(text)
			seat.show();
		})
		seatDetailModal.addEventListener('hidden.bs.modal', event => {
			$('.modal-body .container', seatDetailModal).html(null)
		})
	}
	// Toggle Entitled Tickets Remaining Name (Single Name)
	var singleSummaryCard = $('.my-trip-layout-with-summary .summary-card.single');
	if (singleSummaryCard) {
		$('.head .show-all', singleSummaryCard).click(function(e) {
			e.preventDefault();
			$(this).parents('.head').find('.name-list').slideToggle();
			$(this).toggleClass('open');
			if ($(this).hasClass('open')) {
				$(this).text('Hide All')
			} else {
				$(this).text('Show All')
			}
		})
	}

	// Toggle Entitled Tickets Remaining Name (Multiple Name)
	var multipleSummaryCard = $('.my-trip-layout-with-summary .summary-card.multiple');
	if (multipleSummaryCard) {
		$(multipleSummaryCard).find('.head').click(function(e) {
			e.preventDefault();
			$(this).parents('.detail.item').find('.body').slideToggle();
		})
	}

	// 📄 หน้า My Trip result
	var langaugeModal = document.getElementById('languageModal');
	if (langaugeModal) {
		var language = new bootstrap.Modal(langaugeModal, {})
		$('.my-trip-result .langauge-modal').on('click', function(e) {
			e.preventDefault();
			language.show();
		})
	}

	// 📄 หน้า Flight Information
	var seatModal = document.getElementById('seatDetailModal');
	if (seatModal) {
		var seat = new bootstrap.Modal(seatModal, {})
		$('.flight-info-search-result .flight-detail-container .seat-detail-modal').on('click', function(e) {
			e.preventDefault();
			var text = $(this).parents('.flight-info-result-item').find('.seat-detail').html();
			$('#seatDetailModal .modal-content .modal-body').html(text)
			seat.show();
		})
		seatModal.addEventListener('hidden.bs.modal', event => {
			$('.modal-body .container', seatModal).html(null)
		})
	}

	// 📄 หน้า Flight Change 
	var flightChangeModal = document.getElementById('flightChangeModal');
	if (flightChangeModal) {
		var flightChange = new bootstrap.Modal(flightChangeModal, {})
		$('.change-flight-table .table-wrapper .table-body .row .detail-modal-button').on('click', function(e) {
			e.preventDefault();

			// //data source
			const rowData = $(this).parents('.row').find('.detail-modal-body').html();

			// //modal-fill
			const fillBookingCode = $('.modal-body .container', flightChangeModal)

			fillBookingCode.html(rowData)

			flightChange.show();
		})
		flightChangeModal.addEventListener('hidden.bs.modal', event => {
			$('.modal-body .container', flightChangeModal).html(null)
		})
	}

	// 📄 หน้า Flight Change edit 
	var seatEditModal = document.getElementById('seatDetailModal');
	if (seatEditModal) {
		var seat = new bootstrap.Modal(seatEditModal, {})
		$('.change-flight-container .seat-detail-modal').on('click', function(e) {
			e.preventDefault();
			var text = $(this).parents('.flight-info-result-item').find('.seat-detail').html();
			$('#seatDetailModal .modal-content .modal-body').html(text)
			seat.show();
		})

		// Checkbox handler
		$('.row input[type="checkbox"]').on('change', function() {
			$(this).parents('.row-group').find('.flight-select').toggleClass('hidden')
		});

		seatEditModal.addEventListener('hidden.bs.modal', event => {
			$('.modal-body .container', seatEditModal).html(null)
		})
	}


	// 📄 หน้า Change Password
	var changePasswordPage = $('.profile-change-password-container');
	if (changePasswordPage) {
		$('button.show').click(function(e) {
			e.preventDefault();
			$(this).parents('.input-group').toggleClass('show')
			if ($(this).parents('.input-group').hasClass('show')) {
				$(this).parents('.input-group').find('input').attr("type", 'text')
			} else {
				$(this).parents('.input-group').find('input').attr("type", 'password')
			}
		})

		// validate field
		var newPassword = $('.new-password input')
		var validateNewPassword = $('.validate-new-password input')

		// validate case
		var passwordLength = $('.validate-group .password-length');
		var includeSpecialChar = $('.validate-group .include-special-char');
		var upperLowerCase = $('.validate-group .upper-lower-case');
		var includeNumber = $('.validate-group .include-number');
		var passwordMatch = $('.validate-group .password-match');

		var ispasswordLength = false;
		var isincludeSpecialChar = false;
		var isupperLowerCase = false;
		var isincludeNumber = false;
		var ispasswordMatch = false;


		$(newPassword).on('keyup', function(e) {
			e.preventDefault();
			// Password length > 10 characters
			var inputVal = $(this).val();

			if (inputVal.length >= 10) {
				$(passwordLength).addClass('pass')
				ispasswordLength = true
			} else {
				$(passwordLength).removeClass('pass')
				ispasswordLength = false
			}

			// Include special characters
			var specialCharList = /[!@#$%^&*()-+=\[\]{}\\|;:'",.\/<>?_~]/;
			var hasSpecialChar = specialCharList.test(inputVal);
			if (hasSpecialChar) {
				$(includeSpecialChar).addClass('pass')
				isincludeSpecialChar = true
			} else {
				$(includeSpecialChar).removeClass('pass')
				isincludeSpecialChar = false
			}

			// Include uppercase and lowercase

			var hasUppercase = /[A-Z]/.test(inputVal);
			var hasLowercase = /[a-z]/.test(inputVal);
			if (hasLowercase && hasUppercase) {
				$(upperLowerCase).addClass('pass')
				isupperLowerCase = true
			} else {
				$(upperLowerCase).removeClass('pass')
				isupperLowerCase = false
			}

			// Include numbers 0-9
			var hasNumber = /[0-9]/.test(inputVal);
			if (hasNumber) {
				$(includeNumber).addClass('pass');
				isincludeNumber = true
			} else {
				$(includeNumber).removeClass('pass');
				isincludeNumber = false
			}

			// Password and confirm password must match.
			if (newPassword.val() === validateNewPassword.val() && sword.val().length === validateNewPassword.val().length) {
				$(passwordMatch).addClass('pass')
				ispasswordMatch = true
			} else {
				$(passwordMatch).removeClass('pass')
				ispasswordMatch = false
			}

			allValidate()
		})
		$(validateNewPassword).on('keyup', function(e) {
			if (newPassword.val() === validateNewPassword.val()) {
				$(passwordMatch).addClass('pass')
				ispasswordMatch = true
			} else {
				$(passwordMatch).removeClass('pass')
				ispasswordMatch = false
			}

			allValidate()
		})
		function allValidate() {
			if (ispasswordLength && isincludeSpecialChar && isupperLowerCase && isincludeNumber && ispasswordMatch) {
				$('.button-row .submit-button').attr("disabled", false)
			} else {
				$('.button-row .submit-button').attr("disabled", true)
			}
		}
	}


	// 📄 หน้า Register => Selected Child
	var selectedChildModal = document.getElementById('selectedChildModal');
	if (selectedChildModal) {
		var selected = new bootstrap.Modal(selectedChildModal, {})
		$('.select-child-container .button-row .show-modal').on('click', function(e) {
			e.preventDefault();
			selected.show();
		})
	}


	// 📄 หน้า Service Cargo Modal
	var serviceModal = document.getElementById('serviceCargoEditModal');
	if (serviceModal) {
		var service = new bootstrap.Modal(serviceModal, {})
		$('.service-cargo-container .table-wrapper .modal-btn').on('click', function(e) {
			e.preventDefault();
			service.show();
		})
	}

	// 📄 หน้า Register Companion Modal
	var registerConsentModal = document.getElementById('companionRegistrationConsent');
	if (registerConsentModal) {
		var companionSonsent = new bootstrap.Modal(registerConsentModal, {})
		companionSonsent.show();

		// var inputItem = $('#companionRegistrationConsent .radio-group input')
		// if (inputItem[0].checked == false && inputItem[1].checked == false) { 
		//   companionSonsent.show();
		// }
		// $('#companionRegistrationConsent .radio-group input').on('change', function () {
		//   if ($(this).is(':checked')) { 
		//     $('.button-row .submit-button').attr("disabled", false)
		//   }
		// })
	}

	// 📄 หน้า Register Companion - No Consent
	var noConsent = $('.register-companion-no-consent')
	if (noConsent && registerConsentModal) {
		var noConsentModal = new bootstrap.Modal(registerConsentModal, {})
		$('.button-row', noConsent).on('click', function(e) {
			noConsentModal.show()
		})
	}

	var editConsentButton = $('.edit-consent')
	if (editConsentButton && registerConsentModal) {
		var noConsentModal = new bootstrap.Modal(registerConsentModal, {})
		editConsentButton.on('click', function(e) {
			noConsentModal.show()
		})
	}

	var confirmCompanionRegisterModal = document.getElementById('confirmConpamionRegisterModal');
	if (confirmCompanionRegisterModal) {
		var confirmCompanionRegister = new bootstrap.Modal(confirmCompanionRegisterModal, {})
		$('.register-companion-form .form-container .button-row .submit-button').on('click', function(e) {
			e.preventDefault();
			confirmCompanionRegister.show()
		})
	}

	var detailModal = document.getElementById('detailModal');
	if (detailModal) {
		$('.detail-section .detail-group .desc', detailModal).on('click', function(e) {
			e.preventDefault();
			copyTextToClipboard($(this).text())
			$('.copy-notice', detailModal).fadeIn();
			setTimeout(function() { $('.copy-notice', detailModal).fadeOut(300); }, 100)
		})

		$('.detail-table .table-body .row div', detailModal).on('click', function(e) {
			e.preventDefault();
			copyTextToClipboard($(this).text())
			$('.copy-notice', detailModal).fadeIn();
			setTimeout(function() { $('.copy-notice', detailModal).fadeOut(300); }, 100)
		})
	}

	// 📄 หน้า register-myidtravel-report-table
	var registerMyIDtravel = $('.register-myidtravel-report-table')
	$('.table-head .checkbox input:checkbox', registerMyIDtravel).on('change', function() {
		$(this).parents('.table-container').find('.table-body .checkbox input:checkbox').prop('checked', $(this).prop('checked'))
	})
	$('.table-body .checkbox input:checkbox', registerMyIDtravel).on('change', function() {
		$(this).parents('.table-container').find('.table-head .checkbox input:checkbox').prop('checked', false)
	})
	$('input[type="checkbox"]', registerMyIDtravel).change(function() {
		var bodyChecked = $('.table-body input[type="checkbox"]:checked', registerMyIDtravel);
		$('#confirmSendEmail .number').text(bodyChecked.length)
		$('.send-mail-button-row button span').text(bodyChecked.length)
		if (bodyChecked.length === 0) {
			$('.send-mail-button-row', registerMyIDtravel).removeClass('show')
		} else {
			$('.send-mail-button-row', registerMyIDtravel).addClass('show')
		}
	});

	// 📄 หน้า Settings Master Data Special ID Edit
	var settingMasterDataSpecialConditionEdit = $('.master-data-special-condition.edit')
	$('.table-head .checkbox input:checkbox', settingMasterDataSpecialConditionEdit).on('change', function() {
		$(this).parents('.table-container').find('.table-body .checkbox input:checkbox').prop('checked', $(this).prop('checked'))
	})
	$('.table-body .checkbox input:checkbox', settingMasterDataSpecialConditionEdit).on('change', function() {
		$(this).parents('.table-container').find('.table-head .checkbox input:checkbox').prop('checked', false)
	})

	// หน้า Settings Master Data Ticket Remaining
	var settingMasterDataTicketRemaining = $('.master-data-container.ticket.ticket-remaining')
	$('.table-wrapper', settingMasterDataTicketRemaining).each(function() {
		var table = $(this)
		$('.table-epic .action .edit-btn', this).click(function(e) {
			$(table).removeClass('view');
			$(table).addClass('editing');
		})
		$('.table-epic .action .cancel-btn', this).click(function(e) {
			$(table).addClass('view');
			$(table).removeClass('editing');
		})
	})

	// 📄 หน้า master-data-ticket-requisition
	var isMyTripSelectSegment = $('.master-data-container.ticket-requisition')
	// addReturnRow(isMyTripSelectSegment)

	// 📄 extraSearchInput
	var extraSearchInput = $('.extra-search-input')
	$('.show-all button', extraSearchInput).click(function() {
		$(extraSearchInput).toggleClass('show')
		if ($(extraSearchInput).hasClass('show')) {
			$(this).text('Hide')
		} else {
			$(this).text('Show all filters')
		}
	})

	// utility
	// Input Uppercase
	$('.input-uppercase').on('keyup', function() {
		$(this).val($(this).val().toUpperCase())
	})
	$('.select-2').each(function() {
		$(this).select2();
	});

	$('.multiple-select-two-lane').multiSelect()


	const redirectPage = document.querySelectorAll('.my-id-travel-redirect')
	if (redirectPage.length > 0) {
		const dataRedirect = redirectPage[0].getAttribute('data-redirect');
		const second = redirectPage[0].getAttribute('data-second');
		const loading = redirectPage[0].querySelector('.loading');

		const messages = ['Please wait.', 'Please wait..', 'Please wait...'];

		let index = 0;

		setInterval(() => {
			loading.textContent = messages[index];
			index = (index + 1) % messages.length;
		}, 500);

		setTimeout(function() {
			window.location.href = dataRedirect
		}, second * 1000)
	}
})


// Helper Function
// Helper Function
function removeOriginDestinationRow(e) {
	e.preventDefault();
	var item = $(this).parents('.input-group-row')
	$(item).remove()
}

function addReturnRow(location) {
	var baseRow = $('.input-group-row', location)[$('.input-group-row').length - 1];
	var baseClone = $(baseRow).clone(true)
	baseClone.removeClass('no-button')
	$('.select-2', location).select2();

	$('.add-row-button .button', location).click(function() {
		var cloning = baseClone.clone(true)
		var remove = $(cloning).find('.remove-button .button')
		remove.click(removeOriginDestinationRow)
		var target = $(this).parents('.location-select').find('.input-group-dynamic-row-container')
		$(cloning).appendTo(target);
		$('.select-2', location).select2();
	})

}

function isChecked(element) {
	return $(element).is(':checked');
}

async function copyTextToClipboard(text) {
	await navigator.clipboard.writeText(text);
}
function handleGetRetrievePNR(html){
	$('#container-ticket-number-detail').html(html);
	$('#ticket-number-detail').modal('show');
}
function getDatePlus3Months() {
    const currentDate = new Date();
    const originalDay = currentDate.getDate();
    const originalMonth = currentDate.getMonth();
    const originalYear = currentDate.getFullYear();

    // สร้างวันที่เริ่มต้นโดยตั้งวันที่เป็น 1 เพื่อป้องกันการข้ามเดือน
    const tempDate = new Date(originalYear, originalMonth + 3, 1);

    // หา "วันสุดท้ายของเดือนเป้าหมาย"
    const lastDayOfTargetMonth = new Date(tempDate.getFullYear(), tempDate.getMonth() + 1, 0).getDate();

    // เอาวันที่น้อยสุดระหว่างวันที่เดิมกับวันสุดท้ายของเดือนเป้าหมาย
    const targetDay = Math.min(originalDay, lastDayOfTargetMonth);

    // ตั้งวันที่ให้ตรง
    tempDate.setDate(targetDay);

    const formattedDay = String(tempDate.getDate()).padStart(2, "0");
    const formattedMonth = String(tempDate.getMonth() + 1).padStart(2, "0");
    const formattedYear = tempDate.getFullYear();

    return `${formattedDay}/${formattedMonth}/${formattedYear}`;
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
