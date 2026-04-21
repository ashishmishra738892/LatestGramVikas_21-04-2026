var basePath = $('#hfBasePath').val();
var fullDate = new Date();
var UserName = 'Exported By-' + $('#UserName').html() + ' On ' + fullDate;


function showPopup(id, showOrHide) {


    $('#hfKotID').val(id);
    if (showOrHide == 'Show') {
        $('#btnModel').click();
    }
    else {
        swal({
            title: "Are you sure?",
            text: "Are you sure you want to delete kot?",
            type: "warning",
            showCancelButton: true, 
            confirmButtonColor: "#DD6B55",
            confirmButtonText: "Yes, Remove it!",
            cancelButtonText: "No, cancel !",
            closeOnConfirm: false,
            closeOnCancel: false
        },
            function (isConfirm) {
                if (isConfirm) {

                    var obj = new Object();
                    obj.bookingMasterID = $('#bookingMasterID').val();
                    obj.bookingDetailID = $('#hfKotID').val();
                    obj.deleteDescription = 'Deleted before kot';
                    obj.optMode = "deleteKotItem";
                    var url = "/Transaction/AddItem";
                    billingSave(obj, url);
                    getTakeaway();
                  //  getFoodKot($('#bookingMasterID').val());
                  //  getBookingDetails($('#bookingMasterID').val());
                   // getTaxDetails($('#bookingMasterID').val());
                   // getAgentId();

                    swal("Deleted!", "Your Kot has been deleted", "success");
                }
                else {
                    $('#deleteDescription').val('');
                    $('#hfKotID').val(-1);
                    swal("Cancelled", "Kot deletion has been cancelled have cancelled :)", "error");
                }
            });

    }
}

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

function getCustomerTakeAway() {
    var bookingType = $('#bookingType').val();

    renderPartials($('#IdentityID').val(), "/Transaction/getCustomerTakeAway", 'divCustomer', bookingType);
}

