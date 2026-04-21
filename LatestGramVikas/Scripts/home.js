var basePath = $('#hfBasePath').val();
var fullDate = new Date();
var twoDigitMonth = ((fullDate.getMonth().length + 1) === 1) ? (fullDate.getMonth() + 1) : '0' + (fullDate.getMonth() + 1);
var currentDate = fullDate.getDate() + "/" + twoDigitMonth + "/" + fullDate.getFullYear();

var UserName = 'Exported By-' + $('#UserName').html() + ' On ' + fullDate;


$('input[name=date-range-picker]').daterangepicker({
    'applyClass': 'btn-sm btn-success',
    'cancelClass': 'btn-sm btn-default',
    locale: {
        applyLabel: 'Apply',
        cancelLabel: 'Cancel',
    }
})
    .prev().on(ace.click_event, function () {
        $(this).next().focus();
    });



function checkOutlet() {
    var obj = {};
    
    obj.optMode = "checkOutlet";
    var url = "/Home/checkOutlet";
    renderPartials(obj, url, 'isHasOutlet');
}

function getDashboard() {

    var obj = new Object();
   
    obj.joiningOfficeId = $('#joiningOfficeId').val();
    obj.retirementOfficeId = $('#retirementOfficeId').val();
    obj.optMode = "getDashboard";
    var url = "/Home/getEmployeeTypeWise";
    renderPartials(obj, url, 'divDashboard');
}


function getSale() {

    var obj = new Object();
    obj.outletId = $('#outletId').val();
    obj.isTaxable = $('#isTaxable').is(":checked");
    if ($('#fromDate').val() === '') {
        obj.fromDate = currentDate;
    }
    else {
        obj.fromDate = $('#fromDate').val();
    }
    if ($('#toDate').val() === '') {
        obj.toDate = currentDate;
    }
    else {
        obj.toDate = $('#toDate').val();
    }
    obj.id = 0;
    obj.fromDate = ddmmToMMdd(obj.fromDate);
    obj.toDate = ddmmToMMdd(obj.toDate);
    obj.optMode = "toalSaleAnalytics";
    var url = "/Home/getSale";
    renderPartials(obj, url,'divSale');
}

function getBills() {

   
    var obj = new Object();

    obj.isTaxable = $('#isTaxable').is(":checked");
    obj.outletId = $('#outletId').val();
    if ($('#fromDate').val() === '') {
        obj.fromDate = currentDate;
    }
    else {
        obj.fromDate = $('#fromDate').val();
    }
    if ($('#toDate').val() === '') {
        obj.toDate = currentDate.addDays(7);
    }
    else {
        obj.toDate = $('#toDate').val();
    }
   
    if (obj.fromDate == obj.toDate) {
        var someDate = new Date(ddmmToMMdd($('#fromDate').val()));
        var days=7; // Days you want to subtract
        var date = someDate;
        var last = new Date(date.getTime() - (days * 24 * 60 * 60 * 1000));
        var day = ("0" + (last.getDate())).slice(-2);
        var month = ("0" + (last.getMonth() + 1)).slice(-2);
        var year = last.getFullYear();
        var newdate = day + "/" + month + "/" + year;
        obj.fromDate = newdate;
    }
    obj.id = 0;
    obj.fromDate = ddmmToMMdd(obj.fromDate);
    obj.toDate = ddmmToMMdd(obj.toDate);
    obj.optMode = "dayWiseAnalytics";
    var url = "/Home/getBills";
    renderPartials(obj, url,'divBill');
}

function getPaymentModeWise() {

    
    
    var obj = new Object();

    obj.isTaxable = $('#isTaxable').is(":checked");
    obj.outletId = $('#outletId').val();
    if ($('#fromDate').val() === '') {
        obj.fromDate = currentDate;
    }
    else {
        obj.fromDate =  $('#fromDate').val();
    }
    if ($('#toDate').val() === '') {
        obj.toDate = currentDate;
    }
    else {
        obj.toDate = $('#toDate').val();
    }
    obj.id = 0;
    obj.fromDate = ddmmToMMdd(obj.fromDate);
    obj.toDate = ddmmToMMdd(obj.toDate);
    obj.optMode = "PaymentWiseSaleAnalytics";
    var url = "/Home/getPaymentModeWise";
    
    renderPartials(obj, url, 'divPaymentModeWise');
   
}

function getUserWise() {

   
    var obj = new Object();
    obj.isTaxable = $('#isTaxable').is(":checked");
    obj.createdBy = $('#createdBy').val();
    obj.outletId = $('#outletId').val();
    if ($('#fromDate').val() === '') {
        obj.fromDate = currentDate;
    }
    else {
        obj.fromDate = $('#fromDate').val();
    }
    if ($('#toDate').val() === '') {
        obj.toDate = currentDate;
    }
    else {
        obj.toDate = $('#toDate').val();
    }
    obj.id = 0;
    obj.fromDate = ddmmToMMdd(obj.fromDate);
    obj.toDate = ddmmToMMdd(obj.toDate);
    obj.optMode = "UserWiseSaleAnalytics";
    var url = "/Home/getUserWise";
    renderPartials(obj, url, 'divUserWise');
}

function getOutletWise() {


    var obj = new Object();
    obj.isTaxable = $('#isTaxable').is(":checked");
    obj.createdBy = $('#createdBy').val();   
    if ($('#fromDate').val() === '') {
        obj.fromDate = currentDate;
    }
    else {
        obj.fromDate = $('#fromDate').val();
    }
    if ($('#toDate').val() === '') {
        obj.toDate = currentDate;
    }
    else {
        obj.toDate = $('#toDate').val();
    }
    obj.id = 0;
    obj.fromDate = ddmmToMMdd(obj.fromDate);
    obj.toDate = ddmmToMMdd(obj.toDate);
    obj.optMode = "outletWiseAnalytics";
    var url = "/Home/getOutletWiseSale";
    renderPartials(obj, url, 'outletWisesale');
}

function getCategoryWise() {


    var obj = new Object();
    obj.isTaxable = $('#isTaxable').is(":checked");
    obj.outletId = $('#outletId').val();
    obj.createdBy = $('#createdBy').val();
    if ($('#fromDate').val() === '') {
        obj.fromDate = currentDate;
    }
    else {
        obj.fromDate = $('#fromDate').val();
    }
    if ($('#toDate').val() === '') {
        obj.toDate = currentDate;
    }
    else {
        obj.toDate = $('#toDate').val();
    }
    obj.id = 0;
    obj.fromDate = ddmmToMMdd(obj.fromDate);
    obj.toDate = ddmmToMMdd(obj.toDate);
    obj.optMode = "categoryWisePercentageDB";
    var url = "/Home/getCategoryWiseSale";
    renderPartials(obj, url, 'CategoryWiseSale');
}

function renderPartials(obj, url, renderLocation) {

    $.ajax({
        type: "GET",
        url: basePath + url,
        data: { joiningOfficeId: obj.joiningOfficeId, retirementOfficeId: obj.retirementOfficeId },
        contentType: 'application/html; charset=utf-8',
        async: false,
        success: function (dataset) {
            $('#' + renderLocation).html(dataset);

        }
    });
}

function selectData(obj, urll) {

    $.ajax({
        type: "POST",
        url: basePath + urll,
        contentType: 'application/json; charset=utf-8',
        // dataType: "json",
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindDataTableWithData('',UserName,0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30], [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16.17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31]);

        }
    });
}
