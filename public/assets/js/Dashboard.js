function default_value(id, id_refund, filterType, filterTypeRefund, filterMonth) {
    if (filterMonth && filterMonth !== "null") {
        console.log('filterMonth', filterMonth);
        let selectElement = document.getElementById("filter-month");
        if (selectElement) {
            selectElement.setAttribute('data-set', 'true');
            selectElement.value = filterMonth;
            selectElement.dispatchEvent(new Event('change', { bubbles: true, cancelable: true }));
            selectElement.setAttribute('data-set', 'false');
        }
		document.getElementById("filter-month-currentThisButtonRefund").value=id_refund
		document.getElementById("filter-month-currentTypeRefund").value=filterTypeRefund
		
		
		document.getElementById("filter-month-currentThisButton").value=id
		document.getElementById("filter-month-currentType").value=filterType
    }

    if (id && id !== "") {
        const button = document.getElementById(id);
        if (button) {
            button.classList.add('active');
            document.getElementById("current-this-button").value = id;
        }
    }

    if (id_refund && id_refund !== "") {
        const button = document.getElementById(id_refund);
        if (button) {
            button.classList.add('active');
            document.getElementById("current-this-button-refund").value = id_refund;
        }
    }

    if (filterType && filterType !== "") {
        document.getElementById("current-type").value = filterType;
		document.getElementById("current-filter-month").value = filterMonth;
    }

    if (filterTypeRefund && filterTypeRefund !== "") {
        document.getElementById("current-type-refund").value = filterTypeRefund;
		document.getElementById("current-filter-month-refund").value = filterMonth;
    }
}

function submitFormIfNotSet() {
	//onLoading()
	let selectElement = document.getElementById('filter-month');
	if (selectElement.getAttribute('data-set') === 'false') {
		document.getElementById('filter-month-form').submit();
	}
}
function setActive(button, filter,id) {
	// Get all buttons in the tab row
	const buttons = document.querySelectorAll('.tab-row button');

	// Remove 'active' class from all buttons
	buttons.forEach(btn => btn.classList.remove('active'));

	// Add 'active' class to the clicked button
	button.classList.add('active');
	document.getElementById("filter-type").value = filter;
	document.getElementById("this-button").value = id;
	document.getElementById("form-ticket-filter").submit();
}
function setActiveRefund(button, filter,id) {
	
	console.log('setActiveRefund',filter)
	// Get all buttons in the tab row
	const buttons = document.querySelectorAll('.tab-row button');

	// Remove 'active' class from all buttons
	buttons.forEach(btn => btn.classList.remove('active'));

	// Add 'active' class to the clicked button
	button.classList.add('active');
	
	document.getElementById("filter-type-refund").value = filter;
	document.getElementById("this-button-refund").value = id;
	document.getElementById("form-refund-filter").submit();
}


// Pie Chart

Chart.register(ChartDataLabels);
$(document).ready(function() {
    const total = pieChartData[0].data.reduce((acc, value) => acc + value, 0);
    const percentageData = pieChartData[0].data.map(value => {
        return (value / total * 100).toFixed(2);
    });
    pieChartData[0].data = percentageData;

    const chartTicketUseData = {
        datasets: pieChartData
    };

    (async function() {
        const chartTicketUse = new Chart(
            document.getElementById("chart-ticket-use"),
            {
                type: "pie",
                data: chartTicketUseData,
                options: {
                    plugins: {
                        datalabels: {
                            color: "white",
                            padding: 6,
                            font: {
                                weight: "bold",
                                size: "12",
                            },
                            formatter: (value, context) => {
                                return `${value} %`;  // Display percentage
                            },
                        },
                        tooltip: {
                            enabled: false,
                        },
                    },
                },
            }
        );
    })();
});

Chart.register(ChartDataLabels);


//bar chart
$(document).ready(function() {
	console.log('chartData',chartData)
	const ticketIssuanceChart = {
	    labels: (currentMonth || []).splice(0, (currentMonth || []).length).map((month) => month),
	    datasets: chartData
	};
	(async function() {
		const chartTicketIssuance = new Chart(
			document.getElementById("chart-ticket-issuance"),
			{
				type: "bar",
				data: ticketIssuanceChart,
				options: {
					maintainAspectRatio: false,
					responsive: true,
					layout: {
						padding: {
							top: 20,
						},
					},
					plugins: {
						legend: {
							position: "bottom",
						},

						datalabels: {
							color: "#4F4F4F",
							anchor: "end",
							align: "top",
							font: {
								size: "10",
							},
							formatter: (value, context) => {
								// return value / 1000 + "m";
								return value;
							},
						},
						tooltip: {
							enabled: false,
						},
					},
				},
			}
		);
	})();
});

Chart.register(ChartDataLabels);





// Line Chart

/*[
			{
				label: "2023",
				data: [3500, 7100, 12000, 4000, 4500, 8500],
				backgroundColor: ["#6F5B90"],
				borderColor: "#6F5B90",
			},
			{
				label: "2022",
				data: [7100, 12000, 4000, 3500, 3500, 4500],
				backgroundColor: ["#C6007E"],
				borderColor: "#C6007E",
			},
			{
				label: "2021",
				data: [7100, 12000, 8000, 3500, 1500, 3500],
				backgroundColor: ["#F7D002"],
				borderColor: "#F7D002",
			},
		],*/

$(document).ready(function() {
	const ticketRefundChart = {
		labels: currentLabel,
		datasets: chartDataRefund
	};

	(async function() {
		const chartTicketIssuance = new Chart(
			document.getElementById("chart-refund-statistics"),
			{
				type: "line",
				data: ticketRefundChart,
				options: {
					maintainAspectRatio: false,
					responsive: true,
					layout: {
						padding: {
							top: 20,
						},
					},
					plugins: {
						legend: {
							position: "bottom",
						},

						datalabels: {
							color: "#4F4F4F",
							anchor: "end",
							align: "top",
							font: {
								size: "7",
							},
							formatter: (value, context) => {
								// return value / 1000 + "m";
								return value / 1000;
							},
						},
						tooltip: {
							enabled: false,
						},
					},
				},
			}
		);
	})();
});


