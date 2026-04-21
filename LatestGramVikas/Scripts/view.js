var basePath = $('#hfBasePath').val();
var fullDate = new Date();
var UserName = 'Exported By-' + $('#UserName').html() + ' On ' + fullDate;




function renderPartials(id, url, renderLocation, bookingType) {

    $.ajax({
        type: "GET",
        url: basePath + url,
        data: { id: id, bookingType: bookingType },
        contentType: 'application/html; charset=utf-8',
        async: false,
        success: function (dataset) {

            $('#' + renderLocation).html(dataset);

        }
    });
}


function printBillAfterSave(id) {
    var obj = new Object();
    obj.bookingMasterID = id;
    var url = "/View/getBillDetailAfterSave";
    renderPartials(id, url, 'bill', '');
    printDiv('bill');
    $('#txtItemName').focus();

}
function viewBill(id) {
    var obj = new Object();
    obj.bookingMasterID = id;
    var url = "/View/getBillforView";
    renderPartials(id, url, 'viewbill', '');
}



function printDiv(divName) {


    var divToPrint = document.getElementById(divName);

    var newWin = window.open('', 'Print-Window');

    newWin.document.open();

    newWin.document.write('<html><body onload="window.print();window.close();">' + divToPrint.innerHTML + '</body></html>');

    newWin.document.close();

    setTimeout(function () { newWin.close(); }, 200000);

}