function markAsNonConsume(id) {
    var obj = new Object();
    obj.optMode = "markAsNonConsume";
    obj.bookingMasterID = id;
    obj.nonConsumableRemark = $('#nonConsumableRemark').val();
    var url = "/Transaction/AddItem";

    swal({
        title: "Are you sure?",
        text: "Are you sure you want to Re-Add Invrntory of this Item the record?",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "Yes, Mark it As Non Consumable!",
        cancelButtonText: "No, cancel plz!",
        closeOnConfirm: false,
        closeOnCancel: false
    },
        function (isConfirm) {
            if (isConfirm) {
                billingSave(obj,url);

            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });


}

function updateDayEndDate() {
    var obj = new Object();
    obj.optMode = "updateDayEndDate";
    obj.outletId = $('#outletId').val();
    obj.dayEndDate = ddmmToMMdd($('#dayEndDate').val()).replace('-', '/').replace('-', '/');
    var url = "/Transaction/dayEnd";
    billingSave(obj, url);
    getDayend();
}


function deleteStockTake() {
    var obj = new Object();
    obj.optMode = "deleteStockTake";
    obj.outletId = $('#outletId').val();
    obj.dayEndDate = ddmmToMMdd($('#dayEndDate').val()).replace('-', '/').replace('-', '/');
    var url = "/Transaction/dayEnd";
    billingSave(obj, url);
    
}

function getAgentId() {
    var bookingType = $('#bookingType').val();
    renderPartials($('#bookingMasterID').val(), "/Transaction/getAgentId", 'divAgent', bookingType);
}

function getTakeaway() {
    var bookingType = $('#bookingType').val();
   
    renderPartials($('#bookingMasterID').val(), "/Transaction/getTakeaway", 'divtakeaway', bookingType);
}

function getDeliveryTakeAway() {
    var bookingType = $('#bookingType').val();
    renderPartials($('#bookingMasterID').val(), "/Transaction/getCustomerDelivery", 'divCustomer', bookingType);
}

function getCustomerTable() {
    var bookingType = $('#bookingType').val();
    renderPartials($('#bookingMasterID').val(), "/Transaction/getCustomerTables", 'divCustomer', bookingType);
}

function getCustomerDetails() {


    var bookingType = $('#bookingType').val();
    var number = $('#mobile').val();
    $('#hfMobile').val(number);
    renderPartials($('#mobile').val(), "/Transaction/getCustomerDetails", 'divCustomer', bookingType);
    if ($('#customerId').val() >= 1) {
        $('#customerId').val($('#customerId').val());
        $('#mobile').val(number);
        $('#txtItemName').focus();
    } else {
        $('#mobile').val(number);
        showMessage('This is New Customer|2');
        $('#name').focus();
    }
}

function getFoodKot(id) {
    var bookingType = $('#bookingType').val();

    renderPartials($('#bookingMasterID').val(), "/Transaction/getKotDetails", 'tbCart', bookingType);

  //  getKotUsingMus(id, bookingType);

    

}

function reset() {
    $('#IdentityIDOld').val($('#IdentityID').val());
    $('#bookingMasterID').val(-1);
    $('#BillTo').val('');
    $('#agentId').val(-1);
    $('#nonChargableRemark').val('');    
    $("#IsNonChargable").prop("checked", false);
    $('#ncId').val(-1);
    var bookingType = $('#bookingType').val();
    if ($('#bookingType').val() === "TakeAway") {

        renderPartials(-1, "/Transaction/getCustomerTakeAway", 'divCustomer', bookingType);
    }
    if ($('#bookingType').val() === "Delivery") {

        renderPartials(-1, "/Transaction/getCustomerDelivery", 'divCustomer', bookingType);
    }
    if ($('#bookingType').val() === "Table") {

        renderPartials(-1, "/Transaction/getCustomerTables", 'divCustomer', bookingType);
    }
    getTakeaway();
    $('#bill').empty();
    if ($('#bookingType').val() === "Table") {

        $('#IdentityID').val($('#IdentityIDOld').val());
    }
   

}

function calculateTotal() {

    ($('#txtTotal').val((parseFloat($('#txtPrice').val()) * parseFloat($('#txtQty').val()))));
}

function getBookingDetails(id) {
    
    var bookingType = $('#bookingType').val();
    renderPartials($('#bookingMasterID').val(), "/Transaction/getBookingDetails", 'divBooking', bookingType);
    //getBookingDetailUsingMus();
    checkConditionBookingDetails();
}

function checkConditionBookingDetails()
{
    
    var c = 0;
    $("#iframe1 tr").each(function () {
        var val1 = $(this).find('td').eq(3).text();
        var val4 = $(this).find('td').eq(1).find(' [type=hidden]').attr('id');
        
        if (val1.indexOf('Deleted') != -1) {
            if (typeof val4 !== 'undefined') {
                if ($('#' + val4).val() == "1") {
                    c = c + 1;
                }
            }

        }
       


    });
    
    var ifNonPrinteKot = 0;
    var ifprinted = 0;
    $("#iframe1 tbody tr").each(function () {

        var val2 = $(this).find('td').eq(1).find(' [type=hidden]').attr('id');
        var val3 = $(this).find('td').eq(3).find('[type=hidden]').attr('id'); //val 1
        if (typeof val2 !== 'undefined') {
            if ($('#' + val2).val() == "1") {
                ifNonPrinteKot = ifNonPrinteKot + 1;
            }
        }

        if (typeof val3 !== 'undefined') {
            if ($('#' + val3).val() == "1") {
                ifprinted = ifprinted + 1;
            }
        }

    });

    if (c > 0) {
        $('#reprintKotDiv').css('display', 'block');
        $('#printKotDiv').css('display', 'none');
    }
    else {
        $('#reprintKotDiv').css('display', 'none');
        $('#printKotDiv').css('display', 'block');
    }

    if (ifprinted > 0) {
        if (ifNonPrinteKot > 0) {
            $("#divBooking").find("input,textarea,select").attr("disabled", "disabled");
            $('#buttonprintBill').css("display", "none");
            $('#buttonEBill').css("display", "none");
            $('#btnKOT').css("display", "");
            $('#buttonSettleBill').css("display", "none");
            //  $('#buttonresetTable').css("display", "none");
            $('#buttonsaveOrder').css("display", "none");

        }
        else {
            $('#divBooking').find("input,textarea,select").attr("disabled", false);

            $('#buttonprintBill').css("display", "block");
            $('#buttonEBill').css("display", "block");
            $('#btnKOT').css("display", "none");
            $('#buttonSettleBill').css("display", "");
            //   $('#buttonresetTable').css("display", "block");
            $('#buttonsaveOrder').css("display", "block");


        }
    }
    else {
        $("#divBooking").find("input,textarea,select").attr("disabled", "disabled");
        $('#buttonprintBill').css("display", "none");
        $('#buttonEBill').css("display", "none");
        $('#btnKOT').css("display", "");
        $('#buttonSettleBill').css("display", "none");
        // $('#buttonresetTable').css("display", "none");
        $('#buttonsaveOrder').css("display", "none");


    }
    if ($('#isPinMatched').val() === 'False') {
        $('#buttonprintBill').css("display", "none");
        $('#buttonEBill').css("display", "none");
        $('#buttonSettleBill').css("display", "none");

        $('#buttonsaveOrder').css("display", "none");

    }


   
    var iframe1rowCount = parseFloat($('#txtGrandTotal').val()); // $('#iframe1 tbody tr').length;
    if (iframe1rowCount > 0) {
        $('#agentId').prop("disabled", true);
    } else {

        $('#agentId').prop("disabled", false);
    }
}

function getDiscountSettlementBookingDetails(id,bookingType) {    
    renderPartials(id, "/Transaction/getBookingDetailsForDiscountModify", 'divRenderDiscount', bookingType);
    
}

function getTaxDetails(id) {
    var bookingType = $('#bookingType').val();
    renderPartials($('#bookingMasterID').val(), "/Transaction/getTaxDetails", 'tbTaxDetail', bookingType);
}

function calculateDiscountInRs() {
    var obj = new Object();
    obj.optMode = 'calculateDiscount';
    obj.bookingMasterID = $('#bookingMasterID').val();
    obj.Discount = $('#txtDiscountRs').val();
    obj.DiscountPer = 0;
    obj.AmountPaid = $('#txtRecievedAmount').val();
    var url = "/Transaction/AddItem";
    billingSave(obj, url);
    getBookingDetails($('#bookingMasterID').val());
    getTaxDetails($('#bookingMasterID').val());

}

function calculateDiscountInPer() {
    
    var obj = new Object();
    var url = "";
    obj.bookingMasterID = $('#bookingMasterID').val();
    obj.Discount = 0;
    obj.DiscountPer = $('#txtDiscountPercentage').val();
    obj.AmountPaid = $('#txtRecievedAmount').val();    
   
    if (parseFloat($('#txtDiscountPercentage').val()) > parseFloat($('#discountPercentage').val()))
    {
        obj.optMode = 'getDiscountPin';
        url = "/Transaction/sendMsg";
       
    }
    else {
        obj.optMode = 'calculateDiscount';
        url = "/Transaction/AddItem";
    
    }
    billingSave(obj, url);
    getBookingDetails($('#bookingMasterID').val());
    getTaxDetails($('#bookingMasterID').val());
    if (parseFloat($('#txtDiscountPercentage').val()) > parseFloat($('#discountPercentage').val())) {
       
        $('#buttonprintBill').css("display", "none");
        $('#buttonEBill').css("display", "none");
        $('#buttonSettleBill').css("display", "none");
        $('#buttonsaveOrder').css("display", "none");
        $('#divDiscountPin').css("display", "block");
    }
    else {
     
        $('#buttonprintBill').css("display", "block");
        $('#buttonEBill').css("display", "block");
        $('#buttonSettleBill').css("display", "");
        $('#buttonsaveOrder').css("display", "block");
        $('#divDiscountPin').css("display", "none");
    }

}

function calculateDiscountInPerforModify() {
    if ($('#disRemark').val().trim() == "")
    {
        showMessage("Please Enter Discount Remark First");
        $('#txtDiscountPercentage').val("0")
    }
    else{
    var obj = new Object();
    var url = "";
    obj.bookingMasterID = $('#bookingMasterID').val();
    obj.Discount = 0;
    obj.DiscountPer = $('#txtDiscountPercentage').val();
    obj.AmountPaid = $('#txtRecievedAmount').val();
        obj.DiscountRemark = $('#disRemark').val().trim();

        $('#buttonprintBill').css("display", "block");
        $('#buttonEBill').css("display", "block");
    $('#buttonSettleBill').css("display", "");
    $('#buttonsaveOrder').css("display", "block");
    $('#divDiscountPin').css("display", "none");

        obj.optMode = 'calculateDiscountModify';

    url = "/Transaction/AddItem";
    billingSave(obj, url);
    getDiscountSettlementBookingDetails($('#bookingMasterID').val(), $('#bookingType').val());
    }

}

function calculateDiscountInRsforModify() {
    if ($('#disRemark').val().trim() == "") {
        showMessage("Please Enter Discount Remark First");
        $('#txtDiscountRs').val("0");
    }
    else {
        var obj = new Object();
        var url = "";
        obj.bookingMasterID = $('#bookingMasterID').val();
        obj.Discount = $('#txtDiscountRs').val();
        obj.DiscountPer = 0;
        obj.AmountPaid = $('#txtRecievedAmount').val();
        obj.DiscountRemark = $('#disRemark').val();

        $('#buttonprintBill').css("display", "block");
        $('#buttonEBill').css("display", "block");
        $('#buttonSettleBill').css("display", "");
        $('#buttonsaveOrder').css("display", "block");
        $('#divDiscountPin').css("display", "none");

        obj.optMode = 'calculateDiscountModify';

        url = "/Transaction/AddItem";
        billingSave(obj, url);
        getDiscountSettlementBookingDetails($('#bookingMasterID').val(), $('#bookingType').val());
    }

}

function checkDiscountPin() {
    var obj = new Object();


    obj.bookingMasterID = $('#bookingMasterID').val();
    obj.DiscountPin = $('#discountPin').val();
    obj.optMode = 'checkPin';

    var url = "/Transaction/checkDiscountPin";
    billingSave(obj, url);
    getBookingDetails($('#bookingMasterID').val());
    getTaxDetails($('#bookingMasterID').val());

}

function getCustomMenuDetails(foodId) {
    var bookingType = $('#bookingType').val(); 
    var agentId = $('#agentId').val(); 
    var foodAgentId = foodId + '~' + agentId;
    renderPartials(foodAgentId, "/Transaction/getCustomMenuDetail", 'customzedMenu', bookingType);
}
function getCustomMenuDetailsHTML(foodId, Data,rate) {
    
    var items = _.filter(Data, function (result) { return result.foodId === foodId && result.vendorId == $('#agentId').val() });
    
    var html = '';
    $.each(items, function (index, rowData) {
        var price = 0;
        html = html + '<tr>';
        html = html + ' <td>' + rowData.foodName + '<b> (' + rowData.unitName + ') </b> <input type="hidden" id="unitIdList" /></td>';
        html = html + ' <td><input type="number" tabindex="-1" class="' + ($('#isRateEditable').val() == "true" ? 'form-control false' :'form-control') +' form-control-round" min="1" value="' + rowData.rate +'" id="' + rowData.foodId + '_' + rowData.unitId + '_txtListRate" /></td>';
        html = html + ' <td><input type="number" class="form-control form-control-round" min="1" value="1" id="' + rowData.foodId + '_' + rowData.unitId + '_txtListQty" /></td>';        
        html = html + ' <td><button class="btn btn-primary btn-round" onclick="addItemTakeAwayInList(1,' + rowData.foodId + ',' + rowData.unitId + ',' + rowData.rate +')">Add</button></td>';
        html = html + ' </tr >';
    });

    $('#customzedMenu').html(html);

}

function resetAgent() {
    var iframe1rowCount = $('#iframe1 tbody tr').length;
    if (iframe1rowCount >= 0)
    {
        var obj = new Object();
        obj.optMode = 'ResetAgent';
        obj.bookingMasterID = $('#bookingMasterID').val();        
        var url = "/Transaction/AddItem";
        billingSave(obj, url);
        getAgentId();
    } else {
        showMessage("Please delete all items with selected Agent first|3");
    }
}
function updateBillTo() {
    var obj = new Object();
    obj.optMode = 'updateBillTo';
    obj.BillTo = $('#BillTo').val();
    obj.bookingMasterID = $('#bookingMasterID').val();
    var url = "/Transaction/AddItem";
    billingSave(obj, url);
}

function addItemTakeAway() {
    if ($('#employeeId').val() === '-1' || $('#employeeId').val() === -1) {
        showMessage('Please Select Server or Order Taker Name');
        return;
    }
    if ($('#FoodId').val() === '') {
        showMessage('Please Enter Proper Item Name');
        return;
    }
    if (parseInt($('#unitId').val()) <= 0) {
        showMessage('Please Select Unit');
        return;
    }
    checkRecipeeItemsExist();
    if ($('#hfAddCheck').val() == "1") {
        addKotItems();
    }
    else {
        $('#btnCheckRecipee').click();
    }
}

function clearControlAfterAddItem() {

    $('#txtItemName').val('');
    $('#FoodId').val('');
    $('#unitId').val('');
    //bindUnitByFoodID('unitId', $('#FoodId').val(), -1);
    //bindCategory('categoryId', $('#hfCategoryId').val());
    //bindItemByCategoryId('itemId', -1, -1);
    $('#txtQty').val('1');
    $('#txtPrice').val('0');
    $('#txtTotal').val('0');
    $('#txtItemName').focus();


}


function softDelete() {
    var ids = [];
    $('#tblPrice input[type="checkbox"]').each(function () {
        if ($(this).is(":checked")) {
            ids.push($(this).attr('id'))
        }
    })
    var obj = new Object();
    obj.optMode = 'SoftDelete';
    obj.outletId = $('#outletId').val();
    obj.softDeletedBookingId = ids;
    var url = "/Reports/AddItem";
    billingSave(obj, url);
}

function billingSave(obj, url) {

    $.ajax({
        type: 'POST',
        url: basePath + url,
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (Data) {
           
            if (obj.optMode === 'saveTakeAwayKOT') {
              
                $('#bookingMasterID').val(Data);
                  getTakeaway();
              //  getFoodKot($('#bookingMasterID').val());
               // getBookingDetails($('#bookingMasterID').val());
               // getTaxDetails($('#bookingMasterID').val());
            }

            if (obj.optMode === "PrintBill") {
                showMessage(Data);
            }
            if (obj.optMode === "EBill") {
                showMessage(Data);
            }
            
            
            if (obj.optMode === "markAsNonConsume") {
                showMessage(Data);
                swal("Executed", Data);
            }
            if (obj.optMode === "SoftDelete") {
                showMessage(Data);
            }
            if (obj.optMode === "deleteStockTake") {
                showMessage(Data);
            }
            
            if (obj.optMode === "DeleteBillingEnd") {
                showMessage(Data);
                swal("Executed", Data);
            }

            if (obj.optMode === "reSettleBill") {
                showMessage(Data);
            }
            if (obj.optMode === "updateDayEndDate") {
                showMessage(Data);
                location.reload(true);
            }
            if (obj.optMode === "stockEnd") {
                if (Data.split('|')[1] === "1") {
                    swal("Executed", Data);
                    location.reload(true);

                } else {
                    swal("Cancelled", Data, "error");
                }
                
            }
            if (obj.optMode === "DayEnd") {
                
                    swal("Executed", Data);
                    location.reload(true);

              
            }
            if (obj.optMode === "billingEnd") {
                if (Data.split('|')[1] === "1") {
                    swal("Executed", Data);
                    location.reload(true);

                } else {
                    swal("Cancelled", Data, "error");
                }
            }
            if (obj.optMode === "checkPin") {
                showMessage(Data);
            } 
           
            if (obj.optMode === "getDiscountPin") {                
                showMessage(Data);
            }
            if (obj.optMode === "calculateDiscount") {
                showMessage(Data);
            }
            if (obj.optMode === "calculateDiscountModify") {
                showMessage(Data);
            }
            

            if (obj.optMode === "updateTable") {
                showMessage(Data);
            }
            if (obj.optMode === "updateDeliveryStatus") {

                showMessage(Data);
                $('#btnRefresh').click();

            }
            if (obj.optMode === "ResetAgent") {

                showMessage(Data);
                
            }            
            if (obj.optMode === "updateCustomerOnBill") {
                showMessage(Data);
            }
            if (obj.optMode === "updateBillTo") {
                showMessage(Data);
            }


        },
        error: function (err) {
            showMessage(err.message + "|3");
        }
    });
}

function deleteKotItem() {

    swal({
        title: "Are you sure?",
        text: "Are you sure you want to delete kot?",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "Yes, Remove it!",
        cancelButtonText: "No, cancel !",
        closeOnConfirm: false,
        closeOnCancel: false
    },
        function (isConfirm) {
            if (isConfirm) {

                if ($('#deleteDescription').val() != '') {
                    var obj = new Object();
                    obj.bookingMasterID = $('#bookingMasterID').val();
                    obj.bookingDetailID = $('#hfKotID').val();
                    obj.deleteDescription = $('#deleteDescription').val();
                    obj.optMode = "deleteKotItem";
                    var url = "/Transaction/AddItem";
                    billingSave(obj, url);
                    $('#popupClose').click();
                    $('#deleteDescription').val('');
                    $('#hfKotID').val(-1);
                    getTakeaway();
                    
                }
                swal("Deleted!", "Your Kot has been deleted", "success");
            } else {
                $('#popupClose').click();
                $('#deleteDescription').val('');
                $('#hfKotID').val(-1);
                swal("Cancelled", "Kot deletion has been cancelled have cancelled :)", "error");
            }
        });
}

function printKot() {
    var bookingType = $('#bookingType').val();
    renderPartials($('#bookingMasterID').val(), "/Transaction/printKotDetails", 'divkot', bookingType);
    printDiv('divkot');
    getTakeaway();
    
}
function rePrintKotBy(id) {
    var bookingType = $('#bookingType').val();
    renderPartials(id, "/Transaction/rePrintKotByDetails", 'divkot', bookingType);
    printDiv('divkot');
  
  
}

function viewKot(id) {

    var bookingType = $('#bookingType').val();
    renderPartials(id, "/Transaction/viewKotDetails", 'divkot', bookingType);
   
}


function rePrintKot() {

    var bookingType = $('#bookingType').val();
    renderPartials($('#bookingMasterID').val(), "/Transaction/rePrintKotDetails", 'divkot', bookingType);
    printDiv('divkot');
    getTakeaway();

    
}

function recievedAmount() {

    if (parseFloat($('#txtRecievedAmount').val()) < (parseFloat($('#txtGrandTotal').val()))) {
        $('#txtRecievedAmount').val('0');
        showMessage('Please Enter Recieved Amount More Than or Equal to Final Amount..!!');
        $('#buttonprintBill').css("display", "none");
        $('#buttonEBill').css("display", "none");
        
        $('#buttonSettleBill').css("display", "none");
        $('#buttonsaveOrder').css("display", "none");
    }
    else {
        $('#ReturnAmount').val((parseFloat($('#txtRecievedAmount').val()) - parseFloat($('#txtGrandTotal').val())));
        $('#buttonprintBill').css("display", "block");
        $('#buttonSettleBill').css("display", "");
        $('#buttonsaveOrder').css("display", "block");
        $('#buttonEBill').css("display", "");
    }
}

function prePrintBill() {
    printBillAfterSave($('#bookingMasterID').val());
    getBookingDetails($('#bookingMasterID').val());
}

function resetTable() {

    swal({
        title: "Are you sure?",
        text: "Are you sure you want to reset the Table?",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "Yes, reset it!",
        cancelButtonText: "No, cancel plz!",
        closeOnConfirm: false,
        closeOnCancel: false
    },
        function (isConfirm) {
            if (isConfirm) {
                var url = "/Transaction/AddItem";
                var obj = new Object();
                obj.optMode = 'ResetTable';
                obj.bookingMasterID = $('#bookingMasterID').val();
                billingSave(obj, url);
                reset();
                window.location.href = "/Transaction";
                swal("Deleted!", "Your Table has been reset.", "success");
            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });
}
function resetBill() {

    swal({
        title: "Are you sure?",
        text: "Are you sure you want to reset the Bill?",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "Yes, reset it!",
        cancelButtonText: "No, cancel plz!",
        closeOnConfirm: false,
        closeOnCancel: false
    },
        function (isConfirm) {
            if (isConfirm) {
                var url = "/Transaction/AddItem";
                var obj = new Object();
                obj.optMode = 'ResetBill';
                obj.bookingMasterID = $('#bookingMasterID').val();
                billingSave(obj, url);
                reset();
                //window.location.href = "/Transaction/takeaway";
                swal("Deleted!", "Your Bill has been reset.", "success");
            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });
}
function rePrint(id) {

    var obj = new Object();
    obj.optMode = 'RePrintBill';
    obj.bookingMasterID = id;
    obj.rePrintRemark = $('#rePrintRemark').val();
    var url = "/Transaction/AddItem";
    billingSave(obj, url);
    printBillAfterSave(id);

}
function EBill() {

    var obj = new Object();
    obj.optMode = 'EBill';
    obj.bookingMasterID = $('#bookingMasterID').val();
    obj.outletName = $('#outletName').text();
    obj.finalAmount= $('#txtGrandTotal').val();
    obj.Ebillmobile = $('#eBillMobileNumber').val();
    var url = "/Transaction/AddItem";
    billingSave(obj, url);
  

}


function saveOrder() {
    var obj = new Object();
    obj.optMode = 'saveOrder';
    obj.bookingMasterID = $('#bookingMasterID').val();
    obj.DiscountRemark = $('#disRemark').val();
    var url = "/Transaction/AddItem";
    billingSave(obj, url);
    getBookingDetails($('#bookingMasterID').val());
    reset();

}


function updateCustomer() {
    var obj = new Object();
    var customerMaster = new Object();
    customerMaster.name = $('#name').val();
    customerMaster.mobile = $('#mobile').val();
    customerMaster.email = $('#email').val();
    customerMaster.dob = $('#dob').val();
    customerMaster.anniversary = $('#anniversary').val();
    customerMaster.address = $('#address').val();
    customerMaster.CompanyName = $('#CompanyName').val();
    customerMaster.gstNo = 'GSTIN- '+ $('#gstNo').val();
    obj.customerMaster = customerMaster;  
    obj.customerId = $('#customerId').val();
    obj.optMode = 'updateCustomerOnBill';
    obj.bookingMasterID = $('#bookingMasterID').val();
    var url = "/Transaction/AddItem";
    billingSave(obj, url);
    $('#customerDetailClose').click();
}

function printBillAfterSave(id) {
    var obj = new Object();
    obj.bookingMasterID = id;
    var url = "/Transaction/getBillDetailAfterSave";
    renderPartials(id, url, 'bill', '');
    printDiv('bill');
    $('#txtItemName').focus();

}
function viewBill(id) {
    var obj = new Object();
    obj.bookingMasterID = id;
    var url = "/Transaction/getBillforView";
    renderPartials(id, url, 'viewbill', '');
}

function getIndexByOutletId(id) {

    var obj = new Object();

    obj.outlet = id;
    var url = "/Transaction/Index1";
    renderPartials(id, url, '', '');
   

}

function getIndex(id) {

    var obj = new Object();
    var url = "/Transaction/Index";
    renderPartials(id, url, '', '');


}

function printDiv(divName) {


    var divToPrint = document.getElementById(divName);

    var newWin = window.open('', 'Print-Window');

    newWin.document.open();

    newWin.document.write('<html><body onload="window.print();window.close();">' + divToPrint.innerHTML + '</body></html>');

    newWin.document.close();

    setTimeout(function () { newWin.close(); }, 200000);

}

function openOrderDeletionPopup() {
    $('#btnModelOrderDeletion').click();
}

function confirmOrderDeletion() {
    if ($('#CancellationRemark').val() == "") {
        showMessage("Please enter remark first|3");
    } else {
        var obj = new Object();
        obj.optMode = 'updateDeliveryStatus';
        obj.Status = 'Cancelled';
        obj.CancellationRemark = $('#CancellationRemark').val();
        obj.bookingMasterID = $('#bookingMasterId').val();
        var url = "/Transaction/AddItem";
        billingSave(obj, url);
        $('#btnRefresh').click();
        $('#CancellationRemark').val('');
    }
    
}

function showSettlementPopup() {

    $('#btnSettlementModal').click();
}

function updateTable() {
    var obj = new Object();

    obj.optMode = 'updateTable';
    obj.bookingMasterID = $('#bookingMasterID').val();
    obj.IdentityID = $('#tableId').val();
    var url = "/Transaction/AddItem";
    billingSave(obj, url);
    $('#IdentityID').val($('#IdentityID').val());
    $('#tableNo').val($('#tableId  option:selected').text());

    getTakeaway();

    bindCategory('categoryId', $('#hfCategoryId').val());
    bindTable('tableId', $('#hfTableId').val());
    bindEmployee('employeeId', $('#hfEmployeeId').val());
    bindItemByCategoryId('itemId', -1, -1);
    bindUnitByFoodID('unitId', -1, -1);

}

function checkRecipeeItemsExist() {
    var foodId = $('#FoodId').val();
    var unitID = $('#unitId').val();
    $.ajax({
        type: "GET",
        url: basePath + "/Transaction/getRecipeeItemsToCookFood",
        data: { foodId: foodId, unitID: unitID },
        contentType: 'application/html; charset=utf-8',
        async: false,
        success: function (dataset) {
            $('#divRecipee').html(dataset);
        }
    });
}

function addKotItems() {
    
    var obj = new Object();
    var customerMaster = new Object();
    customerMaster.name = $('#name').val();
    customerMaster.mobile = $('#mobile').val();
    customerMaster.email = $('#email').val();
    customerMaster.dob = $('#dob').val();
    customerMaster.anniversary = $('#anniversary').val();
    customerMaster.address = $('#address').val();

    obj.customerMaster = customerMaster;
    obj.bookingType = $('#bookingType').val();
    obj.IdentityID = $('#IdentityID').val();
    obj.customerId = $('#customerId').val();
    obj.DeliveredBy = $('#employeeId').val();
    obj.Discount = $('#txtDiscountRs').val();
    obj.DiscountPer = $('#disPer').val();
    obj.DiscountRemark = $('#disRemark').val();
    obj.Status = 'Pending';
    obj.FoodId = $('#FoodId').val();
    obj.UnitId = $('#unitId').val();
   
    obj.Qty = $('#txtQty').val();
    obj.SellingPrice = $('#txtPrice').val();
    obj.optMode = 'saveTakeAwayKOT';
    obj.bookingMasterID = $('#bookingMasterID').val();
    var url = "/Transaction/AddItem";
    billingSave(obj, url);
   // bindTable('tableId', -1);
    clearControlAfterAddItem();
}

function addKotItemsInList(unitId) {
    
    var startDate = new Date();
    var obj = new Object();
    var customerMaster = new Object();
    customerMaster.name = $('#name').val();
    customerMaster.mobile = $('#mobile').val();
    customerMaster.email = $('#email').val();
    customerMaster.dob = $('#dob').val();
    customerMaster.anniversary = $('#anniversary').val();
    customerMaster.address = $('#address').val();

    obj.customerMaster = customerMaster;
    obj.bookingType = $('#bookingType').val();
    obj.BillTo = $('#BillTo').val();
    obj.IdentityID = $('#IdentityID').val();
    obj.customerId = $('#customerId').val();
    obj.DeliveredBy = $('#employeeId').val();
    obj.Discount = $('#txtDiscountRs').val();
    obj.DiscountPer = $('#disPer').val();
    obj.DiscountRemark = $('#disRemark').val();
    obj.Status = 'Pending';
    obj.FoodId = $('#FoodId').val();
    obj.UnitId = unitId;   
    obj.Qty = $('#txtQty').val();
    obj.SellingPrice = $('#txtPrice').val();
    obj.optMode = 'saveTakeAwayKOT';
    obj.bookingMasterID = $('#bookingMasterID').val();
    obj.agentId = $('#agentId').val();
    var url = "/Transaction/AddItem";
    billingSave(obj, url);
    //getAgentId();
    //bindTable('tableId', -1);
    clearControlAfterAddItem();
    $('#customizeDetailClose').click();
    
}


function saveKotItemWithQtyExist() {
    if ($('#employeeId').val() === '-1' || $('#employeeId').val() === -1) {
        showMessage('Please Select Server or Order Taker Name');
        return;
    }
    if ($('#FoodId').val() === '') {
        showMessage('Please Enter Proper Item Name');
        return;
    }
    if (parseInt($('#unitId').val()) <= 0) {
        showMessage('Please Select Unit');
        return;
    }
    $('#recipeePopup').click();
    addKotItemsInList($('#unitIdList').val());
    
}

$(document).ready(function () {
    $(document).keyup(function (e) {
        if (e.keyCode == 27) {
          
            $('#btnKOT').click();
        }
        if (e.keyCode == 107) {
          
            $('#buttonprintBill').click();
        }
    });
    //Dropdownlist Selectedindexchanged event
    $(document).on('change', '#PaymentMode', function () {
        // Get Dropdownlist seleted item text
        var a = ($("#PaymentMode option:selected").text());
        if (a == "Select") {
            $("#txtCard").attr("disabled", "disabled");
            $("#txtCash").attr("disabled", "disabled");
            $("#txtMagicpin").attr("disabled", "disabled");
            $("#txtPaytm").attr("disabled", "disabled");
            $("#txtVoucher").attr("disabled", "disabled");
            $("#txtOnline").attr("disabled", "disabled");

            $("#txtSwiggy").attr("disabled", "disabled");
            $("#txtZomato").attr("disabled", "disabled");
            $("#txtDabbasWala").attr("disabled", "disabled");
            $("#txtUber").attr("disabled", "disabled");
            $("#txtOnlineKaka").attr("disabled", "disabled");
            $("#txtOwner").attr("disabled", "disabled");
            $("#txtCredit").attr("disabled", "disabled");
            $("#dvCash").prop("style", "display:none");
            $("#dvMagicpin").prop("style", "display:none");
            $("#dvCard").prop("style", "display:none");
            $("#dvPaytm").prop("style", "display:none");
            $("#dvVoucher").prop("style", "display:none");
            $("#dvOnline").prop("style", "display:none");
            $("#dvSwiggy").prop("style", "display:none");
            $("#dvZomato").prop("style", "display:none");
            $("#dvDabbasWala").prop("style", "display:none");
            $("#dvUber").prop("style", "display:none");
            $("#dvOnlineKaka").prop("style", "display:none");
            $("#dvOwner").prop("style", "display:none");
            $("#dvCredit").prop("style", "display:none");
            $("#txtSwiggy").val("0");
            $("#txtZomato").val("0");
            $("#txtDabbasWala").val("0");
            $("#txtMagicpin").val("0");
            $("#txtUber").val("0");
            $("#txtOnlineKaka").val("0");
            $("#txtOwner").val("0");
            $("#txtCredit").val("0");
            $("#txtCash").val("0");
            $("#txtMagicpin").val("0");
            $("#txtCard").val("0");
            $("#txtPaytm").val("0");
            $("#txtVoucher").val("0");
            $("#txtOnline").val("0");
            recievedOrderAmount();
        }
        if (a == "Cash") {
            $("#txtCard").attr("disabled", "disabled");
            $("#txtCash").removeAttr("disabled", "disabled");
            $("#txtPaytm").attr("disabled", "disabled");
            $("#txtVoucher").attr("disabled", "disabled");
            $("#txtOnline").attr("disabled", "disabled");
            $("#txtMagicpin").attr("disabled", "disabled");
            $("#txtSwiggy").attr("disabled", "disabled");
            $("#txtZomato").attr("disabled", "disabled");
            $("#txtDabbasWala").attr("disabled", "disabled");

            $("#txtUber").attr("disabled", "disabled");
            $("#txtOnlineKaka").attr("disabled", "disabled");
            $("#txtOwner").attr("disabled", "disabled");
            $("#txtCredit").attr("disabled", "disabled");

            $("#dvCash").removeAttr("style", "display:none");
            $("#dvCard").prop("style", "display:none");
            $("#dvPaytm").prop("style", "display:none");
            $("#dvMagicpin").prop("style", "display:none");
            $("#dvVoucher").prop("style", "display:none");
            $("#dvOnline").prop("style", "display:none");
            $("#dvSwiggy").prop("style", "display:none");
            $("#dvZomato").prop("style", "display:none");
            $("#dvDabbasWala").prop("style", "display:none");
            $("#dvUber").prop("style", "display:none");
            $("#dvOnlineKaka").prop("style", "display:none");
            $("#dvOwner").prop("style", "display:none");
            $("#dvCredit").prop("style", "display:none");

            $("#txtSwiggy").val("0");
            $("#txtZomato").val("0");
            $("#txtDabbasWala").val("0");
            $("#txtUber").val("0");
            $("#txtOnlineKaka").val("0");
            $("#txtOwner").val("0");
            $("#txtCredit").val("0");
            $("#txtCash").val(Math.round(parseFloat($("#txtFinalAmount").val()),2));
            $("#txtCard").val("0");
            $("#txtPaytm").val("0");
            $("#txtMagicpin").val("0");
            $("#txtVoucher").val("0");
            $("#txtOnline").val("0");
            recievedOrderAmount();
        }
        if (a == "Card") {
            $("#txtCard").attr("disabled", "disabled");
            $("#txtCash").attr("disabled", "disabled");
            $("#txtPaytm").attr("disabled", "disabled");
            $("#txtVoucher").attr("disabled", "disabled");
            $("#txtOnline").attr("disabled", "disabled");
            $("#txtMagicpin").attr("disabled", "disabled");
            $("#txtSwiggy").attr("disabled", "disabled");
            $("#txtZomato").attr("disabled", "disabled");
            $("#txtUber").attr("disabled", "disabled");
            $("#txtOnlineKaka").attr("disabled", "disabled");
            $("#txtOwner").attr("disabled", "disabled");
            $("#txtCredit").attr("disabled", "disabled");

            $("#dvCash").prop("style", "display:none");
            $("#dvCard").removeAttr("style", "display:none");
            $("#dvPaytm").prop("style", "display:none");
            $("#dvMagicpin").prop("style", "display:none");
            $("#dvVoucher").prop("style", "display:none");
            $("#dvOnline").prop("style", "display:none");
            $("#dvSwiggy").prop("style", "display:none");
            $("#dvZomato").prop("style", "display:none");
            $("#dvUber").prop("style", "display:none");
            $("#dvOnlineKaka").prop("style", "display:none");
            $("#dvOwner").prop("style", "display:none");
            $("#dvCredit").prop("style", "display:none");
            $("#txtDabbasWala").attr("disabled", "disabled");
            $("#dvDabbasWala").prop("style", "display:none");
            $("#txtDabbasWala").val("0");
            $("#txtSwiggy").val("0");
            $("#txtZomato").val("0");
            $("#txtUber").val("0");
            $("#txtOnlineKaka").val("0");
            $("#txtOwner").val("0");
            $("#txtCredit").val("0");
            $("#txtMagicpin").val("0");
            $("#txtCash").val("0");
            $("#txtCard").val(Math.round(parseFloat($("#txtFinalAmount").val()), 2));
            $("#txtPaytm").val("0");
            $("#txtVoucher").val("0");
            $("#txtOnline").val("0");
            recievedOrderAmount();
        }
        if (a == "Paytm") {
            $("#txtCard").attr("disabled", "disabled");
            $("#txtCash").attr("disabled", "disabled");
            $("#txtPaytm").attr("disabled", "disabled");
            $("#txtVoucher").attr("disabled", "disabled");
            $("#txtOnline").attr("disabled", "disabled");
            $("#txtMagicpin").attr("disabled", "disabled");
            $("#txtSwiggy").attr("disabled", "disabled");
            $("#txtZomato").attr("disabled", "disabled");
            $("#txtUber").attr("disabled", "disabled");
            $("#txtOnlineKaka").attr("disabled", "disabled");
            $("#txtOwner").attr("disabled", "disabled");
            $("#txtCredit").attr("disabled", "disabled");

            $("#dvCash").prop("style", "display:none");
            $("#dvCard").prop("style", "display:none");
            $("#dvPaytm").removeAttr("style", "display:none");
            $("#dvMagicpin").prop("style", "display:none");
            $("#dvVoucher").prop("style", "display:none");
            $("#dvOnline").prop("style", "display:none");
            $("#dvSwiggy").prop("style", "display:none");
            $("#dvZomato").prop("style", "display:none");
            $("#dvUber").prop("style", "display:none");
            $("#dvOnlineKaka").prop("style", "display:none");
            $("#dvOwner").prop("style", "display:none");
            $("#dvCredit").prop("style", "display:none");
            $("#txtDabbasWala").attr("disabled", "disabled");
            $("#dvDabbasWala").prop("style", "display:none");
            $("#txtDabbasWala").val("0");
            $("#txtSwiggy").val("0");
            $("#txtZomato").val("0");
            $("#txtUber").val("0");
            $("#txtOnlineKaka").val("0");
            $("#txtOwner").val("0");
            $("#txtCredit").val("0");
            $("#txtMagicpin").val("0");
            $("#txtCash").val("0");
            $("#txtCard").val("0");
            $("#txtPaytm").val(Math.round(parseFloat($("#txtFinalAmount").val()), 2));
            $("#txtVoucher").val("0");
            $("#txtOnline").val("0");
            recievedOrderAmount();
        }
        if (a == "Voucher") {
            $("#txtCard").attr("disabled", "disabled");
            $("#txtCash").attr("disabled", "disabled");
            $("#txtPaytm").attr("disabled", "disabled");
            $("#txtVoucher").attr("disabled", "disabled");
            $("#txtOnline").attr("disabled", "disabled");
            $("#txtMagicpin").attr("disabled", "disabled");
            $("#txtSwiggy").attr("disabled", "disabled");
            $("#txtZomato").attr("disabled", "disabled");
            $("#txtUber").attr("disabled", "disabled");
            $("#txtOnlineKaka").attr("disabled", "disabled");
            $("#txtOwner").attr("disabled", "disabled");
            $("#txtCredit").attr("disabled", "disabled");

            $("#dvCash").prop("style", "display:none");
            $("#dvCard").prop("style", "display:none");
            $("#dvPaytm").prop("style", "display:none");
            $("#dvVoucher").removeAttr("style", "display:none");
            $("#dvMagicpin").prop("style", "display:none");
            $("#dvOnline").prop("style", "display:none");
            $("#dvSwiggy").prop("style", "display:none");
            $("#dvZomato").prop("style", "display:none");
            $("#dvUber").prop("style", "display:none");
            $("#dvOnlineKaka").prop("style", "display:none");
            $("#dvOwner").prop("style", "display:none");
            $("#dvCredit").prop("style", "display:none");
            $("#txtDabbasWala").attr("disabled", "disabled");
            $("#dvDabbasWala").prop("style", "display:none");
            $("#txtDabbasWala").val("0");
            $("#txtSwiggy").val("0");
            $("#txtZomato").val("0");
            $("#txtUber").val("0");
            $("#txtOnlineKaka").val("0");
            $("#txtOwner").val("0");
            $("#txtCredit").val("0");
            $("#txtCash").val("0");
            $("#txtMagicpin").val("0");
            $("#txtCard").val("0");
            $("#txtPaytm").val("0");
            $("#txtVoucher").val(Math.round(parseFloat($("#txtFinalAmount").val()), 2));
            $("#txtOnline").val("0");
            recievedOrderAmount();
        }
        if (a == "Online") {
            $("#txtCard").attr("disabled", "disabled");
            $("#txtCash").attr("disabled", "disabled");
            $("#txtPaytm").attr("disabled", "disabled");
            $("#txtVoucher").attr("disabled", "disabled");
            $("#txtOnline").attr("disabled", "disabled");
            $("#txtMagicpin").attr("disabled", "disabled");
            $("#txtSwiggy").attr("disabled", "disabled");
            $("#txtZomato").attr("disabled", "disabled");
            $("#txtUber").attr("disabled", "disabled");
            $("#txtOnlineKaka").attr("disabled", "disabled");
            $("#txtOwner").attr("disabled", "disabled");
            $("#txtCredit").attr("disabled", "disabled");

            $("#dvCash").prop("style", "display:none");
            $("#dvCard").prop("style", "display:none");
            $("#dvPaytm").prop("style", "display:none");
            $("#dvVoucher").prop("style", "display:none");
            $("#dvMagicpin").prop("style", "display:none");
            $("#dvOnline").removeAttr("style", "display:none");
            $("#dvSwiggy").prop("style", "display:none");
            $("#dvZomato").prop("style", "display:none");
            $("#dvUber").prop("style", "display:none");
            $("#dvOnlineKaka").prop("style", "display:none");
            $("#dvOwner").prop("style", "display:none");
            $("#dvCredit").prop("style", "display:none");
            $("#txtDabbasWala").attr("disabled", "disabled");
            $("#dvDabbasWala").prop("style", "display:none");
            $("#txtDabbasWala").val("0");
            $("#txtSwiggy").val("0");
            $("#txtZomato").val("0");
            $("#txtUber").val("0");
            $("#txtOnlineKaka").val("0");
            $("#txtOwner").val("0");
            $("#txtCredit").val("0");
            $("#txtMagicpin").val("0");
            $("#txtCash").val("0");
            $("#txtCard").val("0");
            $("#txtPaytm").val("0");
            $("#txtVoucher").val("0");
            $("#txtOnline").val(Math.round(parseFloat($("#txtFinalAmount").val()), 2));
            recievedOrderAmount();
        }

        if (a == "Swiggy") {
            $("#txtCard").attr("disabled", "disabled");
            $("#txtCash").removeAttr("disabled", "disabled");
            $("#txtPaytm").attr("disabled", "disabled");
            $("#txtVoucher").attr("disabled", "disabled");
            $("#txtOnline").attr("disabled", "disabled");
            $("#txtMagicpin").attr("disabled", "disabled");
            $("#txtSwiggy").attr("disabled", "disabled");
            $("#txtZomato").attr("disabled", "disabled");
            $("#txtUber").attr("disabled", "disabled");
            $("#txtOnlineKaka").attr("disabled", "disabled");
            $("#txtOwner").attr("disabled", "disabled");
            $("#txtCredit").attr("disabled", "disabled");

            $("#dvCash").prop("style", "display:none");
            $("#dvCard").prop("style", "display:none");
            $("#dvPaytm").prop("style", "display:none");
            $("#dvVoucher").prop("style", "display:none");
            $("#dvOnline").prop("style", "display:none");
            $("#dvMagicpin").prop("style", "display:none");
            $("#dvSwiggy").removeAttr("style", "display:none");
            $("#dvZomato").prop("style", "display:none");
            $("#dvUber").prop("style", "display:none");
            $("#dvOnlineKaka").prop("style", "display:none");
            $("#dvOwner").prop("style", "display:none");
            $("#dvCredit").prop("style", "display:none");
            $("#txtDabbasWala").attr("disabled", "disabled");
            $("#dvDabbasWala").prop("style", "display:none");
            $("#txtDabbasWala").val("0");
            $("#txtSwiggy").val(Math.round(parseFloat($("#txtFinalAmount").val()), 2));
            $("#txtZomato").val("0");
            $("#txtUber").val("0");
            $("#txtOnlineKaka").val("0");
            $("#txtOwner").val("0");
            $("#txtMagicpin").val("0");
            $("#txtCredit").val("0");
            $("#txtCash").val("0");
            $("#txtCard").val("0");
            $("#txtPaytm").val("0");
            $("#txtVoucher").val("0");
            $("#txtOnline").val("0");
            recievedOrderAmount();
        }
        if (a == "Zomato") {
            $("#txtCard").attr("disabled", "disabled");
            $("#txtCash").attr("disabled", "disabled");
            $("#txtPaytm").attr("disabled", "disabled");
            $("#txtVoucher").attr("disabled", "disabled");
            $("#txtOnline").attr("disabled", "disabled");
            $("#txtMagicpin").attr("disabled", "disabled");
            $("#txtSwiggy").attr("disabled", "disabled");
            $("#txtZomato").attr("disabled", "disabled");
            $("#txtUber").attr("disabled", "disabled");
            $("#txtOnlineKaka").attr("disabled", "disabled");
            $("#txtOwner").attr("disabled", "disabled");
            $("#txtCredit").attr("disabled", "disabled");

            $("#dvCash").prop("style", "display:none");
            $("#dvCard").prop("style", "display:none");
            $("#dvPaytm").prop("style", "display:none");
            $("#dvVoucher").prop("style", "display:none");
            $("#dvOnline").prop("style", "display:none");
            $("#dvSwiggy").prop("style", "display:none");
            $("#dvMagicpin").prop("style", "display:none");
            $("#dvZomato").removeAttr("style", "display:none");
            $("#dvUber").prop("style", "display:none");
            $("#dvOnlineKaka").prop("style", "display:none");
            $("#dvOwner").prop("style", "display:none");
            $("#dvCredit").prop("style", "display:none");
            $("#txtDabbasWala").attr("disabled", "disabled");
            $("#dvDabbasWala").prop("style", "display:none");
            $("#txtDabbasWala").val("0");
            $("#txtSwiggy").val("0");
            $("#txtZomato").val(Math.round(parseFloat($("#txtFinalAmount").val()), 2));
            $("#txtUber").val("0");
            $("#txtOnlineKaka").val("0");
            $("#txtOwner").val("0");
            $("#txtMagicpin").val("0");
            $("#txtCredit").val("0");
            $("#txtCash").val("0");
            $("#txtCard").val("0");
            $("#txtPaytm").val("0");
            $("#txtVoucher").val("0");
            $("#txtOnline").val("0");
            recievedOrderAmount();
        }
        if (a == "DabbasWala") {
            $("#txtCard").attr("disabled", "disabled");
            $("#txtCash").attr("disabled", "disabled");
            $("#txtPaytm").attr("disabled", "disabled");
            $("#txtVoucher").attr("disabled", "disabled");
            $("#txtOnline").attr("disabled", "disabled");
            $("#txtMagicpin").removeAttr("disabled", "disabled");
            $("#txtSwiggy").attr("disabled", "disabled");
            $("#txtZomato").attr("disabled", "disabled");
            $("#txtUber").attr("disabled", "disabled");
            $("#txtOnlineKaka").attr("disabled", "disabled");
            $("#txtOwner").attr("disabled", "disabled");
            $("#txtCredit").attr("disabled", "disabled");

            $("#dvCash").prop("style", "display:none");
            $("#dvCard").prop("style", "display:none");
            $("#dvPaytm").prop("style", "display:none");
            $("#dvMagicpin").prop("style", "display:none");
            $("#dvVoucher").prop("style", "display:none");
            $("#dvOnline").prop("style", "display:none");
            $("#dvSwiggy").prop("style", "display:none");
            $("#dvZomato").prop("style", "display:none");
            $("#dvUber").prop("style", "display:none");
            $("#dvOnlineKaka").prop("style", "display:none");
            $("#dvOwner").prop("style", "display:none");
            $("#dvCredit").prop("style", "display:none");
            $("#txtDabbasWala").removeAttr("disabled", "disabled");
            $("#dvDabbasWala").removeAttr("style", "display:none");
            $("#txtDabbasWala").val(Math.round(parseFloat($("#txtFinalAmount").val()), 2));
            $("#txtSwiggy").val("0");
            $("#txtZomato").val("0");
            $("#txtUber").val("0");
            $("#txtOnlineKaka").val("0");
            $("#txtOwner").val("0");
            $("#txtCredit").val("0");
            $("#txtCash").val("0");
            $("#txtCard").val("0");
            $("#txtPaytm").val("0");
            $("#txtMagicpin").val("0");
            $("#txtVoucher").val("0");
            $("#txtOnline").val("0");
            recievedOrderAmount();
        }
        if (a == "Uber") {
            $("#txtCard").attr("disabled", "disabled");
            $("#txtCash").attr("disabled", "disabled");
            $("#txtPaytm").attr("disabled", "disabled");
            $("#txtVoucher").attr("disabled", "disabled");
            $("#txtOnline").attr("disabled", "disabled");
            $("#txtMagicpin").attr("disabled", "disabled");
            $("#txtSwiggy").attr("disabled", "disabled");
            $("#txtZomato").attr("disabled", "disabled");
            $("#txtUber").attr("disabled", "disabled");
            $("#txtOnlineKaka").attr("disabled", "disabled");
            $("#txtOwner").attr("disabled", "disabled");
            $("#txtCredit").attr("disabled", "disabled");

            $("#dvCash").prop("style", "display:none");
            $("#dvCard").prop("style", "display:none");
            $("#dvPaytm").prop("style", "display:none");
            $("#dvVoucher").prop("style", "display:none");
            $("#dvOnline").prop("style", "display:none");
            $("#dvSwiggy").prop("style", "display:none");
            $("#dvZomato").prop("style", "display:none");
            $("#dvMagicpin").prop("style", "display:none");
            $("#dvUber").removeAttr("style", "display:none");
            $("#dvOnlineKaka").prop("style", "display:none");
            $("#dvOwner").prop("style", "display:none");
            $("#dvCredit").prop("style", "display:none");
            $("#txtDabbasWala").attr("disabled", "disabled");
            $("#dvDabbasWala").prop("style", "display:none");
            $("#txtDabbasWala").val("0");
            $("#txtSwiggy").val("0");
            $("#txtZomato").val("0");
            $("#txtUber").val(Math.round(parseFloat($("#txtFinalAmount").val()), 2));
            $("#txtOnlineKaka").val("0");
            $("#txtOwner").val("0");
            $("#txtMagicpin").val("0");
            $("#txtCredit").val("0");
            $("#txtCash").val("0");
            $("#txtCard").val("0");
            $("#txtPaytm").val("0");
            $("#txtVoucher").val("0");
            $("#txtOnline").val("0");
            recievedOrderAmount();
        }
        if (a == "OnlineKaka") {
            $("#txtCard").attr("disabled", "disabled");
            $("#txtCash").attr("disabled", "disabled");
            $("#txtPaytm").attr("disabled", "disabled");
            $("#txtVoucher").attr("disabled", "disabled");
            $("#txtOnline").attr("disabled", "disabled");
            $("#txtMagicpin").attr("disabled", "disabled");
            $("#txtSwiggy").attr("disabled", "disabled");
            $("#txtZomato").attr("disabled", "disabled");
            $("#txtUber").attr("disabled", "disabled");
            $("#txtOnlineKaka").attr("disabled", "disabled");
            $("#txtOwner").attr("disabled", "disabled");
            $("#txtCredit").attr("disabled", "disabled");

            $("#dvCash").prop("style", "display:none");
            $("#dvCard").prop("style", "display:none");
            $("#dvPaytm").prop("style", "display:none");
            $("#dvVoucher").prop("style", "display:none");
            $("#dvOnline").prop("style", "display:none");
            $("#dvSwiggy").prop("style", "display:none");
            $("#dvZomato").prop("style", "display:none");
            $("#dvMagicpin").prop("style", "display:none");
            $("#dvUber").prop("style", "display:none");
            $("#dvOnlineKaka").removeAttr("style", "display:none");
            $("#dvOwner").prop("style", "display:none");
            $("#dvCredit").prop("style", "display:none");
            $("#txtDabbasWala").attr("disabled", "disabled");
            $("#dvDabbasWala").prop("style", "display:none");
            $("#txtDabbasWala").val("0");
            $("#txtSwiggy").val("0");
            $("#txtZomato").val("0");
            $("#txtUber").val("0");
            $("#txtOnlineKaka").val(Math.round(parseFloat($("#txtFinalAmount").val()), 2));
            $("#txtOwner").val("0");
            $("#txtCredit").val("0");
            $("#txtCash").val("0");
            $("#txtCard").val("0");
            $("#txtMagicpin").val("0");
            $("#txtPaytm").val("0");
            $("#txtVoucher").val("0");
            $("#txtOnline").val("0");
            recievedOrderAmount();
        }
        if (a == "Owner") {
            $("#txtCard").attr("disabled", "disabled");
            $("#txtCash").attr("disabled", "disabled");
            $("#txtPaytm").attr("disabled", "disabled");
            $("#txtVoucher").attr("disabled", "disabled");
            $("#txtMagicpin").attr("disabled", "disabled");
            $("#txtOnline").attr("disabled", "disabled");
            $("#txtSwiggy").attr("disabled", "disabled");
            $("#txtZomato").attr("disabled", "disabled");
            $("#txtUber").attr("disabled", "disabled");
            $("#txtOnlineKaka").attr("disabled", "disabled");
            $("#txtOwner").attr("disabled", "disabled");
            $("#txtCredit").attr("disabled", "disabled");
            $("#txtDabbasWala").attr("disabled", "disabled");
            $("#dvDabbasWala").prop("style", "display:none");
            $("#txtDabbasWala").val("0");
            $("#dvCash").prop("style", "display:none");
            $("#dvCard").prop("style", "display:none");
            $("#dvPaytm").prop("style", "display:none");
            $("#dvVoucher").prop("style", "display:none");
            $("#dvMagicpin").prop("style", "display:none");
            $("#dvOnline").prop("style", "display:none");
            $("#dvSwiggy").prop("style", "display:none");
            $("#dvZomato").prop("style", "display:none");
            $("#dvUber").prop("style", "display:none");
            $("#dvOnlineKaka").prop("style", "display:none");
            $("#dvOwner").removeAttr("style", "display:none");
            $("#dvCredit").prop("style", "display:none");

            $("#txtSwiggy").val("0");
            $("#txtZomato").val("0");
            $("#txtUber").val("0");
            $("#txtOnlineKaka").val("0");
            $("#txtOwner").val(Math.round(parseFloat($("#txtFinalAmount").val()), 2));
            $("#txtCredit").val("0");
            $("#txtCash").val("0");
            $("#txtMagicpin").val("0");
            $("#txtCard").val("0");
            $("#txtPaytm").val("0");
            $("#txtVoucher").val("0");
            $("#txtOnline").val("0");
            recievedOrderAmount();
        }
        if (a == "Credit") {
            $("#txtCard").attr("disabled", "disabled");
            $("#txtCash").attr("disabled", "disabled");
            $("#txtPaytm").attr("disabled", "disabled");
            $("#txtVoucher").attr("disabled", "disabled");
            $("#txtOnline").attr("disabled", "disabled");
            $("#txtSwiggy").attr("disabled", "disabled");
            $("#txtMagicpin").attr("disabled", "disabled");
            $("#txtZomato").attr("disabled", "disabled");
            $("#txtUber").attr("disabled", "disabled");
            $("#txtOnlineKaka").attr("disabled", "disabled");
            $("#txtOwner").attr("disabled", "disabled");
            $("#txtCredit").attr("disabled", "disabled");

            $("#dvCash").prop("style", "display:none");
            $("#dvCard").prop("style", "display:none");
            $("#dvPaytm").prop("style", "display:none");
            $("#dvVoucher").prop("style", "display:none");
            $("#dvOnline").prop("style", "display:none");
            $("#dvMagicpin").prop("style", "display:none");
            $("#dvSwiggy").prop("style", "display:none");
            $("#dvZomato").prop("style", "display:none");
            $("#dvUber").prop("style", "display:none");
            $("#dvOnlineKaka").prop("style", "display:none");
            $("#dvOwner").prop("style", "display:none");
            $("#dvCredit").removeAttr("style", "display:none");
            $("#txtDabbasWala").attr("disabled", "disabled");
            $("#dvDabbasWala").prop("style", "display:none");
            $("#txtDabbasWala").val("0");
            $("#txtSwiggy").val("0");
            $("#txtZomato").val("0");
            $("#txtUber").val("0");
            $("#txtOnlineKaka").val("0");
            $("#txtOwner").val("0");
            $("#txtCredit").val(Math.round(parseFloat($("#txtFinalAmount").val()), 2));
            $("#txtCash").val("0");
            $("#txtMagicpin").val("0");
            $("#txtCard").val("0");
            $("#txtPaytm").val("0");
            $("#txtVoucher").val("0");
            $("#txtOnline").val("0");
            recievedOrderAmount();
        }
        if (a == "Magicpin") {
            $("#txtCard").attr("disabled", "disabled");
            $("#txtCash").attr("disabled", "disabled");
            $("#txtPaytm").attr("disabled", "disabled");
            $("#txtVoucher").attr("disabled", "disabled");
            $("#txtOnline").attr("disabled", "disabled");
            $("#txtMagicpin").removeAttr("disabled", "disabled");
            $("#txtSwiggy").attr("disabled", "disabled");
            $("#txtZomato").attr("disabled", "disabled");
            $("#txtUber").attr("disabled", "disabled");
            $("#txtOnlineKaka").attr("disabled", "disabled");
            $("#txtOwner").attr("disabled", "disabled");
            $("#txtCredit").attr("disabled", "disabled");

            $("#dvCash").prop("style", "display:none");
            $("#dvCard").prop("style", "display:none");
            $("#dvPaytm").prop("style", "display:none");
            $("#dvMagicpin").removeAttr("style", "display:none");
            $("#dvVoucher").prop("style", "display:none");
            $("#dvOnline").prop("style", "display:none");
            $("#dvSwiggy").prop("style", "display:none");
            $("#dvZomato").prop("style", "display:none");
            $("#dvUber").prop("style", "display:none");
            $("#dvOnlineKaka").prop("style", "display:none");
            $("#dvOwner").prop("style", "display:none");
            $("#dvCredit").prop("style", "display:none");
            $("#txtDabbasWala").attr("disabled", "disabled");
            $("#dvDabbasWala").prop("style", "display:none");
            $("#txtDabbasWala").val("0");
            $("#txtSwiggy").val("0");
            $("#txtZomato").val("0");
            $("#txtUber").val("0");
            $("#txtOnlineKaka").val("0");
            $("#txtOwner").val("0");
            $("#txtCredit").val("0");
            $("#txtCash").val("0");
            $("#txtCard").val("0");
            $("#txtPaytm").val("0");
            $("#txtMagicpin").val(Math.round(parseFloat($("#txtFinalAmount").val()), 2));
            $("#txtVoucher").val("0");
            $("#txtOnline").val("0");
            recievedOrderAmount();
        }

        if (a == "All") {
            $("#txtCard").removeAttr("disabled", "disabled");
            $("#txtCash").removeAttr("disabled", "disabled");
            $("#txtPaytm").removeAttr("disabled", "disabled");
            $("#txtVoucher").removeAttr("disabled", "disabled");
            $("#txtOnline").removeAttr("disabled", "disabled");
            $("#txtMagicpin").removeAttr("disabled", "disabled");
            $("#txtSwiggy").removeAttr("disabled", "disabled");
            $("#txtZomato").removeAttr("disabled", "disabled");
            $("#txtDabbasWala").removeAttr("disabled", "disabled");
            $("#txtUber").removeAttr("disabled", "disabled");
            $("#txtOnlineKaka").removeAttr("disabled", "disabled");
            $("#txtOwner").removeAttr("disabled", "disabled");
            $("#txtCredit").removeAttr("disabled", "disabled");
            $("#dvCash").removeAttr("style", "display:none");
            $("#dvCard").removeAttr("style", "display:none");
            $("#dvPaytm").removeAttr("style", "display:none");
            $("#dvVoucher").removeAttr("style", "display:none");
            $("#dvOnline").removeAttr("style", "display:none");
            $("#dvSwiggy").removeAttr("style", "display:none");
            $("#dvZomato").removeAttr("style", "display:none");
            $("#dvUber").removeAttr("style", "display:none");
            $("#dvOnlineKaka").removeAttr("style", "display:none");
            $("#dvMagicpin").removeAttr("style", "display:none");
            $("#dvOwner").removeAttr("style", "display:none");
            $("#dvCredit").removeAttr("style", "display:none");
            $("#txtDabbasWala").val("0");
            $("#txtSwiggy").val("0");
            $("#txtZomato").val("0");
            $("#txtUber").val("0");
            $("#txtOnlineKaka").val("0");
            $("#txtOwner").val("0");
            $("#txtCredit").val("0");
            $("#txtMagicpin").val("0");
            $("#txtCash").val("0");
            $("#txtCard").val("0");
            $("#txtPaytm").val("0");
            $("#txtVoucher").val("0");
            $("#txtOnline").val("0");
        }

    })
    $(document).on('change', '#PaymentModeTakeAway', function () {
        //$('#PaymentModeTakeAway').change(function () {

        // Get Dropdownlist seleted item text
        var a = ($("#PaymentModeTakeAway option:selected").text());
        if (a == "Select") {
            $("#txtCardTakeAway").attr("disabled", "disabled");
            $("#txtCashTakeAway").attr("disabled", "disabled");
            $("#txtPaytmTakeAway").attr("disabled", "disabled");
            $("#txtVoucherTakeAway").attr("disabled", "disabled");
            $("#txtOnlineTakeAway").attr("disabled", "disabled");
            $("#txtMagicpinTakeAway").attr("disabled", "disabled");
            $("#txtSwiggyTakeAway").attr("disabled", "disabled");
            $("#txtZomatoTakeAway").attr("disabled", "disabled");
            $("#txtUberTakeAway").attr("disabled", "disabled");
            $("#txtOnlineKakaTakeAway").attr("disabled", "disabled");
            $("#txtOwnerTakeAway").attr("disabled", "disabled");
            $("#txtCreditTakeAway").attr("disabled", "disabled");
            $("#dvCashTakeAway").prop("style", "display:none");
            $("#dvCardTakeAway").prop("style", "display:none");
            $("#dvPaytmTakeAway").prop("style", "display:none");
            $("#dvVoucherTakeAway").prop("style", "display:none");
            $("#dvOnlineTakeAway").prop("style", "display:none");
            $("#dvSwiggyTakeAway").prop("style", "display:none");
            $("#dvZomatoTakeAway").prop("style", "display:none");
            $("#dvUberTakeAway").prop("style", "display:none");
            $("#dvOnlineKakaTakeAway").prop("style", "display:none");
            $("#dvOwnerTakeAway").prop("style", "display:none");
            $("#dvCreditTakeAway").prop("style", "display:none");
            $("#dvMagicpinTakeAway").prop("style", "display:none");

            $("#txtDabbasWalaTakeAway").attr("disabled", "disabled");
            $("#dvDabbasWalaTakeAway").prop("style", "display:none");
            $("#txtDabbasWalaTakeAway").val("0");

            $("#txtSwiggyTakeAway").val("0");
            $("#txtZomatoTakeAway").val("0");
            $("#txtUberTakeAway").val("0");
            $("#txtOnlineKakaTakeAway").val("0");
            $("#txtMagicpinKakaTakeAway").val("0");
            $("#txtOwnerTakeAway").val("0");
            $("#txtCreditTakeAway").val("0");
            $("#txtCashTakeAway").val("0");
            $("#txtCardTakeAway").val("0");
            $("#txtPaytmTakeAway").val("0");
            $("#txtVoucherTakeAway").val("0");
            $("#txtOnlineTakeAway").val("0");
           
        }
        if (a == "Cash") {
            $("#txtCardTakeAway").attr("disabled", "disabled");
            $("#txtCashTakeAway").removeAttr("disabled", "disabled");
            $("#txtPaytmTakeAway").attr("disabled", "disabled");
            $("#txtVoucherTakeAway").attr("disabled", "disabled");
            $("#txtOnlineTakeAway").attr("disabled", "disabled");
            $("#txtSwiggyTakeAway").attr("disabled", "disabled");
            $("#txtZomatoTakeAway").attr("disabled", "disabled");
            $("#txtUberTakeAway").attr("disabled", "disabled");
            $("#txtOnlineKakaTakeAway").attr("disabled", "disabled");
            $("#txtOwnerTakeAway").attr("disabled", "disabled");
            $("#txtCreditTakeAway").attr("disabled", "disabled");
            $("#txtMagicpinTakeAway").attr("disabled", "disabled");


            $("#txtCashTakeAway").val(Math.round(parseFloat($("#txtFinalAmount").val()), 2));
            $("#txtCardTakeAway").val("0");
            $("#txtPaytmTakeAway").val("0");
            $("#txtVoucherTakeAway").val("0");
            $("#txtOnlineTakeAway").val("0");
            $("#txtSwiggyTakeAway").val("0");
            $("#txtZomatoTakeAway").val("0");
            $("#txtUberTakeAway").val("0");
            $("#txtOnlineKakaTakeAway").val("0");
            $("#txtOwnerTakeAway").val("0");
            $("#txtCreditTakeAway").val("0");
            $("#txtMagicpinTakeAway").val("0");

            $("#dvMagicpinTakeAway").prop("style", "display:none");
            $("#dvCashTakeAway").removeAttr("style", "display:none");
            $("#dvCardTakeAway").prop("style", "display:none");
            $("#dvPaytmTakeAway").prop("style", "display:none");
            $("#dvVoucherTakeAway").prop("style", "display:none");
            $("#dvOnlineTakeAway").prop("style", "display:none");
            $("#dvSwiggyTakeAway").prop("style", "display:none");
            $("#dvZomatoTakeAway").prop("style", "display:none");
            $("#dvUberTakeAway").prop("style", "display:none");
            $("#dvOnlineKakaTakeAway").prop("style", "display:none");
            $("#dvOwnerTakeAway").prop("style", "display:none");
            $("#dvCreditTakeAway").prop("style", "display:none");
            $("#txtDabbasWalaTakeAway").attr("disabled", "disabled");
            $("#dvDabbasWalaTakeAway").prop("style", "display:none");
            $("#txtDabbasWalaTakeAway").val("0");

            recievedTakeAwayAmount();
        }
        if (a == "Magicpin") {
            $("#txtCardTakeAway").attr("disabled", "disabled");
            $("#txtCashTakeAway").attr("disabled", "disabled");
            $("#txtPaytmTakeAway").attr("disabled", "disabled");
            $("#txtVoucherTakeAway").attr("disabled", "disabled");
            $("#txtOnlineTakeAway").attr("disabled", "disabled");
            $("#txtSwiggyTakeAway").attr("disabled", "disabled");
            $("#txtZomatoTakeAway").attr("disabled", "disabled");
            $("#txtUberTakeAway").attr("disabled", "disabled");
            $("#txtOnlineKakaTakeAway").attr("disabled", "disabled");
            $("#txtOwnerTakeAway").attr("disabled", "disabled");
            $("#txtCreditTakeAway").attr("disabled", "disabled");
            $("#txtMagicpinTakeAway").attr("disabled", "disabled");
           
            $("#txtCashTakeAway").val("0");
            $("#txtCardTakeAway").val("0");
            $("#txtPaytmTakeAway").val("0");
            $("#txtVoucherTakeAway").val("0");
            $("#txtOnlineTakeAway").val("0");
            $("#txtSwiggyTakeAway").val("0");
            $("#txtZomatoTakeAway").val("0");
            $("#txtUberTakeAway").val("0");
            $("#txtOnlineKakaTakeAway").val("0");
            $("#txtOwnerTakeAway").val("0");
            $("#txtCreditTakeAway").val("0");
            $("#txtMagicpinTakeAway").val(Math.round(parseFloat($("#txtFinalAmount").val()), 2));

            $("#txtDabbasWalaTakeAway").attr("disabled", "disabled");
            $("#dvDabbasWalaTakeAway").prop("style", "display:none");
            $("#txtDabbasWalaTakeAway").val("0");

            $("#dvMagicpinTakeAway").removeAttr("style", "display:none");
            $("#dvCashTakeAway").prop("style", "display:none");
            $("#dvCardTakeAway").prop("style", "display:none");
            $("#dvPaytmTakeAway").prop("style", "display:none");
            $("#dvVoucherTakeAway").prop("style", "display:none");
            $("#dvOnlineTakeAway").prop("style", "display:none");
            $("#dvSwiggyTakeAway").prop("style", "display:none");
            $("#dvZomatoTakeAway").prop("style", "display:none");
            $("#dvUberTakeAway").prop("style", "display:none");
            $("#dvOnlineKakaTakeAway").prop("style", "display:none");
            $("#dvOwnerTakeAway").prop("style", "display:none");
            $("#dvCreditTakeAway").prop("style", "display:none");
            recievedTakeAwayAmount();
        }
        if (a == "Card") {
            $("#txtCardTakeAway").attr("disabled", "disabled");
            $("#txtCashTakeAway").attr("disabled", "disabled");
            $("#txtPaytmTakeAway").attr("disabled", "disabled");
            $("#txtVoucherTakeAway").attr("disabled", "disabled");
            $("#txtOnlineTakeAway").attr("disabled", "disabled");
            $("#txtSwiggyTakeAway").attr("disabled", "disabled");
            $("#txtZomatoTakeAway").attr("disabled", "disabled");
            $("#txtUberTakeAway").attr("disabled", "disabled");
            $("#txtOnlineKakaTakeAway").attr("disabled", "disabled");
            $("#txtOwnerTakeAway").attr("disabled", "disabled");
            $("#txtCreditTakeAway").attr("disabled", "disabled");
            $("#txtMagicpinTakeAway").attr("disabled", "disabled");
            $("#txtMagicpinTakeAway").attr("disabled", "disabled");

            $("#txtDabbasWalaTakeAway").attr("disabled", "disabled");
            $("#dvDabbasWalaTakeAway").prop("style", "display:none");
            $("#txtDabbasWalaTakeAway").val("0");

            $("#txtCashTakeAway").val("0");
            $("#txtCardTakeAway").val(Math.round(parseFloat($("#txtFinalAmount").val()), 2));
            $("#txtPaytmTakeAway").val("0");
            $("#txtVoucherTakeAway").val("0");
            $("#txtOnlineTakeAway").val("0");
            $("#txtSwiggyTakeAway").val("0");
            $("#txtZomatoTakeAway").val("0");
            $("#txtUberTakeAway").val("0");
            $("#txtOnlineKakaTakeAway").val("0");
            $("#txtOwnerTakeAway").val("0");
            $("#txtCreditTakeAway").val("0");
           
            $("#txtMagicpinTakeAway").val("0");           
            $("#dvMagicpinTakeAway").prop("style", "display:none");
            $("#dvCashTakeAway").prop("style", "display:none");
            $("#dvCardTakeAway").removeAttr("style", "display:none");
            $("#dvPaytmTakeAway").prop("style", "display:none");
            $("#dvVoucherTakeAway").prop("style", "display:none");
            $("#dvOnlineTakeAway").prop("style", "display:none");
            $("#dvSwiggyTakeAway").prop("style", "display:none");
            $("#dvZomatoTakeAway").prop("style", "display:none");
            $("#dvUberTakeAway").prop("style", "display:none");
            $("#dvOnlineKakaTakeAway").prop("style", "display:none");
            $("#dvOwnerTakeAway").prop("style", "display:none");
            $("#dvCreditTakeAway").prop("style", "display:none");
            recievedTakeAwayAmount();
        }
        if (a == "Paytm") {
            $("#txtCardTakeAway").attr("disabled", "disabled");
            $("#txtCashTakeAway").attr("disabled", "disabled");
            $("#txtPaytmTakeAway").attr("disabled", "disabled");
            $("#txtVoucherTakeAway").attr("disabled", "disabled");
            $("#txtOnlineTakeAway").attr("disabled", "disabled");
            $("#txtSwiggyTakeAway").attr("disabled", "disabled");
            $("#txtZomatoTakeAway").attr("disabled", "disabled");
            $("#txtUberTakeAway").attr("disabled", "disabled");
            $("#txtOnlineKakaTakeAway").attr("disabled", "disabled");
            $("#txtOwnerTakeAway").attr("disabled", "disabled");
            $("#txtCreditTakeAway").attr("disabled", "disabled");
            $("#txtMagicpinTakeAway").attr("disabled", "disabled");

            $("#txtDabbasWalaTakeAway").attr("disabled", "disabled");
            $("#dvDabbasWalaTakeAway").prop("style", "display:none");
            $("#txtDabbasWalaTakeAway").val("0");

            $("#txtCashTakeAway").val("0");
            $("#txtCardTakeAway").val("0");
            $("#txtPaytmTakeAway").val(Math.round(parseFloat($("#txtFinalAmount").val()), 2));
            $("#txtVoucherTakeAway").val("0");
            $("#txtOnlineTakeAway").val("0");
            $("#txtSwiggyTakeAway").val("0");
            $("#txtZomatoTakeAway").val("0");
            $("#txtUberTakeAway").val("0");
            $("#txtOnlineKakaTakeAway").val("0");
            $("#txtOwnerTakeAway").val("0");
            $("#txtCreditTakeAway").val("0");
            $("#txtMagicpinTakeAway").val("0");

            $("#dvMagicpinTakeAway").prop("style", "display:none");
            $("#dvCashTakeAway").prop("style", "display:none");
            $("#dvCardTakeAway").prop("style", "display:none");
            $("#dvPaytmTakeAway").removeAttr("style", "display:none");
            $("#dvVoucherTakeAway").prop("style", "display:none");
            $("#dvOnlineTakeAway").prop("style", "display:none");
            $("#dvSwiggyTakeAway").prop("style", "display:none");
            $("#dvZomatoTakeAway").prop("style", "display:none");
            $("#dvUberTakeAway").prop("style", "display:none");
            $("#dvOnlineKakaTakeAway").prop("style", "display:none");
            $("#dvOwnerTakeAway").prop("style", "display:none");
            $("#dvCreditTakeAway").prop("style", "display:none");
            recievedTakeAwayAmount();
        }
        if (a == "Voucher") {
            $("#txtCardTakeAway").attr("disabled", "disabled");
            $("#txtCashTakeAway").attr("disabled", "disabled");
            $("#txtPaytmTakeAway").attr("disabled", "disabled");
            $("#txtVoucherTakeAway").attr("disabled", "disabled");
            $("#txtOnlineTakeAway").attr("disabled", "disabled");
            $("#txtSwiggyTakeAway").attr("disabled", "disabled");
            $("#txtZomatoTakeAway").attr("disabled", "disabled");
            $("#txtUberTakeAway").attr("disabled", "disabled");
            $("#txtOnlineKakaTakeAway").attr("disabled", "disabled");
            $("#txtOwnerTakeAway").attr("disabled", "disabled");
            $("#txtCreditTakeAway").attr("disabled", "disabled");
            $("#txtMagicpinTakeAway").attr("disabled", "disabled");

            $("#txtDabbasWalaTakeAway").attr("disabled", "disabled");
            $("#dvDabbasWalaTakeAway").prop("style", "display:none");
            $("#txtDabbasWalaTakeAway").val("0");

            $("#txtCashTakeAway").val("0");
            $("#txtCardTakeAway").val("0");
            $("#txtPaytmTakeAway").val("0");
            $("#txtVoucherTakeAway").val(Math.round(parseFloat($("#txtFinalAmount").val()), 2));
            $("#txtOnlineTakeAway").val("0");
            $("#txtSwiggyTakeAway").val("0");
            $("#txtZomatoTakeAway").val("0");
            $("#txtUberTakeAway").val("0");
            $("#txtOnlineKakaTakeAway").val("0");
            $("#txtOwnerTakeAway").val("0");
            $("#txtCreditTakeAway").val("0");
            $("#txtMagicpinTakeAway").val("0");

            $("#dvMagicpinTakeAway").prop("style", "display:none");
            $("#dvCashTakeAway").prop("style", "display:none");
            $("#dvCardTakeAway").prop("style", "display:none");
            $("#dvPaytmTakeAway").prop("style", "display:none");
            $("#dvVoucherTakeAway").removeAttr("style", "display:none");
            $("#dvOnlineTakeAway").prop("style", "display:none");
            $("#dvSwiggyTakeAway").prop("style", "display:none");
            $("#dvZomatoTakeAway").prop("style", "display:none");
            $("#dvUberTakeAway").prop("style", "display:none");
            $("#dvOnlineKakaTakeAway").prop("style", "display:none");
            $("#dvOwnerTakeAway").prop("style", "display:none");
            $("#dvCreditTakeAway").prop("style", "display:none");
            recievedTakeAwayAmount();
        }
        if (a == "Online") {
            $("#txtCardTakeAway").attr("disabled", "disabled");
            $("#txtCashTakeAway").attr("disabled", "disabled");
            $("#txtPaytmTakeAway").attr("disabled", "disabled");
            $("#txtVoucherTakeAway").attr("disabled", "disabled");
            $("#txtOnlineTakeAway").attr("disabled", "disabled");
            $("#txtSwiggyTakeAway").attr("disabled", "disabled");
            $("#txtZomatoTakeAway").attr("disabled", "disabled");
            $("#txtUberTakeAway").attr("disabled", "disabled");
            $("#txtOnlineKakaTakeAway").attr("disabled", "disabled");
            $("#txtOwnerTakeAway").attr("disabled", "disabled");
            $("#txtCreditTakeAway").attr("disabled", "disabled");
            $("#txtMagicpinTakeAway").attr("disabled", "disabled");

            $("#txtDabbasWalaTakeAway").attr("disabled", "disabled");
            $("#dvDabbasWalaTakeAway").prop("style", "display:none");
            $("#txtDabbasWalaTakeAway").val("0");

            $("#txtCashTakeAway").val("0");
            $("#txtCardTakeAway").val("0");
            $("#txtPaytmTakeAway").val("0");
            $("#txtVoucherTakeAway").val("0");
            $("#txtOnlineTakeAway").val(Math.round(parseFloat($("#txtFinalAmount").val()), 2));
            $("#txtSwiggyTakeAway").val("0");
            $("#txtZomatoTakeAway").val("0");
            $("#txtUberTakeAway").val("0");
            $("#txtOnlineKakaTakeAway").val("0");
            $("#txtOwnerTakeAway").val("0");
            $("#txtCreditTakeAway").val("0");
            $("#txtMagicpinTakeAway").val("0");

            $("#dvMagicpinTakeAway").prop("style", "display:none");
            $("#dvCashTakeAway").prop("style", "display:none");
            $("#dvCardTakeAway").prop("style", "display:none");
            $("#dvPaytmTakeAway").prop("style", "display:none");
            $("#dvVoucherTakeAway").prop("style", "display:none");
            $("#dvOnlineTakeAway").removeAttr("style", "display:none");
            $("#dvSwiggyTakeAway").prop("style", "display:none");
            $("#dvZomatoTakeAway").prop("style", "display:none");
            $("#dvUberTakeAway").prop("style", "display:none");
            $("#dvOnlineKakaTakeAway").prop("style", "display:none");
            $("#dvOwnerTakeAway").prop("style", "display:none");
            $("#dvCreditTakeAway").prop("style", "display:none");
            recievedTakeAwayAmount();
        }
        if (a == "Swiggy") {
            $("#txtCardTakeAway").attr("disabled", "disabled");
            $("#txtCashTakeAway").attr("disabled", "disabled");
            $("#txtPaytmTakeAway").attr("disabled", "disabled");
            $("#txtVoucherTakeAway").attr("disabled", "disabled");
            $("#txtOnlineTakeAway").attr("disabled", "disabled");
            $("#txtSwiggyTakeAway").attr("disabled", "disabled");
            $("#txtZomatoTakeAway").attr("disabled", "disabled");
            $("#txtUberTakeAway").attr("disabled", "disabled");
            $("#txtOnlineKakaTakeAway").attr("disabled", "disabled");
            $("#txtOwnerTakeAway").attr("disabled", "disabled");
            $("#txtCreditTakeAway").attr("disabled", "disabled");
            $("#txtMagicpinTakeAway").attr("disabled", "disabled");

            $("#txtDabbasWalaTakeAway").attr("disabled", "disabled");
            $("#dvDabbasWalaTakeAway").prop("style", "display:none");
            $("#txtDabbasWalaTakeAway").val("0");

            $("#txtCashTakeAway").val("0");
            $("#txtCardTakeAway").val("0");
            $("#txtPaytmTakeAway").val("0");
            $("#txtVoucherTakeAway").val("0");
            $("#txtOnlineTakeAway").val("0");
            $("#txtSwiggyTakeAway").val(Math.round(parseFloat($("#txtFinalAmount").val()), 2));
            $("#txtZomatoTakeAway").val("0");
            $("#txtUberTakeAway").val("0");
            $("#txtOnlineKakaTakeAway").val("0");
            $("#txtOwnerTakeAway").val("0");
            $("#txtCreditTakeAway").val("0");
            $("#txtMagicpinTakeAway").val("0");

            $("#dvMagicpinTakeAway").prop("style", "display:none");
            $("#dvCashTakeAway").prop("style", "display:none");
            $("#dvCardTakeAway").prop("style", "display:none");
            $("#dvPaytmTakeAway").prop("style", "display:none");
            $("#dvVoucherTakeAway").prop("style", "display:none");
            $("#dvOnlineTakeAway").prop("style", "display:none");
            $("#dvSwiggyTakeAway").removeAttr("style", "display:none");
            $("#dvZomatoTakeAway").prop("style", "display:none");
            $("#dvUberTakeAway").prop("style", "display:none");
            $("#dvOnlineKakaTakeAway").prop("style", "display:none");
            $("#dvOwnerTakeAway").prop("style", "display:none");
            $("#dvCreditTakeAway").prop("style", "display:none");
            recievedTakeAwayAmount();
        }
        if (a == "Zomato") {
            $("#txtCardTakeAway").attr("disabled", "disabled");
            $("#txtCashTakeAway").attr("disabled", "disabled");
            $("#txtPaytmTakeAway").attr("disabled", "disabled");
            $("#txtVoucherTakeAway").attr("disabled", "disabled");
            $("#txtOnlineTakeAway").attr("disabled", "disabled");
            $("#txtSwiggyTakeAway").attr("disabled", "disabled");
            $("#txtZomatoTakeAway").attr("disabled", "disabled");
            $("#txtUberTakeAway").attr("disabled", "disabled");
            $("#txtOnlineKakaTakeAway").attr("disabled", "disabled");
            $("#txtOwnerTakeAway").attr("disabled", "disabled");
            $("#txtCreditTakeAway").attr("disabled", "disabled");
            $("#txtMagicpinTakeAway").attr("disabled", "disabled");

            $("#txtDabbasWalaTakeAway").attr("disabled", "disabled");
            $("#dvDabbasWalaTakeAway").prop("style", "display:none");
            $("#txtDabbasWalaTakeAway").val("0");

            $("#txtCashTakeAway").val("0");
            $("#txtCardTakeAway").val("0");
            $("#txtPaytmTakeAway").val("0");
            $("#txtVoucherTakeAway").val("0");
            $("#txtOnlineTakeAway").val("0");
            $("#txtSwiggyTakeAway").val("0");
            $("#txtZomatoTakeAway").val(Math.round(parseFloat($("#txtFinalAmount").val()), 2));
            $("#txtUberTakeAway").val("0");
            $("#txtOnlineKakaTakeAway").val("0");
            $("#txtOwnerTakeAway").val("0");
            $("#txtCreditTakeAway").val("0");
            $("#txtMagicpinTakeAway").val("0");

            $("#dvMagicpinTakeAway").prop("style", "display:none");
            $("#dvCashTakeAway").prop("style", "display:none");
            $("#dvCardTakeAway").prop("style", "display:none");
            $("#dvPaytmTakeAway").prop("style", "display:none");
            $("#dvVoucherTakeAway").prop("style", "display:none");
            $("#dvOnlineTakeAway").prop("style", "display:none");
            $("#dvSwiggyTakeAway").prop("style", "display:none");
            $("#dvZomatoTakeAway").removeAttr("style", "display:none");
            $("#dvUberTakeAway").prop("style", "display:none");
            $("#dvOnlineKakaTakeAway").prop("style", "display:none");
            $("#dvOwnerTakeAway").prop("style", "display:none");
            $("#dvCreditTakeAway").prop("style", "display:none");
            recievedTakeAwayAmount();
        }

        if (a == "DabbasWala") {
            $("#txtCardTakeAway").attr("disabled", "disabled");
            $("#txtCashTakeAway").attr("disabled", "disabled");
            $("#txtPaytmTakeAway").attr("disabled", "disabled");
            $("#txtVoucherTakeAway").attr("disabled", "disabled");
            $("#txtOnlineTakeAway").attr("disabled", "disabled");
            $("#txtSwiggyTakeAway").attr("disabled", "disabled");
            $("#txtZomatoTakeAway").attr("disabled", "disabled");
            $("#txtUberTakeAway").attr("disabled", "disabled");
            $("#txtOnlineKakaTakeAway").attr("disabled", "disabled");
            $("#txtOwnerTakeAway").attr("disabled", "disabled");
            $("#txtCreditTakeAway").attr("disabled", "disabled");
            $("#txtMagicpinTakeAway").attr("disabled", "disabled");
            
            $("#txtDabbasWalaTakeAway").attr("disabled", "disabled");
            $("#dvDabbasWalaTakeAway").removeAttr("style", "display:none");
            $("#txtDabbasWalaTakeAway").val(Math.round(parseFloat($("#txtFinalAmount").val()), 2));

            $("#txtCashTakeAway").val("0");
            $("#txtCardTakeAway").val("0");
            $("#txtPaytmTakeAway").val("0");
            $("#txtVoucherTakeAway").val("0");
            $("#txtOnlineTakeAway").val("0");
            $("#txtSwiggyTakeAway").val("0");
            $("#txtZomatoTakeAway").val("0");
            $("#txtUberTakeAway").val("0");
            $("#txtOnlineKakaTakeAway").val("0");
            $("#txtOwnerTakeAway").val("0");
            $("#txtCreditTakeAway").val("0");
            $("#txtMagicpinTakeAway").val("0");

            $("#dvMagicpinTakeAway").prop("style", "display:none");
            $("#dvCashTakeAway").prop("style", "display:none");
            $("#dvCardTakeAway").prop("style", "display:none");
            $("#dvPaytmTakeAway").prop("style", "display:none");
            $("#dvVoucherTakeAway").prop("style", "display:none");
            $("#dvOnlineTakeAway").prop("style", "display:none");
            $("#dvSwiggyTakeAway").prop("style", "display:none");
            $("#dvZomatoTakeAway").prop("style", "display:none");
            $("#dvUberTakeAway").prop("style", "display:none");
            $("#dvOnlineKakaTakeAway").prop("style", "display:none");
            $("#dvOwnerTakeAway").prop("style", "display:none");
            $("#dvCreditTakeAway").prop("style", "display:none");
            recievedTakeAwayAmount();
        }

        if (a == "Uber") {
            $("#txtCardTakeAway").attr("disabled", "disabled");
            $("#txtCashTakeAway").attr("disabled", "disabled");
            $("#txtPaytmTakeAway").attr("disabled", "disabled");
            $("#txtVoucherTakeAway").attr("disabled", "disabled");
            $("#txtOnlineTakeAway").attr("disabled", "disabled");
            $("#txtSwiggyTakeAway").attr("disabled", "disabled");
            $("#txtZomatoTakeAway").attr("disabled", "disabled");
            $("#txtUberTakeAway").attr("disabled", "disabled");
            $("#txtOnlineKakaTakeAway").attr("disabled", "disabled");
            $("#txtOwnerTakeAway").attr("disabled", "disabled");
            $("#txtCreditTakeAway").attr("disabled", "disabled");
            $("#txtMagicpinTakeAway").attr("disabled", "disabled");

            $("#txtDabbasWalaTakeAway").attr("disabled", "disabled");
            $("#dvDabbasWalaTakeAway").prop("style", "display:none");
            $("#txtDabbasWalaTakeAway").val("0");

            $("#txtCashTakeAway").val("0");
            $("#txtCardTakeAway").val("0");
            $("#txtPaytmTakeAway").val("0");
            $("#txtVoucherTakeAway").val("0");
            $("#txtOnlineTakeAway").val("0");
            $("#txtSwiggyTakeAway").val("0");
            $("#txtZomatoTakeAway").val("0");
            $("#txtUberTakeAway").val(Math.round(parseFloat($("#txtFinalAmount").val()), 2));
            $("#txtOnlineKakaTakeAway").val("0");
            $("#txtOwnerTakeAway").val("0");
            $("#txtCreditTakeAway").val("0");
            $("#txtMagicpinTakeAway").val("0");

            $("#dvMagicpinTakeAway").prop("style", "display:none");
            $("#dvCashTakeAway").prop("style", "display:none");
            $("#dvCardTakeAway").prop("style", "display:none");
            $("#dvPaytmTakeAway").prop("style", "display:none");
            $("#dvVoucherTakeAway").prop("style", "display:none");
            $("#dvOnlineTakeAway").prop("style", "display:none");
            $("#dvSwiggyTakeAway").prop("style", "display:none");
            $("#dvZomatoTakeAway").prop("style", "display:none");
            $("#dvUberTakeAway").removeAttr("style", "display:none");
            $("#dvOnlineKakaTakeAway").prop("style", "display:none");
            $("#dvOwnerTakeAway").prop("style", "display:none");
            $("#dvCreditTakeAway").prop("style", "display:none");
            recievedTakeAwayAmount();
        }
        if (a == "OnlineKaka") {
            $("#txtCardTakeAway").attr("disabled", "disabled");
            $("#txtCashTakeAway").attr("disabled", "disabled");
            $("#txtPaytmTakeAway").attr("disabled", "disabled");
            $("#txtVoucherTakeAway").attr("disabled", "disabled");
            $("#txtOnlineTakeAway").attr("disabled", "disabled");
            $("#txtSwiggyTakeAway").attr("disabled", "disabled");
            $("#txtZomatoTakeAway").attr("disabled", "disabled");
            $("#txtUberTakeAway").attr("disabled", "disabled");
            $("#txtOnlineKakaTakeAway").attr("disabled", "disabled");
            $("#txtOwnerTakeAway").attr("disabled", "disabled");
            $("#txtCreditTakeAway").attr("disabled", "disabled");
            $("#txtMagicpinTakeAway").attr("disabled", "disabled");

            $("#txtDabbasWalaTakeAway").attr("disabled", "disabled");
            $("#dvDabbasWalaTakeAway").prop("style", "display:none");
            $("#txtDabbasWalaTakeAway").val("0");

            $("#txtCashTakeAway").val("0");
            $("#txtCardTakeAway").val("0");
            $("#txtPaytmTakeAway").val("0");
            $("#txtVoucherTakeAway").val("0");
            $("#txtOnlineTakeAway").val("0");
            $("#txtSwiggyTakeAway").val("0");
            $("#txtZomatoTakeAway").val("0");
            $("#txtUberTakeAway").val("0");
            $("#txtOnlineKakaTakeAway").val(Math.round(parseFloat($("#txtFinalAmount").val()), 2));
            $("#txtOwnerTakeAway").val("0");
            $("#txtCreditTakeAway").val("0");
            $("#txtMagicpinTakeAway").val("0");

            $("#dvMagicpinTakeAway").prop("style", "display:none");
            $("#dvCashTakeAway").prop("style", "display:none");
            $("#dvCardTakeAway").prop("style", "display:none");
            $("#dvPaytmTakeAway").prop("style", "display:none");
            $("#dvVoucherTakeAway").prop("style", "display:none");
            $("#dvOnlineTakeAway").prop("style", "display:none");
            $("#dvSwiggyTakeAway").prop("style", "display:none");
            $("#dvZomatoTakeAway").prop("style", "display:none");
            $("#dvUberTakeAway").prop("style", "display:none");
            $("#dvOnlineKakaTakeAway").removeAttr("style", "display:none");
            $("#dvOwnerTakeAway").prop("style", "display:none");
            $("#dvCreditTakeAway").prop("style", "display:none");
            recievedTakeAwayAmount();
        }
        if (a == "Owner") {
            $("#txtCardTakeAway").attr("disabled", "disabled");
            $("#txtCashTakeAway").attr("disabled", "disabled");
            $("#txtPaytmTakeAway").attr("disabled", "disabled");
            $("#txtVoucherTakeAway").attr("disabled", "disabled");
            $("#txtOnlineTakeAway").attr("disabled", "disabled");
            $("#txtSwiggyTakeAway").attr("disabled", "disabled");
            $("#txtZomatoTakeAway").attr("disabled", "disabled");
            $("#txtUberTakeAway").attr("disabled", "disabled");
            $("#txtOnlineKakaTakeAway").attr("disabled", "disabled");
            $("#txtOwnerTakeAway").attr("disabled", "disabled");
            $("#txtCreditTakeAway").attr("disabled", "disabled");
            $("#txtMagicpinTakeAway").attr("disabled", "disabled");

            $("#txtDabbasWalaTakeAway").attr("disabled", "disabled");
            $("#dvDabbasWalaTakeAway").prop("style", "display:none");
            $("#txtDabbasWalaTakeAway").val("0");

            $("#txtCashTakeAway").val("0");
            $("#txtCardTakeAway").val("0");
            $("#txtPaytmTakeAway").val("0");
            $("#txtVoucherTakeAway").val("0");
            $("#txtOnlineTakeAway").val("0");
            $("#txtSwiggyTakeAway").val("0");
            $("#txtZomatoTakeAway").val("0");
            $("#txtUberTakeAway").val("0");
            $("#txtOnlineKakaTakeAway").val("0");
            $("#txtOwnerTakeAway").val(Math.round(parseFloat($("#txtFinalAmount").val()), 2));
            $("#txtCreditTakeAway").val("0");
            $("#txtMagicpinTakeAway").val("0");

            $("#dvMagicpinTakeAway").prop("style", "display:none");
            $("#dvCashTakeAway").prop("style", "display:none");
            $("#dvCardTakeAway").prop("style", "display:none");
            $("#dvPaytmTakeAway").prop("style", "display:none");
            $("#dvVoucherTakeAway").prop("style", "display:none");
            $("#dvOnlineTakeAway").prop("style", "display:none");
            $("#dvSwiggyTakeAway").prop("style", "display:none");
            $("#dvZomatoTakeAway").prop("style", "display:none");
            $("#dvUberTakeAway").prop("style", "display:none");
            $("#dvOnlineKakaTakeAway").prop("style", "display:none");
            $("#dvOwnerTakeAway").removeAttr("style", "display:none");
            $("#dvCreditTakeAway").prop("style", "display:none");
            recievedTakeAwayAmount();
        }
        if (a == "Credit") {
            $("#txtCardTakeAway").attr("disabled", "disabled");
            $("#txtCashTakeAway").attr("disabled", "disabled");
            $("#txtPaytmTakeAway").attr("disabled", "disabled");
            $("#txtVoucherTakeAway").attr("disabled", "disabled");
            $("#txtOnlineTakeAway").attr("disabled", "disabled");
            $("#txtSwiggyTakeAway").attr("disabled", "disabled");
            $("#txtZomatoTakeAway").attr("disabled", "disabled");
            $("#txtUberTakeAway").attr("disabled", "disabled");
            $("#txtOnlineKakaTakeAway").attr("disabled", "disabled");
            $("#txtOwnerTakeAway").attr("disabled", "disabled");
            $("#txtCreditTakeAway").attr("disabled", "disabled");
            $("#txtMagicpinTakeAway").attr("disabled", "disabled");

            $("#txtDabbasWalaTakeAway").attr("disabled", "disabled");
            $("#dvDabbasWalaTakeAway").prop("style", "display:none");
            $("#txtDabbasWalaTakeAway").val("0");

            $("#txtCashTakeAway").val("0");
            $("#txtCardTakeAway").val("0");
            $("#txtPaytmTakeAway").val("0");
            $("#txtVoucherTakeAway").val("0");
            $("#txtOnlineTakeAway").val("0");
            $("#txtSwiggyTakeAway").val("0");
            $("#txtZomatoTakeAway").val("0");
            $("#txtUberTakeAway").val("0");
            $("#txtOnlineKakaTakeAway").val("0");
            $("#txtOwnerTakeAway").val("0");
            $("#txtCreditTakeAway").val(Math.round(parseFloat($("#txtFinalAmount").val()), 2));
            $("#txtMagicpinTakeAway").val("0");

            $("#dvMagicpinTakeAway").prop("style", "display:none");
            $("#dvCashTakeAway").prop("style", "display:none");
            $("#dvCardTakeAway").prop("style", "display:none");
            $("#dvPaytmTakeAway").prop("style", "display:none");
            $("#dvVoucherTakeAway").prop("style", "display:none");
            $("#dvOnlineTakeAway").prop("style", "display:none");
            $("#dvSwiggyTakeAway").prop("style", "display:none");
            $("#dvZomatoTakeAway").prop("style", "display:none");
            $("#dvUberTakeAway").prop("style", "display:none");
            $("#dvOnlineKakaTakeAway").prop("style", "display:none");
            $("#dvOwnerTakeAway").prop("style", "display:none");
            $("#dvCreditTakeAway").removeAttr("style", "display:none");
            recievedTakeAwayAmount();
        }

        if (a == "Credit") {
            $("#txtCardTakeAway").attr("disabled", "disabled");
            $("#txtCashTakeAway").attr("disabled", "disabled");
            $("#txtPaytmTakeAway").attr("disabled", "disabled");
            $("#txtVoucherTakeAway").attr("disabled", "disabled");
            $("#txtOnlineTakeAway").attr("disabled", "disabled");
            $("#txtSwiggyTakeAway").attr("disabled", "disabled");
            $("#txtZomatoTakeAway").attr("disabled", "disabled");
            $("#txtUberTakeAway").attr("disabled", "disabled");
            $("#txtOnlineKakaTakeAway").attr("disabled", "disabled");
            $("#txtOwnerTakeAway").attr("disabled", "disabled");
            $("#txtCreditTakeAway").attr("disabled", "disabled");
            $("#txtMagicpinTakeAway").attr("disabled", "disabled");

            $("#txtDabbasWalaTakeAway").attr("disabled", "disabled");
            $("#dvDabbasWalaTakeAway").removeAttr("style", "display:none");
            $("#txtDabbasWalaTakeAway").val(Math.round(parseFloat($("#txtFinalAmount").val()), 2));

            $("#txtCashTakeAway").val("0");
            $("#txtCardTakeAway").val("0");
            $("#txtPaytmTakeAway").val("0");
            $("#txtVoucherTakeAway").val("0");
            $("#txtOnlineTakeAway").val("0");
            $("#txtSwiggyTakeAway").val("0");
            $("#txtZomatoTakeAway").val("0");
            $("#txtUberTakeAway").val("0");
            $("#txtOnlineKakaTakeAway").val("0");
            $("#txtOwnerTakeAway").val("0");
            $("#txtCreditTakeAway").val("0");
            $("#txtMagicpinTakeAway").val("0");

            $("#dvMagicpinTakeAway").prop("style", "display:none");
            $("#dvCashTakeAway").prop("style", "display:none");
            $("#dvCardTakeAway").prop("style", "display:none");
            $("#dvPaytmTakeAway").prop("style", "display:none");
            $("#dvVoucherTakeAway").prop("style", "display:none");
            $("#dvOnlineTakeAway").prop("style", "display:none");
            $("#dvSwiggyTakeAway").prop("style", "display:none");
            $("#dvZomatoTakeAway").prop("style", "display:none");
            $("#dvUberTakeAway").prop("style", "display:none");
            $("#dvOnlineKakaTakeAway").prop("style", "display:none");
            $("#dvOwnerTakeAway").prop("style", "display:none");
            $("#dvCreditTakeAway").prop("style", "display:none");
            recievedTakeAwayAmount();
        }

        if (a == "All") {
            $("#txtCardTakeAway").removeAttr("disabled", "disabled");
            $("#txtCashTakeAway").removeAttr("disabled", "disabled");
            $("#txtPaytmTakeAway").removeAttr("disabled", "disabled");
            $("#txtVoucherTakeAway").removeAttr("disabled", "disabled");
            $("#txtOnlineTakeAway").removeAttr("disabled", "disabled");
            $("#txtSwiggyTakeAway").removeAttr("disabled", "disabled");
            $("#txtZomatoTakeAway").removeAttr("disabled", "disabled");
            $("#txtUberTakeAway").removeAttr("disabled", "disabled");
            $("#txtOnlineKakaTakeAway").removeAttr("disabled", "disabled");
            $("#txtOwnerTakeAway").removeAttr("disabled", "disabled");
            $("#txtCreditTakeAway").removeAttr("disabled", "disabled");
            $("#txtMagicpinTakeAway").removeAttr("disabled", "disabled");

            $("#txtDabbasWalaTakeAway").removeAttr("disabled", "disabled");
            $("#dvDabbasWalaTakeAway").removeAttr("style", "display:none");
            $("#txtDabbasWalaTakeAway").val("0");

            $("#txtCashTakeAway").val("0");
            $("#txtCardTakeAway").val("0");
            $("#txtPaytmTakeAway").val("0");
            $("#txtVoucherTakeAway").val("0");
            $("#txtOnlineTakeAway").val("0");
            $("#txtSwiggyTakeAway").val("0");
            $("#txtZomatoTakeAway").val("0");
            $("#txtUberTakeAway").val("0");
            $("#txtOnlineKakaTakeAway").val("0");
            $("#txtOwnerTakeAway").val("0");
            $("#txtCreditTakeAway").val("0");
            $("#txtMagicpinTakeAway").val("0");

            $("#dvMagicpinTakeAway").removeAttr("style", "display:none");
            $("#dvCashTakeAway").removeAttr("style", "display:none");
            $("#dvCardTakeAway").removeAttr("style", "display:none");
            $("#dvPaytmTakeAway").removeAttr("style", "display:none");
            $("#dvVoucherTakeAway").removeAttr("style", "display:none");
            $("#dvOnlineTakeAway").removeAttr("style", "display:none");
            $("#dvSwiggyTakeAway").removeAttr("style", "display:none");
            $("#dvZomatoTakeAway").removeAttr("style", "display:none");
            $("#dvUberTakeAway").removeAttr("style", "display:none");
            $("#dvOnlineKakaTakeAway").removeAttr("style", "display:none");
            $("#dvOwnerTakeAway").removeAttr("style", "display:none");
            $("#dvCreditTakeAway").removeAttr("style", "display:none");
        }

    })
});

function openPaymentSettlePopup(IdentityID, bookingId, TotalAmount) {

    $('#hfOrderId').val(bookingId);
    $('#txtFinalAmount').val(TotalAmount);
    $("#txtCash").prop("disabled", "disabled");
    $("#txtMagicpin").prop("disabled", "disabled");
    $("#txtCard").prop("disabled", "disabled");
    $("#txtPaytm").prop("disabled", "disabled");
    $("#txtVoucher").prop("disabled", "disabled");
    $("#txtOnline").prop("disabled", "disabled");
    $("#txtRecievedAmount").prop("disabled", "disabled");
    $("#txtSwiggy").attr("disabled", "disabled");
    $("#txtZomato").attr("disabled", "disabled");
    $("#txtDabbasWala").attr("disabled", "disabled");

    $("#txtUber").attr("disabled", "disabled");
    $("#txtOnlineKaka").attr("disabled", "disabled");
    $("#txtOwner").attr("disabled", "disabled");
    $("#txtCredit").attr("disabled", "disabled");
    $("#dvCash").prop("style", "display:none");
    $("#dvMagicpin").prop("style", "display:none");
    $("#dvCard").prop("style", "display:none");
    $("#dvPaytm").prop("style", "display:none");
    $("#dvVoucher").prop("style", "display:none");
    $("#dvOnline").prop("style", "display:none");
    $("#dvSwiggy").prop("style", "display:none");
    $("#dvZomato").prop("style", "display:none");
    $("#dvDabbasWala").prop("style", "display:none");
    $("#dvUber").prop("style", "display:none");
    $("#dvOnlineKaka").prop("style", "display:none");
    $("#dvOwner").prop("style", "display:none");
    $("#dvCredit").prop("style", "display:none");
    $('#mdlPopup').click();
}

function showTableSettlementpoup() {

    $("#txtCash").prop("disabled", "disabled");
    $("#txtCard").prop("disabled", "disabled");
    $("#txtPaytm").prop("disabled", "disabled");
    $("#txtVoucher").prop("disabled", "disabled");
    $("#txtOnline").prop("disabled", "disabled");
    $("#txtRecievedAmount").prop("disabled", "disabled");  
    $("#txtSwiggy").attr("disabled", "disabled");
    $("#txtMagicpin").attr("disabled", "disabled");
    $("#txtZomato").attr("disabled", "disabled");
    $("#txtUber").attr("disabled", "disabled");
    $("#txtOnlineKaka").attr("disabled", "disabled");
    $("#txtOwner").attr("disabled", "disabled");
    $("#txtCredit").attr("disabled", "disabled");
    $("#txtDabbasWala").attr("disabled", "disabled");
    $("#dvCash").prop("style", "display:none");
    $("#dvCard").prop("style", "display:none");
    $("#dvPaytm").prop("style", "display:none");
    $("#dvVoucher").prop("style", "display:none");
    $("#dvOnline").prop("style", "display:none");
    $("#dvMagicpin").prop("style", "display:none");
    $("#dvSwiggy").prop("style", "display:none");
    $("#dvZomato").prop("style", "display:none");
    $("#dvUber").prop("style", "display:none");
    $("#dvOnlineKaka").prop("style", "display:none");
    $("#dvOwner").prop("style", "display:none");
    $("#dvCredit").prop("style", "display:none");
    $("#dvDabbasWala").prop("style", "display:none");
    $("#txtSwiggy").val("0");
    $("#txtMagicpin").val("0");
    $("#txtZomato").val("0");
    $("#txtUber").val("0");
    $("#txtOnlineKaka").val("0");
    $("#txtOwner").val("0");
    $("#txtCredit").val("0");
    $("#txtDabbasWala").val("0");
    $("#ReturnAmount").prop("disabled", "disabled");


    var isAgentIsMode = false;
    var a = $("#agentId option:selected").text();
    $("#PaymentMode option").each(function () {
        if ($(this).text() == a) {
            $(this).attr('selected', 'selected');
            isAgentIsMode = true;
        }
    });

    if (isAgentIsMode) {
        $('#PaymentMode').trigger('change');
        settleBill();
        
    }
    else if ($('#IsNonChargable').is(":checked")) {
        $('#PaymentMode option[value="Owner"]').attr("selected", "selected");
        $('#PaymentMode').trigger('change');
        settleBill();
        
    }
    else {
        $('#PaymentMode option[value="Cash"]').attr("selected", "selected");
         $('#PaymentMode').trigger('change');
        $('#btnTablePopup').click();
    }

   

    
}

function showTakeAwaySettlementpoup() {
    $("#txtCashTakeAway").prop("disabled", "disabled");
   
    $("#txtCardTakeAway").prop("disabled", "disabled");
    $("#txtMagicpinTakeAway").prop("disabled", "disabled");
    $("#txtPaytmTakeAway").prop("disabled", "disabled");
    $("#txtVoucherTakeAway").prop("disabled", "disabled");
    $("#txtOnlineTakeAway").prop("disabled", "disabled");
    $("#txtSwiggyTakeAway").prop("disabled", "disabled");
    $("#txtZomatoTakeAway").prop("disabled", "disabled");
    $("#txtUberTakeAway").prop("disabled", "disabled");
    $("#txtOnlineKakaTakeAway").prop("disabled", "disabled");
    $("#txtOwnerTakeAway").prop("disabled", "disabled");
    $("#txtCreditTakeAway").prop("disabled", "disabled");
    $("#txtRecievedAmountTakeAway").prop("disabled", "disabled");
    $("#ReturnAmountTakeAway").prop("disabled", "disabled");
    $("#dvCashTakeAway").prop("style", "display:none");
    $("#dvMagicpinTakeAway").prop("style", "display:none");
    $("#dvCardTakeAway").prop("style", "display:none");
    $("#dvPaytmTakeAway").prop("style", "display:none");
    $("#dvVoucherTakeAway").prop("style", "display:none");
    $("#dvOnlineTakeAway").prop("style", "display:none");
    $("#dvSwiggyTakeAway").prop("style", "display:none");
    $("#dvZomatoTakeAway").prop("style", "display:none");
    $("#dvUberTakeAway").prop("style", "display:none");
    $("#dvOnlineKakaTakeAway").prop("style", "display:none");
    $("#dvOwnerTakeAway").prop("style", "display:none");
    $("#dvCreditTakeAway").prop("style", "display:none");
    $("#txtDabbasWalaTakeAway").attr("disabled", "disabled");

    $("#dvDabbasWalaTakeAway").prop("style", "display:none");
    
    var isAgentIsMode = false;
    var a = $("#agentId option:selected").text();
    $("#PaymentModeTakeAway option").each(function () {
        if ($(this).text() == a) {
            $(this).attr('selected', 'selected');
            isAgentIsMode = true;
        }
    });
   
    if (isAgentIsMode) {
        $('#PaymentModeTakeAway').trigger('change');
        recievedTakeAwayAmount();
        $('#btnSettlementOrderTakeAway').click();
    }
    else if ($('#IsNonChargable').is(":checked")) {
        $('#PaymentModeTakeAway option[value="Owner"]').attr("selected", "selected");
        $('#PaymentModeTakeAway').trigger('change');
        recievedTakeAwayAmount();
        $('#btnSettlementOrderTakeAway').click();
    }
    else {
       
        $('#PaymentModeTakeAway option[value="Cash"]').attr("selected", "selected");
        $('#PaymentModeTakeAway').trigger('change');
        $('#btnTakeAwayPopup').click();
        $('#btnSettlementOrderTakeAway').focus();
    }
    
}

function printBill() {
    
    var obj = new Object();
    var paymentDetail = "";
    var a = ($("#PaymentModeTakeAway option:selected").text());
    if (a == "Select") {
        showMessage("Please Select Payment Mode First|3");
        return;
    }
    if (a == "Cash") {
        paymentDetail = paymentDetail + "1" + "~" + $("#txtCashTakeAway").val();
    }
    if (a == "Card") {
        paymentDetail = paymentDetail + "2" + "~" + $("#txtCardTakeAway").val();

    }
    if (a == "Paytm") {
        paymentDetail = paymentDetail + "3" + "~" + $("#txtPaytmTakeAway").val();

    }
    if (a == "Voucher") {
        paymentDetail = paymentDetail + "4" + "~" + $("#txtVoucherTakeAway").val();

    }
    if (a == "Online") {
        paymentDetail = paymentDetail + "5" + "~" + $("#txtOnlineTakeAway").val();

    }
    if (a == "Swiggy") {
        paymentDetail = paymentDetail + "6" + "~" + $("#txtSwiggyTakeAway").val();
    }
    if (a == "Zomato") {
        paymentDetail = paymentDetail + "7" + "~" + $("#txtZomatoTakeAway").val();

    }
    if (a == "Uber") {
        paymentDetail = paymentDetail + "8" + "~" + $("#txtUberTakeAway").val();

    }
    if (a == "OnlineKaka") {
        paymentDetail = paymentDetail + "9" + "~" + $("#txtOnlineKakaTakeAway").val();

    }
    if (a == "Owner") {
        paymentDetail = paymentDetail + "10" + "~" + $("#txtOwnerTakeAway").val();

    }
    if (a == "Credit") {
        paymentDetail = paymentDetail + "11" + "~" + $("#txtCreditTakeAway").val();

    }
    if (a == "Magicpin") {
        paymentDetail = paymentDetail + "12" + "~" + $("#txtMagicpinTakeAway").val();

    }
    if (a == "DabbasWala") {
        paymentDetail = paymentDetail + "13" + "~" + $("#txtDabbasWalaTakeAway").val();

    }
    if (a == "All") {
        paymentDetail = paymentDetail + "1" + "~" + $("#txtCashTakeAway").val() + "|" + "2" + "~" + $("#txtCardTakeAway").val() + "|" + "3" + "~" + $("#txtPaytmTakeAway").val() + "|" + "4" + "~" + $("#txtVoucherTakeAway").val() + "|" + "5" + "~" + $("#txtOnlineTakeAway").val() + "|" + "6" + "~" + $("#txtSwiggyTakeAway").val() + "|" + "7" + "~" + $("#txtZomatoTakeAway").val() + "|" + "8" + "~" + $("#txtUberTakeAway").val() + "|" + "9" + "~" + $("#txtOnlineKakaTakeAway").val() + "|" + "10" + "~" + $("#txtOwnerTakeAway").val() + "|" + "11" + "~" + $("#txtCreditTakeAway").val() + "|" + "12" + "~" + $("#txtMagicpin").val() + "|" +"13" + "~" + $("#txtDabbasWalaTakeAway").val();
    }
    obj.paymentDetail = paymentDetail;
    obj.optMode = 'PrintBill';
    obj.bookingMasterID = $('#bookingMasterID').val();

    
    obj.IsNonChargable = $('#IsNonChargable').is(":checked");
    if ($('#IsNonChargable').is(":checked")) {
        if ($('#nonChargableRemark').val() == "") {
            showMessage('Please Enter NC Remark First|3');
            $('#nonChargableRemark').focus();
            $("#btnIsNonChargable").click();
            return;
        } else {
            obj.nonChargableRemark = $('#nonChargableRemark').val();
        }
        if (parseInt($('#ncId').val()) <= 0) {
            $('#ncId').focus();
            showMessage('Please Select NC Name First|3');
            $("#btnIsNonChargable").click();
            return;
        } else {
            obj.ncId = $('#ncId').val();
        }
    }
   
    

    obj.AmountPaid = $('#txtRecievedAmounTakeAwayt').val();
    if (parseFloat($('#txtFinalAmountTakeAway').val()) > 0)
    {
    if (parseFloat($('#txtRecievedAmountTakeAway').val()) < 0) {
        showMessage('Please Enter Recieved Amount..!!|3');
        return;
    }
    }
    if (parseFloat($('#txtDiscountPercentage').val()) > 0) {
        if ($('#disRemark').val() !== '') {
            obj.DiscountRemark = $('#disRemark').val();
        }
        else {
            showMessage('Please Enter Discount Remark..!!|3');
            return;
        }
    }
    if ($('#PaymentModeTakeAway').val() !== 'Select') {
        obj.PaymentMode = $('#PaymentModeTakeAway').val();
    }
    else {
        showMessage('Please Select Payment Mode..!!|3');
        return;
    }
    var url = "/Transaction/AddItem";
    obj.refundAmount = $('#ReturnAmountTakeAway').val();

    billingSave(obj, url);
    printBillAfterSave($('#bookingMasterID').val());

    reset();
    $('#popupCloseTakeAway').click();
    $('.modal-backdrop').remove();
}

function updateDeleveryStatus() {

    var obj = new Object();
    var paymentDetail = "";
    obj.optMode = "updateDeliveryStatus";
    obj.refundAmount = $("#ReturnAmount").val();
    var a = ($("#PaymentMode option:selected").text());
    if (a == "Select") {
        showMessage("Please Select Payment Mode First|3");
        return;
    }
    if (a == "Cash") {
        paymentDetail = paymentDetail + "1" + "~" + $("#txtCash").val();
    }
    if (a == "Card") {
        paymentDetail = paymentDetail + "2" + "~" + $("#txtCard").val();

    }
    if (a == "Paytm") {
        paymentDetail = paymentDetail + "3" + "~" + $("#txtPaytm").val();

    }
    if (a == "Voucher") {
        paymentDetail = paymentDetail + "4" + "~" + $("#txtVoucher").val();

    }
    if (a == "Online") {
        paymentDetail = paymentDetail + "5" + "~" + $("#txtOnline").val();

    }

    if (a == "Swiggy") {
        paymentDetail = paymentDetail + "6" + "~" + $("#txtSwiggy").val();
    }
    if (a == "Zomato") {
        paymentDetail = paymentDetail + "7" + "~" + $("#txtZomato").val();

    }
    if (a == "Uber") {
        paymentDetail = paymentDetail + "8" + "~" + $("#txtUber").val();

    }
    if (a == "OnlineKaka") {
        paymentDetail = paymentDetail + "9" + "~" + $("#txtOnlineKaka").val();

    }
    if (a == "Owner") {
        paymentDetail = paymentDetail + "10" + "~" + $("#txtOwner").val();

    }
    if (a == "Credit") {
        paymentDetail = paymentDetail + "11" + "~" + $("#txtCredit").val();

    }
    if (a == "Magicpin") {
        paymentDetail = paymentDetail + "12" + "~" + $("#txtMagicpin").val();

    }
    if (a == "DabbasWala") {
        paymentDetail = paymentDetail + "13" + "~" + $("#txtDabbasWala").val();

    }
    if (a == "All") {
        paymentDetail = paymentDetail + "1" + "~" + $("#txtCash").val() + "|" + "2" + "~" + $("#txtCard").val() + "|" + "3" + "~" + $("#txtPaytm").val() + "|" + "4" + "~" + $("#txtVoucher").val() + "|" + "5" + "~" + $("#txtOnline").val() + "|" + "6" + "~" + $("#txtSwiggy").val() + "|" + "7" + "~" + $("#txtZomato").val() + "|" + "8" + "~" + $("#txtUber").val() + "|" + "9" + "~" + $("#txtOnlineKaka").val() + "|" + "10" + "~" + $("#txtOwner").val() + "|" + "11" + "~" + $("#txtCredit").val() + "|" + "12" + "~" + $("#txtMagicpin").val() + "|" +"13" + "~" + $("#txtDabbasWala").val();
    }
    obj.paymentDetail = paymentDetail;
    obj.bookingMasterID = $('#hfOrderId').val();
    var url = "/Transaction/updateDeleveryStatus";
    billingSave(obj, url);

}

function settleBill() {
    var obj = new Object();
    var paymentDetail = "";
    var a = ($("#PaymentMode option:selected").text());
    if (a == "Select") {
        showMessage("Please Select Payment Mode First|3");
        return;
    }
    if (a == "Cash") {
        paymentDetail = paymentDetail + "1" + "~" + $("#txtCash").val();
    }
    if (a == "Card") {
        paymentDetail = paymentDetail + "2" + "~" + $("#txtCard").val();

    }
    if (a == "Paytm") {
        paymentDetail = paymentDetail + "3" + "~" + $("#txtPaytm").val();

    }
    if (a == "Voucher") {
        paymentDetail = paymentDetail + "4" + "~" + $("#txtVoucher").val();

    }
    if (a == "Online") {
        paymentDetail = paymentDetail + "5" + "~" + $("#txtOnline").val();

    }
   
    if (a == "Swiggy") {
        paymentDetail = paymentDetail + "6" + "~" + $("#txtSwiggy").val();
    }
    if (a == "Zomato") {
        paymentDetail = paymentDetail + "7" + "~" + $("#txtZomato").val();

    }
    if (a == "Uber") {
        paymentDetail = paymentDetail + "8" + "~" + $("#txtUber").val();

    }
    if (a == "OnlineKaka") {
        paymentDetail = paymentDetail + "9" + "~" + $("#txtOnlineKaka").val();

    }
    if (a == "Owner") {
        paymentDetail = paymentDetail + "10" + "~" + $("#txtOwner").val();

    }
    if (a == "Credit") {
        paymentDetail = paymentDetail + "11" + "~" + $("#txtCredit").val();

    }
    if (a == "Magicpin") {
        paymentDetail = paymentDetail + "12" + "~" + $("#txtMagicpin").val();

    }
    if (a == "DabbasWala") {
        paymentDetail = paymentDetail + "13" + "~" + $("#txtDabbasWala").val();

    }
    if (a == "All") {
        paymentDetail = paymentDetail + "1" + "~" + $("#txtCash").val() + "|" + "2" + "~" + $("#txtCard").val() + "|" + "3" + "~" + $("#txtPaytm").val() + "|" + "4" + "~" + $("#txtVoucher").val() + "|" + "5" + "~" + $("#txtOnline").val() + "|" + "6" + "~" + $("#txtSwiggy").val() + "|" + "7" + "~" + $("#txtZomato").val() + "|" + "8" + "~" + $("#txtUber").val() + "|" + "9" + "~" + $("#txtOnlineKaka").val() + "|" + "10" + "~" + $("#txtOwner").val() + "|" + "11" + "~" + $("#txtCredit").val() + "|" + "12" + "~" + $("#txtMagicpin").val() + "|" +"13" + "~" + $("#txtDabbasWala").val();
    }
    obj.paymentDetail = paymentDetail;
    obj.optMode = 'settleBill';
    obj.bookingMasterID = $('#bookingMasterID').val();

    obj.IsNonChargable = $('#IsNonChargable').is(":checked");
    if ($('#IsNonChargable').is(":checked")) {
        if ($('#nonChargableRemark').val() == "") {
            showMessage('Please Enter NC Remark First|3');
            $('#nonChargableRemark').focus();
            $("#btnIsNonChargable").click();
            return;
        } else {
            obj.nonChargableRemark = $('#nonChargableRemark').val();
        }
        if (parseInt($('#ncId').val()) <= 0) {
            $('#ncId').focus();
            showMessage('Please Select NC Name First|3');
            $("#btnIsNonChargable").click();
            return;
        } else {
            obj.ncId = $('#ncId').val();
        }
    }

    obj.AmountPaid = $('#txtRecievedAmount').val();
    if (parseFloat($('#txtGrandTotal').val()) > 0) {
        if (parseFloat($('#txtRecievedAmount').val()) <= 0) {
            showMessage('Please Enter Recieved Amount..!!');
            return
        }
    }

    if (parseFloat($('#txtDiscountPercentage').val()) > 0) {
        if ($('#disRemark').val() !== '') {
            obj.DiscountRemark = $('#disRemark').val();
        }
        else {
            showMessage('Please Enter Discount Remark..!!');
            return;
        }
    }
    if ($('#PaymentMode').val() !== 'Select') {
        obj.PaymentMode = $('#PaymentMode').val();
    }
    else {
        showMessage('Please Select Payment Mode..!!');
        return;
    }
    var url = "/Transaction/AddItem";
    obj.refundAmount = $('#ReturnAmount').val();

    billingSave(obj, url);

    reset();
    $('#popupCloseTakeAway').click();
    $('.modal-backdrop').remove();
}

function reSettleBill() {
    
    var obj = new Object();
    var paymentDetail = "";
    var a = ($("#PaymentMode option:selected").text());
    if (a == "Select") {
        showMessage("Please Select Payment Mode First|3");
        return;
    }
    if (a == "Cash") {
        paymentDetail = paymentDetail + "1" + "~" + $("#txtCash").val();
    }
    if (a == "Card") {
        paymentDetail = paymentDetail + "2" + "~" + $("#txtCard").val();

    }
    if (a == "Paytm") {
        paymentDetail = paymentDetail + "3" + "~" + $("#txtPaytm").val();

    }
    if (a == "Voucher") {
        paymentDetail = paymentDetail + "4" + "~" + $("#txtVoucher").val();

    }
    if (a == "Online") {
        paymentDetail = paymentDetail + "5" + "~" + $("#txtOnline").val();

    }

    if (a == "Swiggy") {
        paymentDetail = paymentDetail + "6" + "~" + $("#txtSwiggy").val();
    }
    if (a == "Zomato") {
        paymentDetail = paymentDetail + "7" + "~" + $("#txtZomato").val();

    }
    if (a == "Uber") {
        paymentDetail = paymentDetail + "8" + "~" + $("#txtUber").val();

    }
    if (a == "OnlineKaka") {
        paymentDetail = paymentDetail + "9" + "~" + $("#txtOnlineKaka").val();

    }
    if (a == "Owner") {
        paymentDetail = paymentDetail + "10" + "~" + $("#txtOwner").val();

    }
    if (a == "Credit") {
        paymentDetail = paymentDetail + "11" + "~" + $("#txtCredit").val();

    }
    if (a == "Magicpin") {
        paymentDetail = paymentDetail + "12" + "~" + $("#txtMagicpin").val();

    }
    if (a == "DabbasWala") {
        paymentDetail = paymentDetail + "13" + "~" + $("#txtDabbasWala").val();

    }
    if (a == "All") {
        paymentDetail = paymentDetail + "1" + "~" + $("#txtCash").val() + "|" + "2" + "~" + $("#txtCard").val() + "|" + "3" + "~" + $("#txtPaytm").val() + "|" + "4" + "~" + $("#txtVoucher").val() + "|" + "5" + "~" + $("#txtOnline").val() + "|" + "6" + "~" + $("#txtSwiggy").val() + "|" + "7" + "~" + $("#txtZomato").val() + "|" + "8" + "~" + $("#txtUber").val() + "|" + "9" + "~" + $("#txtOnlineKaka").val() + "|" + "10" + "~" + $("#txtOwner").val() + "|" + "11" + "~" + $("#txtCredit").val() + "|" + "12" + "~" + $("#txtMagicpin").val() + "|" + "13" + "~" + $("#txtDabbasWala").val();
    }
    obj.paymentDetail = paymentDetail;
    obj.optMode = 'reSettleBill';
    obj.bookingMasterID = $('#hfOrderId').val();

    obj.AmountPaid = $('#txtRecievedAmount').val();
    if (parseFloat($('#txtGrandTotal').val()) > 0) {
        if (parseFloat($('#txtRecievedAmount').val()) <= 0) {
            showMessage('Please Enter Recieved Amount..!!');
            return;
        }
    }
    if ($('#PaymentMode').val() !== 'Select') {
        obj.PaymentMode = $('#PaymentMode').val();
    }
    else {
        showMessage('Please Select Payment Mode..!!');
        return;
    }
    var url = "/Transaction/AddItem";
    obj.refundAmount = $('#ReturnAmount').val();

    billingSave(obj, url);
    //$('#PaymentMode option[value="Select"]').attr("selected", "selected");
    $('#PaymentMode')
        .find('option:first-child').prop('selected', true)
        .end().trigger('chosen:updated');
    $('#bookingMasterID').val(-1);
    $('#popupClosee').click();
    $('.modal-backdrop').remove();

}

function recievedOrderAmount() {
    var cash = 0, card = 0, recAmt = 0, paytm = 0, voucher = 0, online = 0, magicpin = 0, swiggy = 0, zomato = 0, uber = 0, OnlineKaka = 0, credit = 0, owner = 0, DabbasWala = 0, returnAmt = 0;
    cash = $('#txtCash').val();
    if (isNaN(cash)) {
        cash = 0;
    }
    paytm = $('#txtPaytm').val();
    if (isNaN(paytm)) {
        paytm = 0;
    }
    magicpin = $('#txtMagicpin').val();
    if (isNaN(magicpin)) {
        magicpin = 0;
    }
    voucher = $('#txtVoucher').val();
    if (isNaN(voucher)) {
        voucher = 0;
    }
    online = $('#txtOnline').val();
    if (isNaN(online)) {
        online = 0;
    }
    card = $('#txtCard').val();
    if (isNaN(card)) {
        card = 0;
    }

    swiggy = $('#txtSwiggy').val();
    if (isNaN(swiggy)) {
        swiggy = 0;
    }
    zomato = $('#txtZomato').val();
    if (isNaN(zomato)) {
        zomato = 0;
    }
    uber = $('#txtUber').val();
    if (isNaN(uber)) {
        uber = 0;
    }
    OnlineKaka = $('#txtOnlineKaka').val();
    if (isNaN(OnlineKaka)) {
        OnlineKaka = 0;
    }
    owner = $('#txtOwner').val();
    if (isNaN(owner)) {
        owner = 0;
    }
    credit = $('#txtCredit').val();
    if (isNaN(credit)) {
        credit = 0;
    }
    DabbasWala = $('#txtDabbasWala').val();
    if (isNaN(DabbasWala)) {
        DabbasWala = 0;
    }

    recAmt = $('#txtRecievedAmount').val();
    if (isNaN(recAmt)) {
        recAmt = 0;
    }
    returnAmt = $('#ReturnAmount').val();
    if (isNaN(ReturnAmount)) {
        returnAmt = 0;
    }
    recAmt = parseFloat(cash) + parseFloat(card) + parseFloat(paytm) + parseFloat(magicpin) + parseFloat(online) + parseFloat(voucher) + parseFloat(swiggy) + parseFloat(zomato) + parseFloat(uber) + parseFloat(OnlineKaka) + parseFloat(owner) + parseFloat(credit) + parseFloat(DabbasWala);
    $('#txtRecievedAmount').val(recAmt);
    if (parseFloat($('#txtRecievedAmount').val()) < (parseFloat($('#txtFinalAmount').val()))) {
        $('#txtRecievedAmount').val('0');
        showMessage('Please Enter Recieved Amount More Than or Equal to Final Amount..!!');
        $('#btnSettlementOrder').css("display", "none");

    }
    else {
        $('#ReturnAmount').val((parseFloat($('#txtRecievedAmount').val()) - parseFloat($('#txtFinalAmount').val())));
        $('#btnSettlementOrder').css("display", "block");

    }
    return false;
}

function recievedTakeAwayAmount() {
    
    var DabbasWala=0,cash = 0, card = 0, recAmt = 0, paytm = 0, voucher = 0, online = 0, magicpin = 0,swiggy=0,zomato=0,uber=0,OnlineKaka=0,credit=0,owner=0, returnAmt = 0;
    cash = $('#txtCashTakeAway').val();
    if (isNaN(cash)) {
        cash = 0;
    }
    DabbasWala = $('#txtDabbasWalaTakeAway').val();
    if (isNaN(DabbasWala)) {
        DabbasWala = 0;
    }
    magicpin = $('#txtMagicpinTakeAway').val();
    if (isNaN(magicpin)) {
        magicpin = 0;
    }
    card = $('#txtCardTakeAway').val();
    if (isNaN(card)) {
        card = 0;
    }
    paytm = $('#txtPaytmTakeAway').val();
    if (isNaN(paytm)) {
        paytm = 0;
    }
    voucher = $('#txtVoucherTakeAway').val();
    if (isNaN(voucher)) {
        voucher = 0;
    }
    online = $('#txtOnlineTakeAway').val();
    if (isNaN(online)) {
        online = 0;
    }

    swiggy = $('#txtSwiggyTakeAway').val();
    if (isNaN(swiggy)) {
        swiggy = 0;
    }
    zomato = $('#txtZomatoTakeAway').val();
    if (isNaN(zomato)) {
        zomato = 0;
    }
    uber = $('#txtUberTakeAway').val();
    if (isNaN(uber)) {
        uber = 0;
    }
    OnlineKaka = $('#txtOnlineKakaTakeAway').val();
    if (isNaN(OnlineKaka)) {
        OnlineKaka = 0;
    }
    owner = $('#txtOwnerTakeAway').val();
    if (isNaN(owner)) {
        owner = 0;
    }
    credit = $('#txtCreditTakeAway').val();
    if (isNaN(credit)) {
        credit = 0;
    }

    recAmt = $('#txtRecievedAmount').val();
    if (isNaN(recAmt)) {
        recAmt = 0;
    }
    returnAmt = $('#ReturnAmountTakeAway').val();
    if (isNaN(returnAmt)) {
        returnAmt = 0;
    }
    recAmt = parseFloat(DabbasWala) +parseFloat(cash) + parseFloat(card) + parseFloat(paytm) + parseFloat(magicpin) + parseFloat(online) + parseFloat(voucher) + parseFloat(swiggy) + parseFloat(zomato) + parseFloat(uber) + parseFloat(OnlineKaka) + parseFloat(owner) + parseFloat(credit);
    $('#txtRecievedAmountTakeAway').val(recAmt);
    if (parseFloat($('#txtRecievedAmountTakeAway').val()) < (parseFloat($('#txtFinalAmountTakeAway').val()))) {
        $('#txtRecievedAmountTakeAway').val('0');
        showMessage('Please Enter Recieved Amount More Than or Equal to Final Amount..!!');
        $('#btnSettlementOrderTakeAway').css("display", "none");
        $('#txtRecievedAmountTakeAway').focus();

    }
    else {
        $('#ReturnAmountTakeAway').val((parseFloat($('#txtRecievedAmountTakeAway').val()) - parseFloat($('#txtFinalAmountTakeAway').val())));
        $('#btnSettlementOrderTakeAway').css("display", "");
        $('#txtRecievedAmountTakeAway').focus();
    }
    return false;
}

function addOrOpenpopup(id, Data,rate) {

    
   
    getCustomMenuDetailsHTML(id, Data,rate);
    var rowCount = $('#customMenuTable tr').length;
    if (rowCount === 2) {
        $("#customMenuTable tbody tr").each(function () {
            var val2 = $(this).find('td').eq(2).find(' [type=number]').attr('id');
            var val1 = $(this).find('td').eq(1).find(' [type=number]').attr('id');
            if (typeof val2 === 'undefined')
            {
                showMessage("Price not added of this item for selected Vendor|3");
                return;
            }
            var arrFoodId = val2.split('_');
            $('#' + val2).val($('#ItemPriceList_' + arrFoodId[0]).val());
            $('#' + val1).val($('#ItemRateList_' + arrFoodId[0]).val());
           
        });
        $('#customMenuTable button').click();
    }
    else {
        $('#btnCustomizeMenuDetail').click();
        }
       
}

function addItemTakeAwayInList(employeeId, FoodId, unitId, price) {
    var startDate = new Date();
    
    if (employeeId === '-1' || employeeId=== -1) {
        showMessage('Please Select Server or Order Taker Name');
        return;
    }
    if (FoodId === '') {
        showMessage('Please Enter Proper Item Name');
        return;
    }
    if (parseInt(unitId) <= 0) {
        showMessage('Please Select Unit');
        return;
    }
    $('#FoodId').val(FoodId);
    $('#unitIdList').val(unitId);
    $('#txtQty').val($('#' + FoodId + '_' + unitId + '_' + 'txtListQty').val());   
    $('#txtPrice').val($('#' + FoodId + '_' + unitId + '_' + 'txtListRate').val());    
    addKotItemsInList($('#unitIdList').val());
    //checkRecipeeItemsExistInList(FoodId, unitId);
    //if ($('#hfAddCheck').val() === "1") {
        
    //    addKotItemsInList($('#unitIdList').val());
    //}
    //else {
    //   // $('#btnCheckRecipee').click();
    //    saveKotItemWithQtyExist();
    //}
    $('#txtItemName').focus();
    
}

function checkRecipeeItemsExistInList(foodId, unitID) {   
    $.ajax({
        type: "GET",
        url: basePath + "/Transaction/getRecipeeItemsToCookFood",
        data: { foodId: foodId, unitID: unitID },
        contentType: 'application/html; charset=utf-8',
        async: false,
        success: function (dataset) {
            $('#divRecipee').html(dataset);
        }
    });
}

function getKotUsingMus(id,bookingType) {
   
    
    var url = basePath + '/Transaction/getKotDetailsINJSON?id=' + id + '&bookingType=' + bookingType;
    $.getJSON(url, function (Data) { 
        
        var stuff = { stuff: Data};
        $.get('../Scripts/kot.html', function (template, Data) {
            $("#tbCart").html('');
            $("#tbCart").append(Mustache.render($(template).filter('#kot_Template').html(), stuff));
        });

        
     
       
    });
   
    
}

function getBookingDetailUsingMus() {
    
    var bookingType = $('#bookingType').val();
    var bookingId = $('#bookingMasterID').val();
    var url = basePath + '/Transaction/getBookingDetailsINJSON?id=' + bookingId + '&bookingType=' + bookingType;
    $.getJSON(url, function (data) {
        var stuff = { stuff: data };
        $.get('../Scripts/takeAwayBookingDetails.html', function (template, data) {
            $("#divBookingMus").html('');
            $("#divBookingMus").append(Mustache.render($(template).filter('#kot_Template').html(), stuff));
        });


    });
    
   
}
function getTaxDetailUsingMus() {
    
    var bookingType = $('#bookingType').val();
    var bookingId = $('#bookingMasterID').val();
    var url = basePath + '/Transaction/getTaxDetailsINJSON?id=' + bookingId + '&bookingType=' + bookingType;
    $.getJSON(url, function (data) {
        var stuff = { stuff: data };
        $.get('/taxDetail.html', function (template, data) {
            $("#tbCart").html('');
            $("#tbCart").append(Mustache.render($(template).filter('#kot_Template').html(), stuff));
        });


    });
   
    
}