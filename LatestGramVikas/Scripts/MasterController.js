var basePath = $('#hfBasePath').val();
var fullDate = new Date();
var UserName = 'Exported By-' + $('#UserName').html() + ' On ' + fullDate;
function WorkUploadPopUPimage(workId) {
    $("#PhotoWorkId").val("");
    $("#WorkPhotoRemark").val("");
    $("#WorkPhotoId").val("");
    $("#workUploadBrforeDiv").modal("show");
    $("#PhotoWorkId").val(workId);

}
function fn_viewWorkUploadPopUPimage(WorkId) {

    var obj = {};
    obj.optMode = "View";
    obj.workId = WorkId;

    var url = "/Master/ViewUploadBeforeIAWorkImage";

    $("#workViewUploadBrforeDiv").modal("show");

    $.ajax({
        type: "POST",
        url: basePath + url,
        contentType: 'application/json; charset=utf-8',
        data: JSON.stringify({ obj: obj }),
        async: false,
        success: function (dataset) {
            $('#demoViewUploadBrforeDiv').html("");
            if (typeof dataset === "string") {
                dataset = JSON.parse(dataset);
            }

            if (!dataset.Table_0 || dataset.Table_0.length === 0) {
                $('#demoViewUploadBrforeDiv').html("<p>No Record Found</p>");
                return;
            }

            var html = "<table class='table table-striped table-bordered nowrap dataTable no-footer dtr-inline collapsed'>";

            html += "<thead><tr>";
            var columnName1 = dataset.Col_0[4].Column1;
            var value1 = dataset.Table_0[0]["roleId"];
            for (var i = 0; i < dataset.Col_0.length; i++) {
                if (columnName === "आई. ए. का नाम" && value1 !== 2) {
                    continue;
                }
                if (dataset.Col_0[i].Column1 !== "roleId") {
                    html += "<th style='text-align:center;'>" + dataset.Col_0[i].Column1 + "</th>";
                }


            }

            html += "</tr></thead>";

            html += "<tbody>";

            for (var r = 0; r < dataset.Table_0.length; r++) {

                html += "<tr>";

                for (var c = 0; c < dataset.Col_0.length; c++) {

                    var columnName = dataset.Col_0[c].Column1;
                    var value = dataset.Table_0[r][columnName];

                    if (columnName === "आई. ए. का नाम" && value1 !== 2) {
                        continue;
                    }

                    if (c == 0) {
                        html += "<td style='display:flex; justify-content:center; align-items:center;'>" + (value ? value : "") + "</td>";

                    }
                    else if (c !== 4) {
                        html += "<td style='justify-content:center; align-items:center;'>" + (value ? value : "") + "</td>";
                    }
                }

                html += "</tr>";
            }

            html += "</tbody></table>";

            $('#demoViewUploadBrforeDiv').html(html);
        }

    });

    $('#demoViewUploadBrforeDiv').focus();
}
function fn_SaveBeforeWorkUpload() {

    if (window.FormData === undefined) {
        alert("FormData is not supported.");
        return false;
    }

    var fileInput = document.getElementById("WorkPhotoId");
    var files = fileInput.files;

    var _photoWorkId = $("#PhotoWorkId").val();
    var _workPhotoRemark = $("#WorkPhotoRemark").val();

    if (!files || files.length === 0) {
        alert("कृपया फोटो चुनें");
        $("#WorkPhotoId").focus();
        return false;
    }

    var file = files[0];

    if (!file.type.startsWith("image/")) {
        alert("केवल इमेज फाइल अपलोड करें");
        $("#WorkPhotoId").val("");
        return false;
    }

    var maxSize = 2 * 1024 * 1024;
    if (file.size > maxSize) {
        alert("2 MB से बड़ी इमेज अपलोड नहीं कर सकते");
        $("#WorkPhotoId").val("");
        return false;
    }

    var fileData = new FormData();
    fileData.append("IAUploadbeforeImage", file);
    fileData.append("workBeforeRemark", _workPhotoRemark);
    fileData.append("workId", _photoWorkId);

    $.ajax({
        url: basePath + "/Master/UploadBeforeIAWorkImage",
        type: "POST",
        data: fileData,
        contentType: false,
        processData: false,
        success: function (Data) {
            if (Data.msg.split('|')[1] === "1") {
                showMessage(Data.msg);
                $("#PhotoWorkId").val("");
                $("#WorkPhotoRemark").val("");
                $("#WorkPhotoId").val("");
                $("#workUploadBrforeDiv").modal("hide");
                getWorkForDPR('selectWorkForDPRApproval');
            }
            else {
                showMessage(Data.msg);

            }


        },
        error: function (err) {
            showMessage(err.message + "|3");
        }
    });
}

function openLinkInNewTab(url) {
    // Create a temporary anchor element
    var a = document.createElement('a');
    a.href = url;
    a.target = '_blank'; // This ensures the link opens in a new tab

    // Append the anchor to the body (required for Firefox)
    document.body.appendChild(a);

    // Simulate a click on the anchor
    a.click();

    // Remove the anchor from the body
    document.body.removeChild(a);
}
function openBill(link) {
    openLinkInNewTab(link);
}
function addEditVendor() {
    //Ajax call here
    if (validateForm(['vendorName', 'vendorMobile','vendorFirmName'], ['workTypeId','ddlVendorType'], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.vendorName = $('#vendorName').val();
        obj.optMode = $('#optMode').val();
        obj.vendorId = $('#vendorId').val();
        obj.projectId = $('#projectId').val();
        obj.vendorMobile = $('#vendorMobile').val();
        obj.workTypeId = $('#workTypeId').val();
        obj.vendorType = $('#ddlVendorType').val();
        obj.vendorAdhar = $('#vendorAdhar').val();
        obj.vendorPan = $('#vendorPan').val();
        obj.vendorEmail = $('#vendorEmail').val();
        obj.vendorApplicantCategory = $('#vendorApplicantCategory').val();
        obj.vendorSecurityMoney = $('#vendorSecurityMoney').val();
        obj.vendorLastThreeYearsDetails = $('#vendorLastThreeYearsDetails').val();
        obj.vendorFirmName = $('#vendorFirmName').val();
        obj.vendorFirmDescription = $('#vendorFirmDescription').val();
        obj.vendorFirmAddress = $('#vendorFirmAddress').val();
        obj.vendorDepartment = $('#vendorDepartment').val();
        obj.vendorDepartmentCategory = $('#vendorDepartmentCategory').val();
        obj.vendorValidityPeriod = $('#vendorValidityPeriod').val();
        obj.vendorGst = $('#vendorGst').val();

        vendorMasterSave(obj);
        $('#vendorName').val('');
        $('#vendorType').val('');
        $('#vendorAdhar').val('');
        $('#vendorPan').val('');
        $('#vendorEmail').val('');
        $('#vendorApplicantCategory').val('');
        $('#vendorSecurityMoney').val('');
        $('#vendorLastThreeYearsDetails').val('');
        $('#vendorFirmName').val('');
        $('#vendorFirmDescription').val('');
        $('#vendorFirmAddress').val('');
        $('#vendorDepartment').val('');
        $('#vendorDepartmentCategory').val('');
        $('#vendorValidityPeriod').val('');
        $('#vendorGst').val('');
        $('#vendorId').val(-1);
        $('#optMode').val('Insert');
        $('#vendorName').focus();
    }
}


function vendorMasterSave(obj) {
    $.ajax({
        type: 'POST',
        url: basePath + "/master/vendorMasterSave",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (Data) {
            if (obj.optMode === "Insert") {
                if (Data.split('|')[1] === "1") {
                    showMessage("Vendor Saved Succussfully sending you for payment|1");

                } else {
                    showMessage("Vendor Details Already Exist|3");
                }

            }
            else if (obj.optMode === "Update") {
                if (Data.split('|')[1] === "1") {
                    showMessage(Data);

                }
                else {
                    showMessage(Data);

                }
            }
            else if (obj.optMode === "Delete") {
                getVendor();
                swal(Data.split('|')[0]);
            }
            else {
                showMessage(Data);
                $('#reset').click();
            }


        },
        error: function (err) {
            showMessage(err.message + "|3");
        }
    });
}
function deleteVendor(id) {
    var obj = new Object();
    obj.optMode = "Delete";
    obj.vendorId = id;
    obj.projectId = $('#projectId').val();
    swal({
        title: "Are you sure?",
        text: "Are you sure you want to delete the record?",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "No, cancel plx!",
        closeOnConfirm: false,
        closeOnCancel: false
    },
        function (isConfirm) {
            if (isConfirm) {
                vendorMasterSave(obj);

            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });


}
function getVendor() {
    var obj = {};
    obj.projectId = $('#projectId').val();
    $.ajax({
        type: "POST",
        url: basePath + "/master/getVendor",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindDataTableWithData(300, 0, 0, 0, 'Category', UserName, 0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [14], 'landscape');

        }
    });
}



function openPopupStatus(workId) {
    $('#btnOpenPopupStatus').click();
    $('#hfWorkId').val(workId);
}
function openPopupNividaStatus(workId) {
    $('#btnOpenPopupStatus').click();
    $('#hfWorkId').val(workId);
}

function updateProposedStatus() {
    if (validateForm(['recentWorkSatus'], ['currentStage'], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.workId = $('#hfWorkId').val();
        obj.currentStage = $('#currentStage').val();
        obj.recentWorkSatus = $('#txtComment').val();
        obj.optMode = 'updateProposedStatus';
        workMasterSave(obj);
    }

}
function updateNividaStatus() {
    if (validateForm(['recentWorkSatus'], ['currentStage'], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.workId = $('#hfWorkId').val();
        obj.currentStage = $('#currentStage').val();
        obj.recentWorkSatus = $('#txtComment').val();
        obj.optMode = 'updateProposedStatus';
        workMasterSave(obj);
        getWork();
    }

}


function addEditManualWork(){
    if (validateForm(['workName','vidhayakName','hfDistrictId','hfYearId','hfWorkTypeId'], [], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.workId = $('#workId').val();
        obj.workName = $('#workName').val();
        obj.vidhayakName = $('#vidhayakName').val();
        obj.yearId = $('#yearId').val();
        obj.workTypeId = $('#workTypeId').val();
        obj.qty = $('#qty').val();
        obj.proposedAmount = $('#proposedAmount').val();

        obj.proposedAmountByHQ = $('#proposedAmountByHQ').val();
        obj.bondAmount = $('#bondAmount').val();
        obj.firstEMIRecieved = $('#firstEMIRecieved').val();
        obj.secondInstallmentAmountByPO = $('#secondInstallmentAmountByPO').val();
        obj.secondEMIRecieved = $('#secondEMIRecieved').val();
        obj.financialWorkCompletedPercentage = $('#financialWorkCompletedPercentage').val();

        obj.PaidAmountBySuda = $('#PaidAmountBySuda').val();
        if ($('#isGoUploadedByShasan').is(':checked')) {
            obj.isGoUploadedByShasan = true;
        } else {
            obj.isGoUploadedByShasan = false;
        } 
        if ($('#isBillRequestedOnKoshagar').is(':checked')) {
            obj.isBillRequestedOnKoshagar = true;
        } else {
            obj.isBillRequestedOnKoshagar = false;
        } 


        if ($('#isBillRequestedOnKoshagar').is(':checked')) {
            obj.isBillRequestedOnKoshagar = true;
        } else {
            obj.isBillRequestedOnKoshagar = false;
        } 
        obj.requestId = $('#requestId').val();
        obj.batchId = $('#batchId').val();
        obj.billId = $('#billId').val();
        obj.token = $('#token').val();
        obj.firstInstallmentTransctionId = $('#firstInstallmentTransctionId').val();

        if ($('#isFirstInstallmentReturnBill').is(':checked')) {
            obj.isFirstInstallmentReturnBill = true;
        } else {
            obj.isFirstInstallmentReturnBill = false;
        } 
        if ($('#isFirstInstallmentByShasan').is(':checked')) {
            obj.isFirstInstallmentByShasan = true;
        } else {
            obj.isFirstInstallmentByShasan = false;
        } 
        if ($('#isRequestedForSecondInstallmentByPO').is(':checked')) {
            obj.isRequestedForSecondInstallmentByPO = true;
        } else {
            obj.isRequestedForSecondInstallmentByPO = false;
        } 

        if ($('#isSecondBillRequestedOnKoshagar').is(':checked')) {
            obj.isSecondBillRequestedOnKoshagar = true;
        } else {
            obj.isSecondBillRequestedOnKoshagar = false;
        } 

        obj.secondRequestId = $('#secondRequestId').val();
        obj.secondbatchId = $('#secondbatchId').val();
        obj.secondBillId = $('#secondBillId').val();
        obj.Secondtoken = $('#Secondtoken').val();
        obj.secondInstallmentTransctionId = $('#secondInstallmentTransctionId').val();

        if ($('#isSecondInstallmentReturnBill').is(':checked')) {
            obj.isSecondInstallmentReturnBill = true;
        } else {
            obj.isSecondInstallmentReturnBill = false;
        } 
        obj.optMode = 'ManualUpdateWork';
        workMasterSave(obj);

    }

}
function deleteTransactionRequest(id) {
    var obj = new Object();
    obj.optMode = "DeleteTransactionRequest";
    obj.workId = id;
    
    swal({
        title: "Are you sure?",
        text: "Are you sure you want to update the record?",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "No, cancel plz!",
        closeOnConfirm: false,
        closeOnCancel: false
    },
        function (isConfirm) {
            if (isConfirm) {
                workMasterSave(obj);
               

            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });

}

function addEditManualPayment() {
    if (validateForm(['firstInstallmentByHQOnDate', 'batchId', 'billId', 'firstEMIRecieved', 'token', 'benfId', 'bankAccountNo', 'bankIfsc', 'utrNo'], ['workId','isntallmentNumber'], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.workId = $('#workId').val();
        obj.batchId = $('#batchId').val();
        obj.requestId = $('#requestId').val();

        obj.billId = $('#billId').val();
        obj.token = $('#token').val();
        obj.firstEMIRecieved = $('#firstEMIRecieved').val();
        obj.benfId = $('#benfId').val();
        obj.bankAccountNo = $('#bankAccountNo').val();
        obj.bankIfsc = $('#bankIfsc').val();
        obj.utrNo = $('#utrNo').val();
        obj.firstInstallmentByHQOnDate = ddmmToMMdd($('#firstInstallmentByHQOnDate').val());
        obj.isntallmentNumber = $('#isntallmentNumber').val();
        obj.optMode = 'ManualBillEntry';
        workMasterSave(obj);
        
    }

}

function addEditSecondManualPayment() {
    if (validateForm(['firstInstallmentByHQOnDate', 'batchId', 'billId', 'firstEMIRecieved', 'token', 'benfId', 'bankAccountNo', 'bankIfsc', 'utrNo'], ['workId', 'isntallmentNumber','isOffline'], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.workId = $('#workId').val();
        obj.batchId = $('#batchId').val();
        obj.requestId = $('#requestId').val();

        obj.billId = $('#billId').val();
        obj.token = $('#token').val();
        obj.firstEMIRecieved = $('#firstEMIRecieved').val();
        obj.benfId = $('#benfId').val();
        obj.bankAccountNo = $('#bankAccountNo').val();
        obj.bankIfsc = $('#bankIfsc').val();
        obj.utrNo = $('#utrNo').val();
        obj.firstInstallmentByHQOnDate = ddmmToMMdd($('#firstInstallmentByHQOnDate').val());
        obj.isntallmentNumber = $('#isntallmentNumber').val();
        obj.isOffline = $('#isOffline').val();
        obj.optMode = 'SecondManualBillEntry';
        workMasterSave(obj);

    }

}

function getManualPaidWorks() {
    var obj = {};
    obj.projectId = $('#projectId').val();
    $.ajax({
        type: "POST",
        url: basePath + "/master/manualPaidWorks",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindDataTableWithData(300, 0, 0, 0, 'manualPaidWorks Details', UserName, 0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [14], 'landscape');

        }
    });
}
function getManualSecondPaidWorks() {
    var obj = {};
    obj.projectId = $('#projectId').val();
    $.ajax({
        type: "POST",
        url: basePath + "/master/manualSecondPaidWorks",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindDataTableWithData(300, 0, 0, 0, 'Second Installment Manually Paid Works Details', UserName, 0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [14], 'landscape');

        }
    });
}

function allotPayment() {
    if (validateForm(['txtInoviceNo', 'txtTotalPaidAmount', 'txtPaymentRemarks'], ['ddlPaymentMode'], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.workId = $('#hfWorkId').val();
        obj.currentStage = $('#currentStage').val();
        obj.recentWorkSatus = $('#txtComment').val();
        obj.optMode = 'updatePaymentOfWork';
        //workMasterSave(obj);
        //getWork();
    }
}
//******************Start Category Master**********************

function addEditZone() {
    //Ajax call here
    if (validateForm(['zoneName'], [], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.zoneName = $('#zoneName').val();
        obj.optMode = $('#optMode').val();
        obj.zoneId = $('#zoneId').val();
        obj.projectId = $('#projectId').val();
        zoneMasterSave(obj);
        $('#zoneName').val('');
        $('#categoryId').val(-1);
        $('#optMode').val('');
        $('#zoneName').focus();
    }
}
function zoneMasterSave(obj) {
    $.ajax({
        type: 'POST',
        url: basePath + "/master/zoneMasterSave",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (Data) {
            if (obj.optMode === "Update") {
                if (Data.split('|')[1] === "1") {
                    showMessage(Data);

                }
                else {
                    showMessage(Data);

                }
            }
            else if (obj.optMode === "Delete") {
                getZone();
                swal(Data.split('|')[0]);
            }
            else {
                showMessage(Data);
                $('#reset').click();
            }


        },
        error: function (err) {
            showMessage(err.message + "|3");
        }
    });
}
function deleteZone(id) {
    var obj = new Object();
    obj.optMode = "Delete";
    obj.zoneId = id;
    obj.projectId = $('#projectId').val();
    swal({
        title: "Are you sure?",
        text: "Are you sure you want to delete the record?",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "No, cancel plx!",
        closeOnConfirm: false,
        closeOnCancel: false
    },
        function (isConfirm) {
            if (isConfirm) {
                zoneMasterSave(obj);

            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });


}
function getZone() {
    var obj = {};
    obj.projectId = $('#projectId').val();
    $.ajax({
        type: "POST",
        url: basePath + "/master/getZone",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindDataTableWithData(300,0,0, 0, 'Zone Details', UserName, 0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [14], 'landscape');

        }
    });
}


function addEditMlaProfile() {
    //Ajax call here
    if (validateForm(['mlaName', 'mlaArea', 'year', 'districtName',], [], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.contactId = $('#contactId').val();
        obj.optMode = $('#optMode').val();
        obj.mlaName = $('#mlaName').val();
        obj.mlaArea = $('#mlaArea').val();
        obj.year = $('#year').val();
        obj.districtName = $('#districtName').val();
        obj.contactNo = $('#contactNo').val();
        obj.cugNo = $('#cugNo').val();
        obj.email = $('#email').val();
        if ($('#isActive').is(':checked')) {
            obj.isActive = true;
        } else {
            obj.isActive = false;
        }        
        mlaProfileSave(obj);
        $('#mlaName').val('');
        $('#mlaArea').val('');
        $('#year').val('');
        $('#districtName').val('');
        $('#contactNo').val('');
        $('#cugNo').val('');
        $('#email').val('');
        $('#isActive').prop('checked', false);
        $('#contactId').val(-1);
        $('#optMode').val('Insert');
        $('#mlaName').focus();
    }
}
function mlaProfileSave(obj) {
    $.ajax({
        type: 'POST',
        url: basePath + "/master/mlaProfileSave",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (Data) {
            if (obj.optMode === "Update") {
                if (Data.split('|')[1] === "1") {
                    showMessage(Data);

                }
                else {
                    showMessage(Data);

                }
            }
            else if (obj.optMode === "Delete") {
                getMlaProfile();
                swal(Data.split('|')[0]);
            }
            else {
                showMessage(Data);
                $('#reset').click();
            }


        },
        error: function (err) {
            showMessage(err.message + "|3");
        }
    });
}
function deleteMlaProfile(id) {
    var obj = new Object();
    obj.optMode = "Delete";
    obj.contactId = id;
   
    swal({
        title: "Are you sure?",
        text: "Are you sure you want to Change status the record?",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "Yes,Active Change Status",
        cancelButtonText: "No, cancel plz!",
        closeOnConfirm: false,
        closeOnCancel: false
    },
        function (isConfirm) {
            if (isConfirm) {
                mlaProfileSave(obj);

            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });


}
function getMlaProfile() {
    var obj = {};
    $.ajax({
        type: "POST",
        url: basePath + "/master/getMlaProfile",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindDataTableWithData(300, 0, 0, 0, 'Mla Profile', UserName, 0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [14], 'landscape');

        }
    });
}


function addEditDistrictProfile() {
    //Ajax call here
    if (validateForm(['officerName', 'designation', 'year', 'districtName',], [], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.contactId = $('#contactId').val();
        obj.optMode = $('#optMode').val();
        obj.officerName = $('#officerName').val();
        obj.designation = $('#designation').val();
        obj.year = $('#year').val();
        obj.districtName = $('#districtName').val();
        obj.contactNo = $('#contactNo').val();
        obj.cugNo = $('#cugNo').val();
        obj.email = $('#email').val();
        if ($('#isActive').is(':checked')) {
            obj.isActive = true;
        } else {
            obj.isActive = false;
        }
        districtProfileSave(obj);
        $('#officerName').val('');
        $('#designation').val('');
        $('#year').val('');
        $('#districtName').val('');
        $('#contactNo').val('');
        $('#cugNo').val('');
        $('#email').val('');
        $('#isActive').prop('checked', false);
        $('#contactId').val(-1);
        $('#optMode').val('Insert');
        $('#officerName').focus();
    }
}
function districtProfileSave(obj) {
    $.ajax({
        type: 'POST',
        url: basePath + "/master/districtProfileSave",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (Data) {
            if (obj.optMode === "Update") {
                if (Data.split('|')[1] === "1") {
                    showMessage(Data);
                }
                else {
                    showMessage(Data);
                }
            }
            else if (obj.optMode === "Delete") {
                getDistrictProfile();
                swal(Data.split('|')[0]);
            }
            else {
                showMessage(Data);
                $('#reset').click();
            }
        },
        error: function (err) {
            showMessage(err.message + "|3");
        }
    });
}
function deleteDistrictProfile(id) {
    var obj = new Object();
    obj.optMode = "Delete";
    obj.contactId = id;
    swal({
        title: "Are you sure?",
        text: "Are you sure you want to Change status the record?",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "Yes,Active Change Status",
        cancelButtonText: "No, cancel plz!",
        closeOnConfirm: false,
        closeOnCancel: false
    },
        function (isConfirm) {
            if (isConfirm) {
                districtProfileSave(obj);
            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });


}
function getDistrictProfile() {
    var obj = {};
    $.ajax({
        type: "POST",
        url: basePath + "/master/getDistrictProfile",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindDataTableWithData(300, 0, 0, 0, 'District Profile', UserName, 0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [14], 'landscape');

        }
    });
}



function deleteproposalPopup(id) {
    $('#proposalId').val(id);
    $('#btnOpenPopUpForward').click();
}
function deleteProp() {
    if (validateForm(['remarks'], [], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.optMode = "Delete";
        obj.proposalId = $('#proposalId').val();;
        obj.remarks = $('#remarks').val();
        obj.projectId = $('#projectId').val();
        proposalMasterSave(obj);
        $('#btnClosePopupDleete').click();
    }
}
function addEditProposal() {
    //Ajax call here
    if (validateForm(['proposalDetails'], [], [], [], [], [], [], [], [], [], [], [])) {
        const fileInput = $('#proposalFile');
        if (fileInput.get(0).files.length === 0) {            
            alert('माननीय विधायक के लेटर पैड पर कार्य के विवरण को अपलोड करें');
        } else {
            var obj = new Object();
            obj.proposalDetails = $('#proposalDetails').val();
            obj.optMode = $('#optMode').val();
            obj.proposalId = $('#proposalId').val();
            obj.guidDetail = $('#guidDetail').val();
            obj.proposalFile = $('#proposalFile').val();
            obj.projectId = $('#projectId').val();
            proposalMasterSave(obj);
            $('#proposalDetails').val('');
            $('#proposalId').val(-1);

            $('#proposalDetails').focus();
        }
        
    }
}
function proposalMasterSave(obj) {
    $.ajax({
        type: 'POST',
        url: basePath + "/master/proposalMasterSave",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (Data) {
            if (obj.optMode === "Update") {
                if (Data.split('|')[1] === "1") {
                    showMessage(Data);
                    location.reload();
                }
                else {
                    showMessage(Data);

                }
            }
            if (obj.optMode === "Insert") {
                if (Data.split('|')[1] === "1") {
                    showMessage(Data);
                    location.reload();
                }
                else {
                    showMessage(Data);

                }
            }
            else if (obj.optMode === "Delete") {
                getProposal();
                swal(Data.split('|')[0]);
            }
            else {
                showMessage(Data);
                $('#reset').click();
            }


        },
        error: function (err) {
            showMessage(err.message + "|3");
        }
    });
}
function deleteProposal(id) {
    var obj = new Object();
    obj.optMode = "Delete";
    obj.proposalId = id;
    obj.remarks = $('#remarks').val();
    obj.projectId = $('#projectId').val();
    swal({
        title: "Are you sure?",
        text: "Are you sure you want to Update the record?",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "No, cancel plx!",
        closeOnConfirm: false,
        closeOnCancel: false
    },
        function (isConfirm) {
            if (isConfirm) {
                proposalMasterSave(obj);

            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });


}
function getProposal() {
    var obj = {};
    obj.projectId = $('#projectId').val();
    $.ajax({
        type: "POST",
        url: basePath + "/master/getProposal",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindDataTableWithData(300, 0, 0, 0, 'Proposal Details', UserName, 0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [14], 'landscape');

        }
    });
}
function getBackProposal() {
    var obj = {};
    obj.projectId = $('#projectId').val();
    $.ajax({
        type: "POST",
        url: basePath + "/master/getBackProposal",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindDataTableWithData(300, 0, 0, 0, 'Withdraw Proposal Details', UserName, 0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [14], 'landscape');

        }
    });
}



//******************End Category Master************************

function addEditBudget() {
    //Ajax call here
    if (validateForm(['allotedAmount'], ['financialYearId','installmentId', 'zoneId', 'districtId', 'seatTypeId', 'seatId'], [], [], [], [], [], [], [], [], [], [])) {
        if ($('#seatTypeId').val() == "1" && $('#electionYearId').val() == "-1") {
            showMessage('कृपया चुनावी सत्र चुनें |3');
        }
        else if ($('#installmentId').val() == "1" && $('#lastYearRemainingAmount').val() == "") {
            showMessage('गत वर्ष की अवशेष धनराशि भरें|3');
        } else {
        var obj = new Object();
        obj.budgetId = $('#budgetId').val();
        obj.installmentId = $('#installmentId').val();
        obj.optMode = $('#optMode').val();
        obj.zoneId = $('#zoneId').val();
        obj.districtId = $('#districtId').val();
        obj.seatTypeId = $('#seatTypeId').val();
        obj.seatId = $('#seatId').val();
        obj.goNo = $('#goNo').val();
        obj.financialYearId = $('#financialYearId').val();
        obj.electionYearId = $('#electionYearId').val();
        obj.projectId = $('#projectId').val();
        obj.allotedAmount = $('#allotedAmount').val();
        obj.lastYearRemainingAmount = $('#lastYearRemainingAmount').val();
        obj.lastYearRemainingAmountUsed = $('#lastYearRemainingAmountUsed').val();
        obj.lastYearRemainingAmountUnUsed = $('#lastYearRemainingAmountUnUsed').val();
        obj.allotedOnDate = ddmmToMMdd($('#allotedOnDate').val());
        budgetMasterSave(obj);

        $('#allotedAmount').val('0');
        $('#goNo').val('');
        $('#allotedOnDate').val('');
        $('#budgetId').val(-1);
        $('#optMode').val('Insert');
            $('#allotedAmount').focus();
        }
    }
}

function addEditBudgetOnDistrict() {
    //Ajax call here
    if (validateForm(['lastYearRemainingAmount', 'lastYearRemainingAmountUsed','lastYearRemainingAmountUnUsed'], [], [], [], [], [], [], [], [], [], [], [])) {
        if ($('#installmentId').val() == "1" && $('#lastYearRemainingAmount').val() == "") {
            showMessage('गत वर्ष की अवशेष धनराशि भरें|3');
        } else {
            var obj = new Object();
            obj.budgetId = $('#budgetId').val();            
            obj.optMode = 'updateOldYearRemainingBudget';            
            obj.lastYearRemainingAmount = $('#lastYearRemainingAmount').val();
            obj.lastYearRemainingAmountUsed = $('#lastYearRemainingAmountUsed').val();
            obj.lastYearRemainingAmountUnUsed = $('#lastYearRemainingAmountUnUsed').val();            
            budgetMasterSave(obj);

          
        }
    }
}
function budgetMasterSave(obj) {
    $.ajax({
        type: 'POST',
        url: basePath + "/master/budgetMasterSave",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (Data) {
            if (obj.optMode === "Update") {
                if (Data.split('|')[1] === "1") {
                    showMessage(Data);
                }
                else {
                    showMessage(Data);

                }
            }
            else if (obj.optMode === "updateOldYearRemainingBudget") {
                if (Data.split('|')[1] === "1") {
                    showMessage(Data);
                    
                }
                else {
                    showMessage(Data);

                }
            }
            else if (obj.optMode === "Delete") {
                getBudget();
                swal(Data.split('|')[0]);
            }
            else {
                showMessage(Data);
                $('#reset').click();
            }


        },
        error: function (err) {
            showMessage(err.message + "|3");
        }
    });
}
function deleteBudget(id) {
    var obj = new Object();
    obj.optMode = "Delete";
    obj.budgetId = id;
    obj.projectId = $('#projectId').val();
    swal({
        title: "Are you sure?",
        text: "Are you sure you want to delete the record?",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "No, cancel plx!",
        closeOnConfirm: false,
        closeOnCancel: false
    },
        function (isConfirm) {
            if (isConfirm) {
                budgetMasterSave(obj);

            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });


}
function getBudget() {
    var obj = {};
    obj.zoneId = $('#zoneId').val();
    obj.districtId = $('#districtId').val();
    obj.financialYearId = $('#financialYearId').val();
    obj.projectId = $('#projectId').val();
    $.ajax({
        type: "POST",
        url: basePath + "/master/getBudget",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindDataTableWithData (300,0,2,0, 'Budget Details', UserName, 0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [14], 'landscape');

        }
    });
}


function addEditNda() {
    //Ajax call here
    if (validateForm(['vidhayakName'], ['userId','nodalDistrictId','zoneId', 'districtId', 'seatTypeId','seatId'], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.ndaId = $('#ndaId').val();
        obj.userId = $('#userId').val();
        obj.optMode = $('#optMode').val();
        obj.zoneId = $('#zoneId').val();
        obj.districtId = $('#districtId').val();
        obj.seatTypeId = $('#seatTypeId').val();
        obj.seatId = $('#seatId').val();
        obj.nodalDistrictId = $('#nodalDistrictId').val();
        obj.financialYearId = -1;
        obj.electionYearId = $('#electionYearId').val();
        obj.projectId = $('#projectId').val();
        obj.vidhayakName = $('#vidhayakName').val();
        obj.mobile = $('#mobile').val();
        obj.email = $('#email').val();
        ndaMasterSave(obj);
        $('#vidhayakName').val('');
        $('#ndaId').val(-1);
        $('#optMode').val('Insert');
        $('#vidhayakName').focus();
    }
}
function ndaMasterSave(obj) {
    $.ajax({
        type: 'POST',
        url: basePath + "/master/ndaMasterSave",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (Data) {
            if (obj.optMode === "Update") {
                if (Data.split('|')[1] === "1") {
                    showMessage(Data);

                }
                else {
                    showMessage(Data);

                }
            }
            else if (obj.optMode === "Delete") {
                getNda();
                swal(Data.split('|')[0]);
            }
            else {
                showMessage(Data);
                $('#reset').click();
            }


        },
        error: function (err) {
            showMessage(err.message + "|3");
        }
    });
}
function deleteNda(id) {
    var obj = new Object();
    obj.optMode = "Delete";
    obj.ndaId = id;
    obj.projectId = $('#projectId').val();
    swal({
        title: "Are you sure?",
        text: "Are you sure you want to delete the record?",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "No, cancel plx!",
        closeOnConfirm: false,
        closeOnCancel: false
    },
        function (isConfirm) {
            if (isConfirm) {
                ndaMasterSave(obj);

            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });


}
function getNda() {
    var obj = {};
    obj.projectId = $('#projectId').val();
    $.ajax({
        type: "POST",
        url: basePath + "/master/getNda",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindReport(300, 0, 0, 0, 'Nda Details', UserName, 0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [14], 'landscape');

        }
    });
}

function addEditSeat() {
    //Ajax call here
    if (validateForm(['seat','seatNo'], ['districtId', 'seatTypeId', 'zoneId'], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
       
        obj.optMode = $('#optMode').val();
        obj.seatNo = $('#seatNo').val();
        obj.seat = $('#seat').val();
        obj.districtId = $('#districtId').val();
        obj.seatTypeId = $('#seatTypeId').val();
        obj.seatId = $('#seatId').val();      
        obj.projectId = $('#projectId').val();
        obj.zoneId = $('#zoneId').val();
        seatMasterSave(obj);
        $('#seat').val('');
        $('#seatId').val(-1);
        $('#optMode').val('Insert');
        $('#seat').focus();
    }
}
function seatMasterSave(obj) {
    $.ajax({
        type: 'POST',
        url: basePath + "/master/seatMasterSave",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (Data) {
            if (obj.optMode === "Update") {
                if (Data.split('|')[1] === "1") {
                    showMessage(Data);

                }
                else {
                    showMessage(Data);

                }
            }
            else if (obj.optMode === "Delete") {
                getSeat();
                swal(Data.split('|')[0]);
            }
            else {
                showMessage(Data);
                $('#reset').click();
            }


        },
        error: function (err) {
            showMessage(err.message + "|3");
        }
    });
}
function deleteSeat(id) {
    var obj = new Object();
    obj.optMode = "Delete";
    obj.seatId = id;
    obj.projectId = $('#projectId').val();
    swal({
        title: "Are you sure?",
        text: "Are you sure you want to delete the record?",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "No, cancel plx!",
        closeOnConfirm: false,
        closeOnCancel: false
    },
        function (isConfirm) {
            if (isConfirm) {
                seatMasterSave(obj);

            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });


}
function getSeat() {
    var obj = {};
    obj.projectId = $('#projectId').val();
    $.ajax({
        type: "POST",
        url: basePath + "/master/getSeat",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindDataTableWithData(300, 0, 0, 0, 'Seat Details', UserName, 0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [14], 'landscape');

        }
    });
}

//******************Start Category Master**********************

function addEditWorkType() {
    //Ajax call here
    if (validateForm(['workTypeName'], ['categoryId'], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.workTypeName = $('#workTypeName').val();
        obj.optMode = $('#optMode').val();
        obj.workTypeId = $('#workTypeId').val();
        obj.categoryId = $('#categoryId').val();
        obj.projectId = $('#projectId').val();
        workTypeMasterSave(obj);
        $('#workTypeName').val('');
        $('#categoryId').val(-1);
        $('#workTypeId').val(-1);
        $('#optMode').val('Insert');
        $('#workTypeName').focus();
    }
}
function workTypeMasterSave(obj) {
    $.ajax({
        type: 'POST',
        url: basePath + "/master/workTypeMasterSave",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (Data) {
            if (obj.optMode === "Update") {
                if (Data.split('|')[1] === "1") {
                    showMessage(Data);

                }
                else {
                    showMessage(Data);

                }
            }
            else if (obj.optMode === "Delete") {
                getWorkType();
                swal(Data.split('|')[0]);
            }
            else {
                showMessage(Data);
                $('#reset').click();
            }


        },
        error: function (err) {
            showMessage(err.message + "|3");
        }
    });
}
function deleteWorkType(id) {
    var obj = new Object();
    obj.optMode = "Delete";
    obj.workTypeId = id;
    obj.projectId = $('#projectId').val();
    swal({
        title: "Are you sure?",
        text: "Are you sure you want to delete the record?",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "No, cancel plx!",
        closeOnConfirm: false,
        closeOnCancel: false
    },
        function (isConfirm) {
            if (isConfirm) {
                workTypeMasterSave(obj);

            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });


}
function getWorkType() {
    var obj = {};
    obj.projectId = $('#projectId').val();
    $.ajax({
        type: "POST",
        url: basePath + "/master/getWorkType",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindDataTableWithData(300,0,0, 0, 'Category', UserName, 0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [14], 'landscape');

        }
    });
}

//******************End Category Master************************



//******************Start Category Master**********************

function addEditPlan() {
    //Ajax call here
    if (validateForm(['planName'], [], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.planName = $('#planName').val();
        obj.optMode = $('#optMode').val();
        obj.planId = $('#planId').val();
        obj.projectId = $('#projectId').val();
        planMasterSave(obj);
        $('#planName').val('');
        $('#categoryId').val(-1);
        $('#optMode').val('');
        $('#planName').focus();
    }
}
function planMasterSave(obj) {
    $.ajax({
        type: 'POST',
        url: basePath + "/master/planMasterSave",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (Data) {
            if (obj.optMode === "Update") {
                if (Data.split('|')[1] === "1") {
                    showMessage(Data);

                }
                else {
                    showMessage(Data);

                }
            }
            else if (obj.optMode === "Delete") {
                getPlan();
                swal(Data.split('|')[0]);
            }
            else {
                showMessage(Data);
                $('#reset').click();
            }


        },
        error: function (err) {
            showMessage(err.message + "|3");
        }
    });
}
function deletePlan(id) {
    var obj = new Object();
    obj.optMode = "Delete";
    obj.planId = id;
    obj.projectId = $('#projectId').val();
    swal({
        title: "Are you sure?",
        text: "Are you sure you want to delete the record?",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "No, cancel plx!",
        closeOnConfirm: false,
        closeOnCancel: false
    },
        function (isConfirm) {
            if (isConfirm) {
                planMasterSave(obj);

            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });


}
function getPlan() {
    var obj = {};
    obj.projectId = $('#projectId').val();
    $.ajax({
        type: "POST",
        url: basePath + "/master/getPlan",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindDataTableWithData(300,0,0, 0, 'Category', UserName, 0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [14], 'landscape');

        }
    });
}


//******************Start Category Master**********************

function addEditBasti() {
    //Ajax call here
    if (validateForm(['bastiName'], ['typeId'], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.districtId = $('#districtId').val();
        obj.zoneId = $('#zoneId').val();
        obj.divisionId = $('#divisionId').val();
        obj.wardId = $('#wardId').val();
        obj.typeOfBasti = $('#typeOfBasti').val();       
        obj.bastiName = $('#bastiName').val();
        obj.optMode = $('#optMode').val();
        obj.bastiId = $('#bastiId').val();
        obj.typeId = $('#typeId').val();
        obj.projectId = $('#projectId').val();
        bastiMasterSave(obj);
        $('#bastiName').val('');
        $('#ward').val('');
        $('#bastiId').val(-1);
        $('#districtId').val(-1);
        $('#zoneId').val(-1);
        $('#divisionId').val(-1);
        $('#optMode').val('Insert');
        $('#bastiName').focus();
    }
}
function bastiMasterSave(obj) {
    $.ajax({
        type: 'POST',
        url: basePath + "/master/bastiMasterSave",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (Data) {
            if (obj.optMode === "Update") {
                if (Data.split('|')[1] === "1") {
                    showMessage(Data);

                }
                else {
                    showMessage(Data);

                }
            }
            else if (obj.optMode === "Delete") {
                getBasti();
                swal(Data.split('|')[0]);
            }
            else {
                showMessage(Data);
                $('#reset').click();
            }


        },
        error: function (err) {
            showMessage(err.message + "|3");
        }
    });
}
function deleteBasti(id) {
    var obj = new Object();
    obj.optMode = "Delete";
    obj.bastiId = id;
    obj.projectId = $('#projectId').val();
    swal({
        title: "Are you sure?",
        text: "Are you sure you want to delete the record?",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "No, cancel plx!",
        closeOnConfirm: false,
        closeOnCancel: false
    },
        function (isConfirm) {
            if (isConfirm) {
                bastiMasterSave(obj);

            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });


}
function getBasti() {
    var obj = {};
    obj.projectId = $('#projectId').val();
    obj.zoneId = $('#zoneId').val();
    obj.districtId = $('#districtId').val();
    obj.divisionId = $('#divisionId').val();
    obj.wardId = $('#wardId').val();
    $.ajax({
        type: "POST",
        url: basePath + "/master/getBasti",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
          

           bindDataTableWithData(300, 0, 0, 0, 'Category', UserName, 0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [14], 'landscape');

        }
    });
}

function addEditWard() {
    //Ajax call here
    if (validateForm(['wardName'], ['typeId','districtId', 'zoneId','divisionId'], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.districtId = $('#districtId').val();
        obj.zoneId = $('#zoneId').val();
        obj.typeId = $('#typeId').val();
        obj.divisionId = $('#divisionId').val();
        obj.wardId = $('#wardId').val();
        obj.wardNo = $('#wardNo').val();
        obj.wardName = $('#wardName').val();
        obj.optMode = $('#optMode').val();      
        obj.projectId = $('#projectId').val();
        wardMasterSave(obj);
        $('#wardName').val('');
        $('#wardNo').val('');
        $('#wardId').val(-1);
        $('#districtId').val(-1);
        $('#zoneId').val(-1);
        $('#divisionId').val(-1);
        $('#optMode').val('Insert');
        $('#wardName').focus();
    }
}
function wardMasterSave(obj) {
    $.ajax({
        type: 'POST',
        url: basePath + "/master/wardMasterSave",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (Data) {
            if (obj.optMode === "Update") {
                if (Data.split('|')[1] === "1") {
                    showMessage(Data);

                }
                else {
                    showMessage(Data);

                }
            }
            else if (obj.optMode === "Delete") {
                getWard();
                swal(Data.split('|')[0]);
            }
            else {
                showMessage(Data);
                $('#reset').click();
            }


        },
        error: function (err) {
            showMessage(err.message + "|3");
        }
    });
}
function deleteWard(id) {
    var obj = new Object();
    obj.optMode = "Delete";
    obj.wardId = id;
    obj.projectId = $('#projectId').val();
    swal({
        title: "Are you sure?",
        text: "Are you sure you want to delete the record?",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "No, cancel plx!",
        closeOnConfirm: false,
        closeOnCancel: false
    },
        function (isConfirm) {
            if (isConfirm) {
                wardMasterSave(obj);

            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });


}
function getWard() {
    var obj = {};
    obj.projectId = $('#projectId').val();
    obj.zoneId = $('#zoneId').val();
    obj.districtId = $('#districtId').val();
    obj.divisionId = $('#divisionId').val();
    $.ajax({
        type: "POST",
        url: basePath + "/master/getWard",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindDataTableWithData(300, 0, 0, 0, 'Category', UserName, 0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [14], 'landscape');

        }
    });
}


function addEditBastiSurvey() {
    //Ajax call here
    if (validateForm(['bastiTotalPapulation', 'bastiSCSTPapulation','waterLineMarks'], [], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.bastiSurveyId = $('#bastiSurveyId').val();
        obj.projectId = $('#projectId').val();
        obj.zoneId = $('#zoneId').val();
        obj.districtId = $('#districtId').val();        
        obj.divisionId = $('#divisionId').val();
        obj.wardId = $('#wardId').val();
        obj.bastiId = $('#bastiId').val();
        obj.bastiTotalPapulation = $('#bastiTotalPapulation').val();
        obj.bastiSCSTPapulation = $('#bastiSCSTPapulation').val();
        obj.waterLineMarks = $('#waterLineMarks').val();
        obj.roadLightMarks = $('#roadLightMarks').val();
        obj.roadMarks = $('#roadMarks').val();
        obj.naliMarks = $('#naliMarks').val();
        obj.sevegLineMarks = $('#sevegLineMarks').val();
        obj.totalMarks = $('#totalMarks').val();
        obj.optMode = $('#optMode').val();
        bastiSurveyMasterSave(obj);
        $('#bastiSurveyId').val(-1);
        $('#districtId').val(-1);
        $('#zoneId').val(-1);
        $('#divisionId').val(-1);
        $('#optMode').val('Insert');
        
    }
}
function bastiSurveyMasterSave(obj) {
    $.ajax({
        type: 'POST',
        url: basePath + "/master/bastiSurveyMasterSave",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (Data) {
            if (obj.optMode === "Update") {
                if (Data.split('|')[1] === "1") {
                    showMessage(Data);

                }
                else {
                    showMessage(Data);

                }
            }
            else if (obj.optMode === "Delete") {
                getBastiSurvey();
                swal(Data.split('|')[0]);
            }
            else {
                showMessage(Data);
                $('#reset').click();
            }


        },
        error: function (err) {
            showMessage(err.message + "|3");
        }
    });
}
function deleteBastiSurvey(id) {
    var obj = new Object();
    obj.optMode = "Delete";
    obj.bastiSurveyId = id;
    obj.projectId = $('#projectId').val();
    swal({
        title: "Are you sure?",
        text: "Are you sure you want to delete the record?",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "No, cancel plx!",
        closeOnConfirm: false,
        closeOnCancel: false
    },
        function (isConfirm) {
            if (isConfirm) {
                bastiSurveyMasterSave(obj);

            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });


}
function getBastiSurvey() {
    var obj = {};
    obj.projectId = $('#projectId').val();
    $.ajax({
        type: "POST",
        url: basePath + "/master/getBastiSurvey",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindReport(300, 0, 4, 0, 'Category', UserName, 0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [14], 'landscape');

        }
    });
}




function addEditYear() {
    //Ajax call here
    if (validateForm(['yearName'], ['yearTypeId'], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.yearName = $('#yearName').val();
        obj.optMode = $('#optMode').val();
        obj.yearId = $('#yearId').val();
        obj.yearTypeId = $('#yearTypeId').val();
        obj.projectId = $('#projectId').val();
        yearMasterSave(obj);
        $('#yearName').val('');

        $('#yearId').val(-1);
        $('#optMode').val('');
        $('#yearName').focus();
    }
}
function yearMasterSave(obj) {
    $.ajax({
        type: 'POST',
        url: basePath + "/master/yearMasterSave",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (Data) {
            if (obj.optMode === "Update") {
                if (Data.split('|')[1] === "1") {
                    showMessage(Data);

                }
                else {
                    showMessage(Data);

                }
            }
            else if (obj.optMode === "Delete") {
                getYear();
                swal(Data.split('|')[0]);
            }
            else {
                showMessage(Data);
                $('#reset').click();
            }


        },
        error: function (err) {
            showMessage(err.message + "|3");
        }
    });
}
function deleteYear(id) {
    var obj = new Object();
    obj.optMode = "Delete";
    obj.yearId = id;
    obj.projectId = $('#projectId').val();
    swal({
        title: "Are you sure?",
        text: "Are you sure you want to delete the record?",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "No, cancel plx!",
        closeOnConfirm: false,
        closeOnCancel: false
    },
        function (isConfirm) {
            if (isConfirm) {
                yearMasterSave(obj);

            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });


}
function getYear() {
    var obj = {};
    obj.projectId = $('#projectId').val();
    $.ajax({
        type: "POST",
        url: basePath + "/master/getYear",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindDataTableWithData(300,0,0, 0, 'Year', UserName, 0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [14], 'landscape');

        }
    });
}


function addEditDistrict() {
    //Ajax call here
    if (validateForm(['districtName'], ['zoneId'], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.districtName = $('#districtName').val();
        obj.optMode = $('#optMode').val();
        obj.districtId = $('#districtId').val();
        obj.zoneId = $('#zoneId').val();
       
        districtMasterSave(obj);
        $('#districtName').val('');

        $('#districtId').val(-1);
        $('#optMode').val('');
        $('#districtName').focus();
    }
}
function districtMasterSave(obj) {
    $.ajax({
        type: 'POST',
        url: basePath + "/master/districtMasterSave",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (Data) {
            if (obj.optMode === "Update") {
                if (Data.split('|')[1] === "1") {
                    showMessage(Data);

                }
                else {
                    showMessage(Data);

                }
            }
            else if (obj.optMode === "Delete" || obj.optMode === "ActivePla") {
                getDistrict();
                swal(Data.split('|')[0]);
            }
            else if (obj.optMode === "DeleteExcel") {
                getDistrictToDelete();
                swal(Data.split('|')[0]);
            }
            else {
                showMessage(Data);
                $('#reset').click();
            }


        },
        error: function (err) {
            showMessage(err.message + "|3");
        }
    });
}
function deleteDistrict(id) {
    var obj = new Object();
    obj.optMode = "Delete";
    obj.districtId = id;
    obj.projectId = $('#projectId').val();
    swal({
        title: "Are you sure?",
        text: "Are you sure you want to delete the record?",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "No, cancel plx!",
        closeOnConfirm: false,
        closeOnCancel: false
    },
        function (isConfirm) {
            if (isConfirm) {
                districtMasterSave(obj);

            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });


}
function activePLADistrict(id) {
    var obj = new Object();
    obj.optMode = "ActivePla";
    obj.districtId = id;
    obj.projectId = $('#projectId').val();
    swal({
        title: "Are you sure?",
        text: "Are you sure you want to Update Status for this District?",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "No, cancel plz!",
        closeOnConfirm: false,
        closeOnCancel: false
    },
        function (isConfirm) {
            if (isConfirm) {
                districtMasterSave(obj);

            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });


}



function addEditPlaCode() {
    //Ajax call here
    if (validateForm(['plaCode', 'treaCode', 'headCode', 'schemeCode', 'yearName', 'ddoCode'], ['yearId','districtId'], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.yearName = $('#yearName').val(); 
        obj.plaCode = $('#plaCode').val();  
        obj.headCode = $('#headCode').val();  
        obj.treaCode = $('#treaCode').val();  
        obj.schemeCode = $('#schemeCode').val();  
        obj.yearId = $('#yearId').val();  
        obj.districtId = $('#districtId').val();
        obj.plaCodeId = $('#plaCodeId').val();
        obj.ddoCode = $('#ddoCode').val();      
        obj.optMode = $('#optMode').val();
        plaCodeMasterSave(obj);
        $('#plaCode').val('');
        $('#treaCode').val('');
        $('#schemeCode').val('');
        $('#yearId').val(-1);
        $('#districtId').val(-1);
        $('#optMode').val('');
        $('#plaCode').focus();
    }
}
function plaCodeMasterSave(obj) {
    $.ajax({
        type: 'POST',
        url: basePath + "/master/plaCodeMasterSave",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (Data) {
            if (obj.optMode === "Update") {
                if (Data.split('|')[1] === "1") {
                    showMessage(Data);

                }
                else {
                    showMessage(Data);

                }
            }
            else if (obj.optMode === "Delete") {
                getPlaCode();
                swal(Data.split('|')[0]);
            }
           
            else {
                showMessage(Data);
                $('#reset').click();
            }


        },
        error: function (err) {
            showMessage(err.message + "|3");
        }
    });
}
function deletePlaCode(id) {
    var obj = new Object();
    obj.optMode = "Delete";
    obj.placodeId = id;
    obj.projectId = $('#projectId').val();
    swal({
        title: "Are you sure?",
        text: "Are you sure you want to delete the record?",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "No, cancel plz!",
        closeOnConfirm: false,
        closeOnCancel: false
    },
        function (isConfirm) {
            if (isConfirm) {
                plaCodeMasterSave(obj);

            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });


}
function getPlaCode() {
    var obj = {};
    obj.projectId = $('#projectId').val();
    $.ajax({
        type: "POST",
        url: basePath + "/master/getPlaCode",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindReport(300, 0, 0, 0, 'Pla Code', UserName, 0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [14], 'landscape');

        }
    });
}


function activePLADistrict(id) {
    var obj = new Object();
    obj.optMode = "ActivePla";
    obj.districtId = id;
    obj.projectId = $('#projectId').val();
    swal({
        title: "Are you sure?",
        text: "Are you sure you want to Update Status for this District?",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "Yes, Change it!",
        cancelButtonText: "No, Cancel plz!",
        closeOnConfirm: false,
        closeOnCancel: false
    },
        function (isConfirm) {
            if (isConfirm) {
                districtMasterSave(obj);

            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });


}





function selectData(obj, urll, title, leftColumn, rightColumn) {

    $.ajax({
        type: "POST",
        url: basePath + urll,
        contentType: 'application/json; charset=utf-8',
        // dataType: "json",
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindReport(300, 0, leftColumn, rightColumn, title, UserName, 0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [14], 'landscape');


        }
    });
    $('#demo').focus();
    // $("#simpledatatable td").addClass("customfont");
}

function getDistrict() {
    var obj = {};
    obj.projectId = $('#projectId').val();
    $.ajax({
        type: "POST",
        url: basePath + "/master/getDistrict",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindDataTableWithData(300,0,0, 0, 'District', UserName, 0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [14], 'landscape');

        }
    });
}

function addEditWork() {
    //Ajax call here
    if (validateForm(['workName', 'proposedAmount' ,'recentWorkSatus'], ['yearId','zoneId', 'districtId', 'divisionId', 'wardId', 'bastiId','workTypeId'], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.zoneId = $('#zoneId').val();
        obj.projectId = $('#projectId').val();
        obj.workId = $('#workId').val();
        obj.districtId = $('#districtId').val();       
        obj.yearId = $('#yearId').val();
        obj.workTypeId = $('#workTypeId').val();
        obj.bastiId = $('#bastiId').val();
        obj.wardId = $('#wardId').val();
        obj.divisionId = $('#divisionId').val();

        obj.workName = $('#workName').val(); 
        //obj.sanctionedDate = ddmmToMMdd($('#sanctionedDate').val());
        //obj.dateOfCompletion = ddmmToMMdd($('#dateOfCompletion').val());
        //obj.dateOfStart = ddmmToMMdd($('#dateOfStart').val());
        obj.referenceName = $('#referenceName').val();
        obj.sambodhitMahanubhav = $('#sambodhitMahanubhav').val();
        obj.proposedAmount = $('#proposedAmount').val();
        obj.currentStage = $('#currentStage').val();
        obj.remarks = $('#remarks').val();
        //obj.vendorId = $('#vendorId').val();
        //obj.acceptedMoney = $('#acceptedMoney').val();
        //obj.financialAcceptedMoney = $('#financialAcceptedMoney').val();
        //obj.firstEMIRecieved = $('#firstEMIRecieved').val();
        //obj.workCompletedPercentage = $('#workCompletedPercentage').val();
        //obj.financialWorkCompletedPercentage = $('#financialWorkCompletedPercentage').val();
        obj.recentWorkSatus = $('#recentWorkSatus').val();
        //obj.workOrderNo = $('#workOrderNo').val();
        //obj.TotalPaidAmount = $('#TotalPaidAmount').val();
        //obj.TotalRecievedAmount = $('#TotalRecievedAmount').val();
        //obj.bondAmount = $('#bondAmount').val();
        obj.optMode = $('#optMode').val();

        workMasterSave(obj);
        resetFormWithId('formWork');
        $('#categoryId').val(-1);
        $('#optMode').val('');
        $('#workName').focus();
    }
}


function updateWorkProgress() {
    debugger
    //Ajax call here
    if (validateForm([], ["tenderStatusId"], [], [], [], [], [], [], [], ["tenderStartDate"], [], [])) {
        var obj = new Object();       
        obj.projectId = $('#projectId').val();
        obj.guidDetail = $('#guidDetail').val();
        obj.workId = $('#workId').val();
        obj.tenderStatusId = $('#tenderStatusId').val();
        obj.tenderStartDate = ddmmToMMdd($('#tenderStartDate').val());
        obj.tenderEndDate = ddmmToMMdd($('#tenderEndDate').val());
        obj.workCompleteDateOfBond = ddmmToMMdd($('#workCompleteDateOfBond').val());
        obj.bondAmount = $('#bondAmount').val();
        obj.refundAmount = $('#refundAmount').val();
        obj.vendorId = $('#vendorId').val();
        obj.workCompletedPercentage = $('#workCompletedPercentage').val();
        obj.financialWorkCompletedPercentage = $('#financialWorkCompletedPercentage').val();
        obj.optMode = 'updateWorkProgress';
        workMasterSave(obj);
       
    }
}
function addEditDemandSecondInstallment() {
    //Ajax call here
    if (validateForm(['workCompletedPercentage', 'financialWorkCompletedPercentage', 'recentWorkSatus'], ['yearId', 'zoneId', 'districtId', 'divisionId',], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.zoneId = $('#zoneId').val();
        obj.projectId = $('#projectId').val();
        obj.workId = $('#workId').val();
        obj.districtId = $('#districtId').val();
        obj.yearId = $('#yearId').val();        
        obj.bastiId = $('#bastiId').val();
        obj.wardId = $('#wardId').val();
        obj.divisionId = $('#divisionId').val();
        obj.workCompletedPercentage = $('#workCompletedPercentage').val();
        obj.financialWorkCompletedPercentage = $('#financialWorkCompletedPercentage').val();
        obj.recentWorkSatus = $('#recentWorkSatus').val();
        obj.IsRequestedForSecondInstallmentByPO = true;
        //obj.RequestedForSecondInstallmentOn = ddmmToMMdd($('#RequestedForSecondInstallmentOn').val());
        obj.SecondInstallmentAmountByPO = $('#SecondInstallmentAmountByPO').val(); 
        obj.optMode = $('#optMode').val();
        obj.guidDetail = $('#guidDetail').val();
        workMasterSave(obj);
        resetFormWithId('formWork');
        $('#zoneId').val(-1);
        $('#optMode').val('UpdateSecondInstallment');
        $('#zoneId').focus();
    }
}

function allotWork() {
    //Ajax call here
    if (validateForm(['txtAllotmentDate'], ['ddlVendor'], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.allotmentDate = ddmmToMMdd($('#txtAllotmentDate').val());
        obj.projectId = $('#projectId').val();
        obj.workId = $('#workId').val();
        obj.vendorId = $('#ddlVendor').val();
        obj.remarks = $('#txtRemarks').val();
        obj.optMode = 'allotWork';
        workMasterSave(obj);
        selectAllotmentWork();
        $('#btnClose').click();
    }
}

function getGuidDetail() {
    var obj = new Object();
    obj.workId = $('#workId').val();
    obj.optMode = 'getGuidDetail';
    workMasterSave(obj);
}

function workMasterSave(obj) {
    $.ajax({
        type: 'POST',
        url: basePath + "/master/workMasterSave",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (Data) {
            if (obj.optMode === "Update") {
                if (Data.split('|')[1] === "1") {
                    showMessage(Data);

                }
                else {
                    showMessage(Data);

                }
            }
            else if (obj.optMode === "getGuidDetail") {
                if (Data.split('|')[1] === "1") {
                    $('#guidDetail').val(Data.split('|')[0]);
                    
                }
               
            }
            else if (obj.optMode === "updateGO") {
                if (Data.split('|')[1] === "1") {
                    $('#btnGOClose').click();
                    getDPRforGOUpload('selectDPRFORGOUpload');
                }
                swal(Data.split('|')[0]);
            }
            else if (obj.optMode === "updateSecondGO") {
                if (Data.split('|')[1] === "1") {
                    $('#btnGOClose').click();
                    getworkForSecondGOUpload('workForSecondGOUpload');
                }
                swal(Data.split('|')[0]);
            } 


            else if (obj.optMode === "UpdateFirstInstallmentByHQ") {
                if (Data.split('|')[1] === "1") {
                    showMessage(Data);
                    location.reload(true);
                }
               
            }
            else if (obj.optMode === "Delete" ) {
                getProposedWork('');
                swal(Data.split('|')[0]);
            }
            else if (obj.optMode === "DeleteTransactionRequest") {
                getDetailByWorkIDForUpdate();
                swal(Data.split('|')[0]);
            }
            
            else if (obj.optMode === "workTechnicalUpdate") {
                if (Data.split('|')[1] === "1") {
                    workAssignedIA();
                    $('#btnModalClose').click();
                }
                showMessage(Data);
                
            }

            
            else if (obj.optMode === "enterBillTransaction") {
                getWorkForFirstInstallmentBillStatus('selectWorkForFirstInstallmentStatus');
                swal(Data.split('|')[0]);
            }

            
            else if (obj.optMode === "resetPassword") {
                userProfile();
                swal(Data.split('|')[0]);
            }
            else if (obj.optMode === 'updateGuid' || obj.optMode === 'workPullBackAtIDA' || obj.optMode === 'resetBill' || obj.optMode === 'resetWorkSecondBill' || obj.optMode === 'workPullBackAtIA') {
                workAssignedIA();
                swal(Data.split('|')[0]);
            }
            else if (obj.optMode === "updateProposedStatus") {
                getProposedWork('');
                $('#btnProposedCloseButton').click();
                showMessage(Data);
            } else if (obj.optMode === "CheckBillOnKoshagar") {
                getWorkForFirstInstallmentBillStatus('selectWorkForFirstInstallmentStatus');
                showMessage(Data);
                
            } else if (obj.optMode === "checkBillResponse") {
                getWorkForFirstInstallmentBillStatus('selectWorkForFirstInstallmentStatus');
                showMessage(Data);

            } 
            else if (obj.optMode === "checkBillToken") {
                getWorkForFirstInstallmentBillStatus('selectWorkForFirstInstallmentStatus');
                showMessage(Data);

            }
            else if (obj.optMode === "CheckSecondBillOnKoshagar" || obj.optMode === "checkSecondBillResponse" || obj.optMode === "checkSecondBillToken" || obj.optMode === "confirmSecondBillTransaction" || obj.optMode ==="enterSecondBillTransaction")
            {
                getWorkForSecondInstallmentBillStatus('selectWorkForSecondInstallmentBillStatus')
                showMessage(Data);
            }
            else {
                showMessage(Data);
                $('#reset').click();
            }


        },
        error: function (err) {
            showMessage(err.message + "|3");
        }
    });
}

function containsSpecialCharacters(ctrl) {
   
    const regex = /^[a-zA-Z0-9 ]*$/;
    const inputVal = $('#' + ctrl).val();

    if (!regex.test(inputVal)) {
        alert('Invalid Character');
        // Remove the invalid character(s)
        $('#' + ctrl).val(inputVal.replace(/[^a-zA-Z0-9 ]/g, ""));
    } 
}
function workPullBackAtIDA(id) {
    var obj = new Object();
    obj.optMode = "workPullBackAtIDA";
    obj.workId = id;
    obj.projectId = $('#projectId').val();
    swal({
        title: "Are you sure?",
        text: "Are you sure you want to Pull Back this Work to IDA Login?",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "Yes, Pull it!",
        cancelButtonText: "No, cancel plz!",
        closeOnConfirm: false,
        closeOnCancel: false
    },
        function (isConfirm) {
            if (isConfirm) {
                workMasterSave(obj);
                workAssignedIA();

            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });


}

function resetWorkBill(id) {
    var obj = new Object();
    obj.optMode = "resetBill";
    obj.workId = id;
    obj.projectId = $('#projectId').val();
    swal({
        title: "Are you sure?",
        text: "Are you sure you want to Reset first Bill of this work?",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "Yes, Reset it!",
        cancelButtonText: "No, cancel plz!",
        closeOnConfirm: false,
        closeOnCancel: false
    },
        function (isConfirm) {
            if (isConfirm) {
                workMasterSave(obj);
                workAssignedIA();

            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });


}

function resetWorkSecondBill(id) {
    var obj = new Object();
    obj.optMode = "resetWorkSecondBill";
    obj.workId = id;
    obj.projectId = $('#projectId').val();
    swal({
        title: "Are you sure?",
        text: "Are you sure you want to Reset Second Bill of this work?",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "Yes, Reset it!",
        cancelButtonText: "No, cancel plz!",
        closeOnConfirm: false,
        closeOnCancel: false
    },
        function (isConfirm) {
            if (isConfirm) {
                workMasterSave(obj);
                workAssignedIA();

            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });


}
function updateGuid(id) {
    var obj = new Object();
    obj.optMode = "updateGuid";
    obj.workId = id;
    obj.projectId = $('#projectId').val();
    swal({
        title: "Are you sure?",
        text: "Are you sure you want to Reset this work if one document replace another, All Exisiting Document Will be deleted for this work, Estimate and other Orders",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "Yes, Reset it!",
        cancelButtonText: "No, cancel plz!",
        closeOnConfirm: false,
        closeOnCancel: false
    },
        function (isConfirm) {
            if (isConfirm) {
                workMasterSave(obj);
                workAssignedIA();

            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });


}
function workPullBackAtIA(id) {
    var obj = new Object();
    obj.optMode = "workPullBackAtIA";
    obj.workId = id;
    obj.projectId = $('#projectId').val();
    swal({
        title: "Are you sure?",
        text: "Are you sure you want to Pull Back this Work to Wokring Agency Login?",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "Yes, Pull it!",
        cancelButtonText: "No, cancel plz!",
        closeOnConfirm: false,
        closeOnCancel: false
    },
        function (isConfirm) {
            if (isConfirm) {
                workMasterSave(obj);
                workAssignedIA();

            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });


}
function rejectWork(id) {
    $('#workIdDelete').val(id); 
    $('#btnRejectWork').click();

}
function deleteWork(id) {
    var obj = new Object();
    obj.optMode = "Delete";
    obj.workId = id;
    obj.projectId = $('#projectId').val();
    swal({
        title: "Are you sure?",
        text: "Are you sure you want to delete the record?",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "No, cancel plx!",
        closeOnConfirm: false,
        closeOnCancel: false
    },
        function (isConfirm) {
            if (isConfirm) {
                workMasterSave(obj);
                getOldWork();
            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });


}

function deleteWorkByIDA(id) {
    var obj = new Object();
    obj.optMode = "deleteWorkByIDA";
    obj.workId = $('#workIdDelete').val();
    obj.remark = $('#rejectRemark').val();
    obj.projectId = $('#projectId').val();
    swal({
        title: "Are you sure?",
        text: "Are you sure you want to Reject this Work?",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "Yes, Reject it!",
        cancelButtonText: "No, cancel plz!",
        closeOnConfirm: false,
        closeOnCancel: false
    },
        function (isConfirm) {
            if (isConfirm) {
                workMasterSave(obj);
                getProposedWork('selectProposedWorkForApproval');
            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });


}
function deleteOldWork(id) {
    var obj = new Object();
    obj.optMode = "Delete";
    obj.workId = id;
    obj.projectId = $('#projectId').val();
    swal({
        title: "Are you sure?",
        text: "Are you sure you want to delete the record?",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "No, cancel plx!",
        closeOnConfirm: false,
        closeOnCancel: false
    },
        function (isConfirm) {
            if (isConfirm) {
                workMasterSave(obj);

            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });


}
function getWork() {
    var obj = {};
    obj.projectId = $('#projectId').val();

    $.ajax({
        type: "POST",
        url: basePath + "/master/getWork",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindReport(300, 0, 4, 0, 'Work Details', UserName, 0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [14], 'landscape');

        }
    });
}
function selectAllotmentWork() {
    var obj = {};
    obj.projectId = $('#projectId').val();
    obj.optMode = 'selectAllotmentWork';
    $.ajax({
        type: "POST",
        url: basePath + "/master/getWork",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindDataTableWithData(300,0,0, 0, 'Category', UserName, 0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [14], 'landscape');

        }
    });
}
function selectPaymentWork() {
    var obj = {};
    obj.projectId = $('#projectId').val();
    obj.optMode = 'selectPaymentWork';
    $.ajax({
        type: "POST",
        url: basePath + "/master/getWork",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindDataTableWithData(300,0,0, 0, 'Category', UserName, 0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [14], 'landscape');

        }
    });
}
//******************End Reservation Category Master************************


function addEditOldWork() {
    //Ajax call here
    if (validateForm(['workName', 'proposedAmount', 'qty', 'recentWorkSatus', 'firstEMIRecieved', "frstInstallmentLetterNoByHQ"], ['typeId', 'planId', 'yearId', 'zoneId', 'districtId', 'divisionId', 'workTypeId', 'wardId', 'bastiId', 'seatTypeId', 'electionYearId',"vendorId"], [], [], [], [], [], [], [], ["dateoFApprovalDPRByPO", "dateofDPRApprovalOfDistrict", "dateofDPRApprovalOfShasan", "goDate", "firstInstallmentByHQOnDate", "tenderStartDate","tenderEndDate"], [], [])) {
        var obj = new Object();
        obj.optMode = $('#optMode').val();
        obj.vidhayakZoneId = $('#vidhayakZoneId').val();
        obj.vidhayakDistrictId = $('#vidhayakDistrictId').val();
        obj.vidhayakSeatTypeId = $('#vidhayakSeatTypeId').val();
        obj.vidhayakSeatId = $('#vidhayakSeatId').val();
        obj.vidhayakElectionYearId = $('#vidhayakElectionYearId').val();
        obj.vidhayakName = $('#vidhayakName').val();
        obj.nodalDistrictId = $('#nodalDistrictId').val();
        obj.seatTypeId = $('#seatTypeId').val();
        obj.electionYearId = $('#electionYearId').val();

        obj.zoneId = $('#zoneId').val();
        obj.districtId = $('#districtId').val();
        obj.guidDetail = $('#guidDetail').val();
        obj.workId = $('#workId').val();
        obj.PaidAmountBySuda = $('#PaidAmountBySuda').val();
        obj.ExpenseAmountByDistrict = $('#ExpenseAmountByDistrict').val();

        obj.projectId = $('#projectId').val();
        obj.workName = $('#workName').val();
        obj.qty = $('#qty').val();
       
        obj.yearId = $('#yearId').val();
        obj.workTypeId = $('#workTypeId').val();
        obj.bastiId = $('#bastiId').val();
        obj.wardId = $('#wardId').val();
        obj.divisionId = $('#divisionId').val();
       
        obj.referenceName = $('#referenceName').val();
        //  obj.proposedDate = ddmmToMMdd($('#proposedDate').val());
        
        obj.sambodhitMahanubhav = $('#sambodhitMahanubhav').val();
        obj.proposedAmount = $('#proposedAmount').val();
        obj.currentStage = $('#currentStage').val();
        obj.remarks = $('#remarks').val();
        obj.recentWorkSatus = $('#recentWorkSatus').val();        
        if ($("#isProposedByULB").prop('checked') == true) {
            obj.isProposedByULB = true;
            obj.anumodanDate = ddmmToMMdd($('#anumodanDate').val());
        }
        if ($("#isConfirmByDistrict").prop('checked') == true) {
            obj.isConfirmByDistrict = true;
            obj.dateofApprovalOfDistrict = ddmmToMMdd($('#dateofApprovalOfDistrict').val());
        }
        if ($("#isConfirmByHQ").prop('checked') == true) {
            obj.isConfirmByHQ = true;
            obj.dateofApprovalOfHQ = ddmmToMMdd($('#dateofApprovalOfHQ').val());
        }
        if ($("#isConfirmByShasan").prop('checked') == true) {
            obj.isConfirmByShasan = true;
            obj.dateofApprovalOfShasan = ddmmToMMdd($('#dateofApprovalOfShasan').val());
        }
        if ($("#isDPRByPO").prop('checked') == true) {
            obj.isDPRByPO = true;
            obj.dateoFApprovalDPRByPO = ddmmToMMdd($('#dateofApprovalOfShasan').val());
        }
        if ($("#isDPRByDistrict").prop('checked') == true) {
            obj.isDPRByDistrict = true;
            obj.dateofDPRApprovalOfDistrict = ddmmToMMdd($('#dateofDPRApprovalOfDistrict').val());
        }
        if ($("#isDPRByHQ").prop('checked') == true) {
            obj.isDPRByHQ = true;
            obj.dateofDPRApprovalOfHQ = ddmmToMMdd($('#dateofDPRApprovalOfHQ').val());
        }
        if ($("#isDPRByShasan").prop('checked') == true) {
            obj.isDPRByShasan = true;
            obj.dateofDPRApprovalOfShasan = ddmmToMMdd($('#dateofDPRApprovalOfShasan').val());
        }
        obj.proposedAmountByHQ = $('#proposedAmountByHQ').val();
        obj.goDate = ddmmToMMdd($('#goDate').val());
        obj.firstEMIRecieved = $('#firstEMIRecieved').val();
        obj.frstInstallmentLetterNoByHQ = $('#frstInstallmentLetterNoByHQ').val();
        obj.firstInstallmentByHQOnDate = ddmmToMMdd($('#firstInstallmentByHQOnDate').val());


        obj.tenderStartDate = ddmmToMMdd($('#tenderStartDate').val());
        obj.tenderEndDate = ddmmToMMdd($('#tenderEndDate').val());
        obj.tenderStatusId = $('#tenderStatusId').val();
        obj.vendorId = $('#vendorId').val();
        obj.workCompletedPercentage = $('#workCompletedPercentage').val();
        obj.financialWorkCompletedPercentage = $('#financialWorkCompletedPercentage').val();
        workMasterSave(obj);
        resetFormWithId('formWork');
        $('#workId').val(-1);
        const newGuid = generateGUID();
        $('#guidDetail').val(newGuid);
        
        
    }
}
function generateGUID() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
        const r = Math.random() * 16 | 0;
        const v = c === 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}

function updateWorkPopup(proposalId,workId, workName, qty, proposedAmountByHQ) {
    $('#proposalId').val(proposalId);
    $('#workId').val(workId);
    $('#workName').val(workName);
    $('#qty').val(qty);
    $('#proposedAmountByHQ').val(proposedAmountByHQ);
    $('#btnWorkPopup').click();
    $('#btnUpdate').show();
  

}
function updateTechnicalWorkDetails() {

    if (validateForm(['proposalId','qty', 'workName', 'proposedAmountByHQ'], [], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.qty = $('#qty').val();
        obj.proposalId = $('#proposalId').val();
        obj.workName = $('#workName').val();
        obj.proposedAmountByHQ = $('#proposedAmountByHQ').val();
        obj.workId = $('#workId').val();
        obj.optMode = 'workTechnicalUpdate';
        $('#btnUpdate').hide();
        workMasterSave(obj);
    }

}

function addEditProposedWork() {
    //Ajax call here
    if (validateForm(['qty', 'workName', 'proposedAmount', 'recentWorkSatus', 'vidhayakName'], ['typeId','workTypeId', 'districtId', 'divisionId','proposalId'], [], [], [], [], [], [], [], [], [], [])) {
        if (parseInt($('#proposalId').val()) > 0) {
            var obj = new Object();
            obj.vidhayakZoneId = $('#vidhayakZoneId').val();
            obj.vidhayakDistrictId = $('#vidhayakDistrictId').val();
            obj.vidhayakSeatTypeId = $('#vidhayakSeatTypeId').val();
            obj.vidhayakSeatId = $('#vidhayakSeatId').val();
            obj.vidhayakElectionYearId = $('#vidhayakElectionYearId').val();
            obj.vidhayakName = $('#vidhayakName').val();
            obj.nodalDistrictId = $('#nodalDistrictId').val();
            obj.seatTypeId = $('#seatTypeId').val();
            obj.electionYearId = $('#electionYearId').val();
            obj.proposalId = $('#proposalId').val();
            obj.zoneId = $('#zoneId').val();
            obj.guidDetail = $('#guidDetail').val();
            obj.planId = $('#planId').val();
            obj.projectId = $('#projectId').val();
            obj.workId = $('#workId').val();
            obj.qty = $('#qty').val();
            obj.districtId = $('#districtId').val();
            obj.yearId = $('#yearId').val();
            obj.workTypeId = $('#workTypeId').val();
            obj.bastiId = $('#bastiId').val();
            obj.wardId = $('#wardId').val();
            obj.divisionId = $('#divisionId').val();
            obj.workName = $('#workName').val();
            obj.referenceName = $('#referenceName').val();
            //  obj.proposedDate = ddmmToMMdd($('#proposedDate').val());
            obj.anumodanDate = ddmmToMMdd($('#anumodanDate').val());
            obj.sambodhitMahanubhav = $('#sambodhitMahanubhav').val();
            obj.proposedAmount = $('#proposedAmount').val();
            obj.currentStage = $('#currentStage').val();
            obj.remarks = $('#remarks').val();
            obj.recentWorkSatus = $('#recentWorkSatus').val();
            obj.optMode = $('#optMode').val();

            workMasterSave(obj);
            resetFormWithId('formWork');
            $('#categoryId').val(-1);
            
            $('#workName').focus();
        }
        else {
            alert('कृपया  प्रस्ताव चुनें ');
        }
    }
}
function proposedworkMasterSave(obj) {
    $.ajax({
        type: 'POST',
        url: basePath + "/master/ProposedworkMasterSave",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (Data) {
            if (obj.optMode === "Update") {
                if (Data.split('|')[1] === "1") {
                    showMessage(Data);

                }
                else {
                    showMessage(Data);

                }
            }
            else if (obj.optMode === "Delete") {
                getProposedWork();
                swal(Data.split('|')[0]);
            }
            else {
                showMessage(Data);
                $('#reset').click();
            }


        },
        error: function (err) {
            showMessage(err.message + "|3");
        }
    });
}
function deleteProposedWork(id) {
    var obj = new Object();
    obj.optMode = "Delete";
    obj.workId = id;
    obj.projectId = $('#projectId').val();
    swal({
        title: "Are you sure?",
        text: "Are you sure you want to delete the record?",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "No, cancel plx!",
        closeOnConfirm: false,
        closeOnCancel: false
    },
        function (isConfirm) {
            if (isConfirm) {
                proposedworkMasterSave(obj);

            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });


}




function getProposedWork(optMode) {
    var obj = {};
    obj.optMode = optMode;
    obj.projectId = $('#projectId').val();
    obj.zoneId = $('#zoneId').val();
    obj.districtId = $('#districtId').val();
    obj.divisionId = $('#divisionId').val();
    $.ajax({
        type: "POST",
        url: basePath + "/master/getProposedWork",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindReport(300, 0, 2, 0, 'Work Details', UserName, 0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [14],'landscape');

        }
    });
    var rowCount = $('#simpledatatable tr').length;
    if (rowCount > 0) {
        $('#updateWorkButton').show();
    } else {
        $('#updateWorkButton').hide();
    }
    $("#simpledatatable tbody tr").each(function () {
        debugger
        var objection = $(this).find(".objection").val(); 
        var rejected = $(this).find(".rejected").val(); 
        if (objection==1) {          
            $(this).closest('tr').css("background-color", "yellow");
        }
        if (rejected == 1) {
            $(this).closest('tr').css("background-color", "#ef8276");
        }
        var isLatest = $(this).find(".isLatest").val();
        if (isLatest === "1") {
            $(this).closest('tr').css("background-color", "#ffeeba");
        }
    });
   
}

function getOldWork(optMode) {
    var obj = {};
    obj.optMode = optMode;
    obj.projectId = $('#projectId').val();
    obj.zoneId = $('#zoneId').val();
    obj.districtId = $('#districtId').val();
    obj.divisionId = $('#divisionId').val();
    obj.wardId = $('#wardId').val();
    obj.seatTypeId = $('#seatTypeId').val();
    obj.electionYearId = $('#electionYearId').val();
    obj.yearId = $('#yearId').val();
    obj.seatId = $('#seatId').val();
    obj.divisionId = $('#divisionId').val();
    $.ajax({
        type: "POST",
        url: basePath + "/master/getOldWork",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindReport(300, 0, 2, 0, 'Work Details', UserName, 0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [14], 'landscape');

        }
    });
    var rowCount = $('#simpledatatable tr').length;
    if (rowCount > 0) {
        $('#updateWorkButton').show();
    } else {
        $('#updateWorkButton').hide();
    }
    $("#simpledatatable tbody tr").each(function () {
        var objection = $(this).find(".objection").val();
        var rejected = $(this).find(".rejected").val();
        if (objection == 1) {
            $(this).closest('tr').css("background-color", "yellow");
        }
        if (rejected == 1) {
            $(this).closest('tr').css("background-color", "#ef8276");
        }
    });
}
function getWorkForDPR(optMode) {
    var obj = {};
    obj.optMode = optMode;
    obj.projectId = $('#projectId').val();
    obj.zoneId = $('#zoneId').val();
    obj.districtId = $('#districtId').val();
    obj.divisionId = $('#divisionId').val();
    $.ajax({
        type: "POST",
        url: basePath + "/master/selectWorkForDPRApproval",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindReport(300, 0, 2, 0, 'DPR Details of Sanction work by Shasan', UserName, 0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [14], 'landscape');

        }
    });
    var rowCount = $('#simpledatatable tr').length;
    if (rowCount > 0) {
        $('#updateWorkButton').show();
    } else {
        $('#updateWorkButton').hide();
    }

}

function getWorkForTender(optMode) {
    var obj = {};
    obj.optMode = optMode;
    obj.projectId = $('#projectId').val();
    obj.zoneId = $('#zoneId').val();
    obj.districtId = $('#districtId').val();
    obj.divisionId = $('#divisionId').val();
    $.ajax({
        type: "POST",
        url: basePath + "/master/selectWorkForDPRApproval",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindReport(300, 0, 2, 0, 'Tender Details of Sanction work by Shasan', UserName, 0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [14], 'landscape');

        }
    });
    

}

function getWorkForVendor(optMode) {
    var obj = {};
    obj.optMode = optMode;
    obj.projectId = $('#projectId').val();
    obj.zoneId = $('#zoneId').val();
    obj.districtId = $('#districtId').val();
    obj.divisionId = $('#divisionId').val();
    $.ajax({
        type: "POST",
        url: basePath + "/master/selectWorkForDPRApproval",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindReport(300, 0, 2, 0, 'Vendor Details of Sanction work by Shasan', UserName, 0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [14], 'landscape');

        }
    });
    var rowCount = $('#simpledatatable tr').length;
    if (rowCount > 0) {
        $('#updateWorkButton').show();
    } else {
        $('#updateWorkButton').hide();
    }

}

function getWorkForProgress(optMode) {
    var obj = {};
    obj.optMode = optMode;
    obj.projectId = $('#projectId').val();
    obj.zoneId = $('#zoneId').val();
    obj.districtId = $('#districtId').val();
    obj.divisionId = $('#divisionId').val();
    $.ajax({
        type: "POST",
        url: basePath + "/master/selectWorkForDPRApproval",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindReport(300, 0, 2, 0, 'Progress Details of Sanction work by Shasan', UserName, 0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [14], 'landscape');

        }
    });
    var rowCount = $('#simpledatatable tr').length;
    if (rowCount > 0) {
        $('#updateWorkButton').show();
    } else {
        $('#updateWorkButton').hide();
    }

}
function getDPRforGOUpload(optMode) {
    var obj = {};
    obj.optMode = optMode;
    obj.projectId = $('#projectId').val();
    obj.zoneId = $('#zoneId').val();
    obj.districtId = $('#districtId').val();
    obj.divisionId = $('#divisionId').val();
    $.ajax({
        type: "POST",
        url: basePath + "/master/selectWorkForDPRApproval",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindReport(300, 0, 2, 0, 'DPR Details of Sanction work by Shasan', UserName, 0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [14], 'landscape');

        }
    });
    var rowCount = $('#simpledatatable tr').length;
    if (rowCount > 0) {
        $('#btnOpenPopupForGO').show();
    } else {
        $('#btnOpenPopupForGO').hide();
    }

}
function getWorkForFirstInstallment(optMode) {
    var obj = {};
    obj.optMode = optMode;
    obj.projectId = $('#projectId').val();
    obj.zoneId = $('#zoneId').val();
    obj.districtId = $('#districtId').val();
    obj.divisionId = $('#divisionId').val();
    $.ajax({
        type: "POST",
        url: basePath + "/master/selectWorkForDPRApproval",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindReport(300, 0, 2, 0, 'Work Details of Sanction work by Shasan to Allot First Installment', UserName, 0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [14], 'landscape');

        }
    });
    var rowCount = $('#simpledatatable tr').length;
    if (rowCount > 0) {
        $('#btnUpdateFirstInstallment').show();
    } else {
        $('#btnUpdateFirstInstallment').hide();
    }

}

function openPopupForGO(){
    var checked = false; var countWork = 0; var totalAmount = 0;
    $(".checkbox").each(function () {
        if ($(this).is(":checked")) {
            checked = true;
            return false; // Exit the loop
        }
    });

    if (checked) {
        var a = false;
        var b = '';
        var optMode = '';
        $("#simpledatatable tbody tr").each(function () {
            var checkbox = $(this).find(".checkbox");
            var parts = $(this).find(".checkbox").attr("id").split("|");
            optMode = parts[0];
            if (checkbox.is(":checked")) {
                b = b + parts[2] +'_' + parts[1] + '|';
                countWork = countWork + 1;
                totalAmount = parseFloat(totalAmount) + parseFloat(parts[2]);
                
            } 
        });        
        $('#hfWorks').val(b);
        $('#btnOpenPopup').click();
        $('#spnTotalWork').text(countWork);
        $('#spnTotalAmount').text((totalAmount));
       
    } else {
        alert("No checkboxes are checked.");
        return false;
    }
   
}

function uploadGoFile() {
    uploadGO('goFile', getUniqueNumberByDatetime());
}

function updateGO() {
   
    var obj = new Object();
    obj.workDetails = $('#hfWorks').val(); 
    obj.optMode = 'updateGO';
    obj.goNo = $('#txtGoNo').val();
    obj.goDate = ddmmToMMdd($('#txtGODate').val()) ;
    obj.goFile = $('#GOLink').attr('href');    
    workMasterSave(obj);

}


function getworkForSecondGOUpload(optMode) {
    var obj = {};
    obj.optMode = optMode;
    obj.projectId = $('#projectId').val();
    obj.zoneId = $('#zoneId').val();
    obj.districtId = $('#districtId').val();
    obj.divisionId = $('#divisionId').val();
    $.ajax({
        type: "POST",
        url: basePath + "/master/selectWorkForSecondInstallment",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindReport(300, 0, 2, 0, 'DPR Details of Sanction work by Shasan', UserName, 0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [14], 'landscape');

        }
    });
    var rowCount = $('#simpledatatable tr').length;
    if (rowCount > 0) {
        $('#btnOpenPopupForGO').show();
    } else {
        $('#btnOpenPopupForGO').hide();
    }

}
function openPopupForSecondGO() {
    var checked = false; var countWork = 0; var totalAmount = 0;
    $(".checkbox").each(function () {
        if ($(this).is(":checked")) {
            checked = true;
            return false; // Exit the loop
        }
    });

    if (checked) {
        var a = false;
        var b = '';
        var optMode = '';
        $("#simpledatatable tbody tr").each(function () {
            var checkbox = $(this).find(".checkbox");
            var parts = $(this).find(".checkbox").attr("id").split("|");
            optMode = parts[0];
            if (checkbox.is(":checked")) {
                b = b + parts[2] + '_' + parts[1] + '|';
                countWork = countWork + 1;
                totalAmount = parseFloat(totalAmount) + parseFloat(parts[2]);

            }
        });
        $('#hfWorks').val(b);
        $('#btnOpenPopup').click();
        $('#spnTotalWork').text(countWork);
        $('#spnTotalAmount').text((totalAmount));

    } else {
        alert("No checkboxes are checked.");
        return false;
    }

}

function uploadSecondGoFile() {
    uploadGO('secondInstallmentShasandeshDoc', getUniqueNumberByDatetime());
}
function updateSecondGO() {

    var obj = new Object();
    obj.workDetails = $('#hfWorks').val();
    obj.optMode = 'updateSecondGO';
    obj.goNo = $('#txtGoNo').val();
    obj.goDate = ddmmToMMdd($('#txtGODate').val());
    obj.goFile = $('#GOLink').attr('href');
    workMasterSave(obj);

}


function enterBillTransaction(billId) {
    var obj = new Object();   
    obj.optMode = "enterBillTransaction"; 
    obj.billId = billId;
    obj.projectId = $('#projectId').val(); 
    
    swal({
        title: "Is Successfully Paid?",
        text: "Because this is PLA/DCL Account Type beneficiary, that's why you have to sure about beneficiary got the Payment Successfully. Are you sure and want to update the record?",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "Yes, Confirm Bill is Paid.",
        cancelButtonText: "No, Cancel plz!",
        closeOnConfirm: false,
        closeOnCancel: false
    },
        function (isConfirm) {
            if (isConfirm) {
               
                workMasterSave(obj);

            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });
}

function enterSecondBillTransaction(billId) {
    var obj = new Object();
    obj.optMode = "enterSecondBillTransaction";
    obj.billId = billId;
    obj.projectId = $('#projectId').val();

    swal({
        title: "Is Successfully Paid?",
        text: "Because this is PLA/DCL Account Type beneficiary, that's why you have to sure about beneficiary got the Payment Successfully. Are you sure and want to update the record?",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "Yes, Confirm Bill is Paid.",
        cancelButtonText: "No, Cancel plz!",
        closeOnConfirm: false,
        closeOnCancel: false
    },
        function (isConfirm) {
            if (isConfirm) {

                workMasterSave(obj);

            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });
}
function getWorkForSecondInstallmentBillGeneration(optMode) {
    var obj = {};
    obj.optMode = optMode;
    obj.projectId = $('#projectId').val();
    obj.zoneId = $('#zoneId').val();
    obj.districtId = $('#districtId').val();
    obj.divisionId = $('#divisionId').val();
    $.ajax({
        type: "POST",
        url: basePath + "/master/selectWorkForSecondInstallmentBillGeneration",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindReport(300, 0, 2, 0, 'Work Details of work to Allot Second Installment', UserName, 0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [14], 'landscape');

        }
    });
    var rowCount = $('#simpledatatable tr').length;
    if (rowCount > 0) {
        $('#btnUpdateFirstInstallment').show();
    } else {
        $('#btnUpdateFirstInstallment').hide();
    }

}

function generateSecondInstallmentBillOnButton(txtId, optMode, workId) {
    var obj = new Object();
    var b = '1_' + $('#' + txtId).val() + '_' + workId + '|'
    obj.workDetails = b;
    obj.optMode = optMode;
    $('#btnUpdateFirstInstallment').hide();
    workMasterSave(obj);
    getWorkForSecondInstallmentBillGeneration('selectWorkForSecondInstallmentBillGeneration');
}
function getWorkForSecondInstallmentBillStatus(optMode) {
    var obj = {};
    obj.optMode = optMode;
    obj.projectId = $('#projectId').val();
    obj.zoneId = $('#zoneId').val();
    obj.districtId = $('#districtId').val();
    obj.divisionId = $('#divisionId').val();
    $.ajax({
        type: "POST",
        url: basePath + "/master/selectWorkForSecondInstallmentBillStatus",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindReport(300, 0, 2, 0, 'Bill Details of Sanction work by Koshagar to Allot First Installment', UserName, 0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [14], 'landscape');

        }
    });
    var rowCount = $('#simpledatatable tr').length;
    if (rowCount > 0) {
        $('#btnUpdateFirstInstallment').hide();
    } else {
        $('#btnUpdateFirstInstallment').hide();
    }

}

function updateWorkStatus() {
    var checked = false;
    $(".checkbox").each(function () {
        if ($(this).is(":checked")) {
            checked = true;
            return false; // Exit the loop
        }
    });

    if (checked) {
        var a = false;
        var b = '';
        var optMode = '';
        $("#simpledatatable tbody tr").each(function () {
            var checkbox = $(this).find(".checkbox");
            var parts = $(this).find(".checkbox").attr("id").split("|");
            optMode = parts[0];
            if (checkbox.is(":checked")) {
                b = b + '1_' + $(this).find(".ddl").val() +'_'+ $(this).find(".text").val() + '_' + parts[1] + '|';

            }
            //else {
            //    b = b + '0_' + $(this).find(".text").val() + '_' + parts[1] + '|';
            //}
        });
        var obj = new Object();
        obj.workDetails = b;
        obj.optMode = optMode;
        workMasterSave(obj);
        $('#updateWorkButton').hide();
        console.log(b);
    } else {
        alert("No checkboxes are checked.");
        return false;
    }

}
function updateDPRStatus() {
    var checked = false;
    $(".checkbox").each(function () {
        if ($(this).is(":checked")) {
            checked = true;
            return false; // Exit the loop
        }
    });

    if (checked) {
        var a = false;
        var b = '';
        var optMode = '';
        $("#simpledatatable tbody tr").each(function () {
            var checkbox = $(this).find(".checkbox");
            var parts = $(this).find(".checkbox").attr("id").split("|");

            optMode = parts[0];
            if (checkbox.is(":checked")) {
                b = b + '1_' + $(this).find(".ddl").val() + '_' + $(this).find(".text").val() + '_' + parts[1] + '|';

            } else {
                b = b + '0_' + $(this).find(".ddl").val() + '_' + $(this).find(".text").val() + '_' + parts[1] + '|';
            }
        });
        var obj = new Object();
        obj.workDetails = b;
        obj.optMode = optMode;
        workMasterSave(obj);
        $('#updateWorkButton').hide();
        console.log(b);
    } else {
        alert("No checkboxes are checked.");
        return false;
    }
}
function getWorkForFirstInstallmentBillGeneration(optMode) {
    var obj = {};
    obj.optMode = optMode;
    obj.projectId = $('#projectId').val();
    obj.zoneId = $('#zoneId').val();
    obj.districtId = $('#districtId').val();
    obj.divisionId = $('#divisionId').val();
    $.ajax({
        type: "POST",
        url: basePath + "/master/selectWorkForDPRApproval",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindReport(300, 0, 2, 0, 'Work Details of Sanction work by Shasan to Allot First Installment', UserName, 0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [14], 'landscape');

        }
    });
    var rowCount = $('#simpledatatable tr').length;
    if (rowCount > 0) {
        $('#btnUpdateFirstInstallment').show();
    } else {
        $('#btnUpdateFirstInstallment').hide();
    }

}
function getWorkForFirstInstallmentBillStatus(optMode) {
    var obj = {};
    obj.optMode = optMode;
    obj.projectId = $('#projectId').val();
    obj.zoneId = $('#zoneId').val();
    obj.districtId = $('#districtId').val();
    obj.divisionId = $('#divisionId').val();
    $.ajax({
        type: "POST",
        url: basePath + "/master/selectWorkForDPRApproval",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindReport(300, 0, 2, 0, 'Bill Details of Sanction work by Koshagar to Allot First Installment', UserName, 0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [14], 'landscape');

        }
    });
    var rowCount = $('#simpledatatable tr').length;
    if (rowCount > 0) {
        $('#btnUpdateFirstInstallment').hide();
    } else {
        $('#btnUpdateFirstInstallment').hide();
    }

}
function generateFirstInstallmentBill() {
    var checked = false;
    $(".checkbox").each(function () {
        if ($(this).is(":checked")) {
            checked = true;
            return false; // Exit the loop
        }
    });

    if (checked) {
        var a = false;
        var b = '';
        var optMode = '';
        $("#simpledatatable tbody tr").each(function () {
            var checkbox = $(this).find(".checkbox");
            var parts = $(this).find(".checkbox").attr("id").split("|");
            optMode = parts[0];
            if (checkbox.is(":checked")) {
                b = b + '1_' + $(this).find(".text").val() + '_' + parts[1] + '|';

            } else {
                b = b + '0_' + $(this).find(".text").val() + '_' + parts[1] + '|';
            }
        });
        var obj = new Object();
        obj.workDetails = b;
        obj.optMode = optMode;
        $('#btnUpdateFirstInstallment').hide();
        workMasterSave(obj);
       
        console.log(b);
    } else {
        alert("No checkboxes are checked.");
        return false;
    }

}

function generateFirstInstallmentBillOnButton(txtId,optMode,workId) {
    var obj = new Object();
    var b = '1_' + $('#'+txtId).val() + '_' + workId + '|'
    obj.workDetails = b;
    obj.optMode = optMode;
    $('#btnUpdateFirstInstallment').hide();
    workMasterSave(obj);
    getWorkForFirstInstallmentBillGeneration('selectWorkForBillGeneration');
}


function generateReturnBillOnButton(txtId, optMode, workId) {
    var obj = new Object();
    var b = '1_' + $('#' + txtId).val() + '_' + workId + '|'
    obj.workDetails = b;
    obj.optMode = optMode;
    $('#btnUpdateFirstInstallment').hide();
    workMasterSave(obj);
    getWorkForFirstInstallmentBillGeneration('selectWorkForBillGeneration');
}


function generateReturnSecondBillOnButton(txtId, optMode, workId) {
    var obj = new Object();
    var b = '1_' + $('#' + txtId).val() + '_' + workId + '|'
    obj.workDetails = b;
    obj.optMode = optMode;
    $('#btnUpdateFirstInstallment').hide();
    workMasterSave(obj);
    getWorkForFirstInstallmentBillGeneration('selectWorkForBillGeneration');
}

function updateFirstInstallment() {
    var checked = false;
    $(".checkbox").each(function () {
        if ($(this).is(":checked")) {
            checked = true;
            return false; // Exit the loop
        }
    });

    if (checked) {
        var a = false;
        var b = '';
        var optMode = '';
        $("#simpledatatable tbody tr").each(function () {
            var checkbox = $(this).find(".checkbox");
            var parts = $(this).find(".checkbox").attr("id").split("|");
            optMode = parts[0];
            if (checkbox.is(":checked")) {
                b = b + '1_' + $(this).find(".text").val() + '_' + parts[1] + '|';

            } else {
                b = b + '0_' + $(this).find(".text").val() + '_' + parts[1] + '|';
            }
        });
        var obj = new Object();
        obj.workDetails = b;
        obj.optMode = optMode;
        workMasterSave(obj);
        $('#btnUpdateFirstInstallment').hide();
        console.log(b);
    } else {
        alert("No checkboxes are checked.");
        return false;
    }

}
function updateFirstInstallmentByHQ() {
    var obj = new Object();
    obj.workId = $('#workId').val();
    obj.firstInstallmentByHQ = $('#firstInstallmentByHQ').val();
    obj.guidDetail = $('#guidDetail').val();
    obj.centageByHQ = $('#centageByHQ').val();
    obj.firstInstallmentByHQ = $('#firstInstallmentByHQ').val();
    obj.firstInstallmentByHQOnDate = ddmmToMMdd($('#firstInstallmentByHQOnDate').val());
   
    obj.frstInstallmentLetterNoByHQ = $('#frstInstallmentLetterNoByHQ').val();
    obj.optMode = $('#optMode').val(); 
    workMasterSave(obj);
}
function openHistory(workId) {
    getProposedStatusHistory(workId);
    $('#StatusHistorysimpledatatable').DataTable().destroy();
    $('#btnOpenPopupStatusHistory').click();
}

function getProposedStatusHistory(workId) {
    var obj = {};
    obj.workId = workId;
    obj.projectId = $('#projectId').val();
    obj.optMode = 'selectProposedWorkStatusHistory';
    $.ajax({
        type: "POST",
        url: basePath + "/master/getProposedWork",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindDataTableWithData(300, 0, 0, 0, 'Proposed Work History', UserName, 0, dataset, 'StatusHistory', 'StatusHistorysimpledatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17], [18], 'landscape');

        }
    });
}


function removeFile(id, fileName, type) {
    var obj = new Object();
    obj.workId = $('#workId').val();
    obj.documentId = fileName;
    obj.fileName = id.name;
    if (type === "1") {
        obj.optMode = 'removeFile';
        workMasterSave(obj);

        getDocument();
    }
    else {
        $('#filename').val(fileName);
        $('#btnModel').click();
    }

}
function checkFileExt(filename) {
    filename = filename.toLowerCase();
    return filename.split('.').pop();
}
function getDocument() {

    renderPartials($('#workId').val(), "/Master/uploadDocuments", 'divUploadDocuments');

}


function getDetailByWorkIDForView() {
    renderPartials($('#workId').val(), "/Master/getWorkById", 'divDetailByWorkIDForView');
    $('#divDetailByWorkIDForUpdate').hide();
    $('#divDetailByWorkIDForView').show();
}
function getDetailByWorkIDForUpdate() {
    renderPartials($('#workId').val(), "/Master/updategetWorkById", 'divDetailByWorkIDForUpdate');
    $('#divDetailByWorkIDForUpdate').show();
    $('#divDetailByWorkIDForView').hide();

}




function openPopupWork(workId) {

    renderPartials(workId, "/Master/viewProjectDetail", 'divWork');
    $('#btnOpenPopupWork').click();

}
function renderPartials(id, url, renderLocation) {

    $.ajax({
        type: "GET",
        url: basePath + url,
        data: { id: id },
        contentType: 'application/html; charset=utf-8',
        async: false,
        success: function (dataset) {

            $('#' + renderLocation).html(dataset);

        }
    });
}



function addEditBastiSurveyMaster() {
    //Ajax call here
    if (validateForm(['circle','',''], [''], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.circle = $('#circle').val();
        obj.optMode = $('#optMode').val();
        obj.zoneId = $('#zoneId').val();
        obj.circleId = $('#circleId').val();
        obj.projectId = $('#projectId').val();
        circleMaterSave(obj);
        $('#circle').val('');
        $('#circleId').val(-1);
        $('#optMode').val('');
        $('#circle').focus();
    }
}


function convertDate(userDate) {
    var date = new Date(userDate),
        yr = date.getFullYear(),
        month = date.getMonth() < 10 ? '0' + date.getMonth() : date.getMonth(),
        day = date.getDate() < 10 ? '0' + date.getDate() : date.getDate(),
        newDate = yr + '-' + month + '-' + day;
    newDate = day + '/' + month + '/' + yr;
    return newDate;
}

//******************Start Designation Master**********************

function addEditDesignation() {
    //Ajax call here
    if (validateForm(['designation'], [], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.designation = $('#designation').val();
        obj.payscale = $('#payscale').val();
        obj.groupId = $('#groupId').val();
        obj.optMode = $('#optMode').val();
        obj.designationId = $('#designationId').val();
        obj.projectId = $('#projectId').val();
        designationMaterSave(obj);
        $('#designation').val('');
        $('#payscale').val('');
        $('#groupId').val(-1);
        $('#designationId').val(-1);
        $('#optMode').val('');
        $('#designation').focus();
    }
}
function designationMaterSave(obj) {
    $.ajax({
        type: 'POST',
        url: basePath + "/Master/designationMasterSave",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (Data) {
            if (obj.optMode === "Update") {
                if (Data.split('|')[1] === "1") {
                    showMessage(Data);

                }
                else {
                    showMessage(Data);

                }
            }
            else if (obj.optMode === "Delete") {
                getDesignation();
                swal(Data.split('|')[0]);
            }
            else {
                showMessage(Data);
                $('#reset').click();
            }


        },
        error: function (err) {
            showMessage(err.message + "|3");
        }
    });
}
function deleteDesignation(id) {
    var obj = new Object();
    obj.optMode = "Delete";
    obj.designationId = id;
    obj.projectId = $('#projectId').val();
    swal({
        title: "Are you sure?",
        text: "Are you sure you want to delete the record?",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "No, cancel plx!",
        closeOnConfirm: false,
        closeOnCancel: false
    },
        function (isConfirm) {
            if (isConfirm) {
                designationMaterSave(obj);

            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });


}
function getDesignation() {
    var obj = {};
    obj.projectId = $('#projectId').val();
    $.ajax({
        type: "POST",
        url: basePath + "/Master/getDesignation",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindDataTableWithData(300, 0, 0, 0, 'Designation', UserName, 0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [14], 'landscape');

        }
    });
}

//******************End Designation Master************************


//******************Start Salary Master**********************

function addEditDepartment() {
    //Ajax call here
    if (validateForm(['department'], [], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.department = $('#department').val();
        obj.optMode = $('#optMode').val();
        obj.departmentId = $('#departmentId').val();
        obj.projectId = $('#projectId').val();
        departmentMaterSave(obj);
        $('#department').val('');
        $('#departmentId').val(-1);
        $('#optMode').val('');
        $('#department').focus();
    }
}
function departmentMaterSave(obj) {
    $.ajax({
        type: 'POST',
        url: basePath + "/Master/departmentMasterSave",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (Data) {
            if (obj.optMode === "Update") {
                if (Data.split('|')[1] === "1") {
                    showMessage(Data);

                }
                else {
                    showMessage(Data);

                }
            }
            else if (obj.optMode === "Delete") {
                getDepartment();
                swal(Data.split('|')[0]);
            }
            else {
                showMessage(Data);
                $('#reset').click();
            }


        },
        error: function (err) {
            showMessage(err.message + "|3");
        }
    });
}
function deleteDepartment(id) {
    var obj = new Object();
    obj.optMode = "Delete";
    obj.departmentId = id;
    obj.projectId = $('#projectId').val();
    swal({
        title: "Are you sure?",
        text: "Are you sure you want to delete the record?",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "No, cancel plx!",
        closeOnConfirm: false,
        closeOnCancel: false
    },
        function (isConfirm) {
            if (isConfirm) {
                departmentMaterSave(obj);

            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });


}
function getDepartment() {
    var obj = {};
    obj.projectId = $('#projectId').val();
    $.ajax({
        type: "POST",
        url: basePath + "/Master/getDepartment",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindDataTableWithData(300, 0, 0, 0, 'Department', UserName, 0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [14], 'landscape');

        }
    });
}

//******************End Department Master************************


//******************Start Circle Master**********************

function addEditCircle() {
    //Ajax call here
    if (validateForm(['circle'], [], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.circle = $('#circle').val();
        obj.optMode = $('#optMode').val();
        obj.zoneId = $('#zoneId').val();
        obj.circleId = $('#circleId').val();
        obj.projectId = $('#projectId').val();
        circleMaterSave(obj);
        $('#circle').val('');
        $('#circleId').val(-1);
        $('#optMode').val('');
        $('#circle').focus();
    }
}
function circleMaterSave(obj) {
    $.ajax({
        type: 'POST',
        url: basePath + "/Master/circleMasterSave",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (Data) {
            if (obj.optMode === "Update") {
                if (Data.split('|')[1] === "1") {
                    showMessage(Data);

                }
                else {
                    showMessage(Data);

                }
            }
            else if (obj.optMode === "Delete") {
                getCircle();
                swal(Data.split('|')[0]);
            }
            else {
                showMessage(Data);
                $('#reset').click();
            }


        },
        error: function (err) {
            showMessage(err.message + "|3");
        }
    });
}
function deleteCircle(id) {
    var obj = new Object();
    obj.optMode = "Delete";
    obj.circleId = id;
    obj.projectId = $('#projectId').val();
    swal({
        title: "Are you sure?",
        text: "Are you sure you want to delete the record?",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "No, cancel plx!",
        closeOnConfirm: false,
        closeOnCancel: false
    },
        function (isConfirm) {
            if (isConfirm) {
                circleMaterSave(obj);

            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });


}
function getCircle() {
    var obj = {};
    obj.projectId = $('#projectId').val();
    $.ajax({
        type: "POST",
        url: basePath + "/Master/getCircle",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindDataTableWithData(300, 0, 0, 0, 'Circle', UserName, 0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [14], 'landscape');

        }
    });
}

//******************End Circle Master************************


function addEditDivision() {
    //Ajax call here
    if (validateForm(['division'], ['typeId','zoneId','districtId'], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.division = $('#division').val();
        obj.optMode = $('#optMode').val();
        obj.zoneId = $('#zoneId').val();
        obj.typeId = $('#typeId').val();
        obj.circleId = $('#circleId').val();
        obj.divisionId = $('#divisionId').val();
        obj.districtId = $('#districtId').val();
        obj.projectId = $('#projectId').val();
        divisionMaterSave(obj);
        $('#division').val('');
        $('#divisionId').val(-1);
        $('#optMode').val('Insert');
        $('#division').focus();
    }
}
function divisionMaterSave(obj) {
    $.ajax({
        type: 'POST',
        url: basePath + "/Master/divisionMasterSave",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (Data) {
            if (obj.optMode === "Update") {
                if (Data.split('|')[1] === "1") {
                    showMessage(Data);

                }
                else {
                    showMessage(Data);

                }
            }
            else if (obj.optMode === "Delete") {
                getDivision();
                swal(Data.split('|')[0]);
            }
            else {
                showMessage(Data);
                $('#reset').click();
            }


        },
        error: function (err) {
            showMessage(err.message + "|3");
        }
    });
}
function deleteDivision(id) {
    var obj = new Object();
    obj.optMode = "Delete";
    obj.divisionId = id;
    obj.projectId = $('#projectId').val();
    swal({
        title: "Are you sure?",
        text: "Are you sure you want to delete the record?",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "No, cancel plx!",
        closeOnConfirm: false,
        closeOnCancel: false
    },
        function (isConfirm) {
            if (isConfirm) {
                divisionMaterSave(obj);

            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });


}
function getDivision() {
    var obj = {};
    obj.projectId = $('#projectId').val();
    $.ajax({
        type: "POST",
        url: basePath + "/Master/getDivision",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindDataTableWithData(300,0,0, 0, 'Division', UserName, 0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [14], 'landscape');

        }
    });
}

//******************End Division Master************************





//******************Start Category Master**********************

function addEditCategory() {
    //Ajax call here
    if (validateForm(['category'], [], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.category = $('#category').val();
        obj.optMode = $('#optMode').val();
        obj.categoryId = $('#categoryId').val();
        obj.projectId = $('#projectId').val();   
        categoryMaterSave(obj);
        $('#category').val('');
        $('#categoryId').val(-1);
        $('#optMode').val('');
        $('#category').focus();
    }
}
function categoryMaterSave(obj) {
    $.ajax({
        type: 'POST',
        url: basePath+"/Master/categoryMasterSave",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (Data) {
            if (obj.optMode === "Update") {
                if (Data.split('|')[1] === "1") {
                    showMessage(Data);
                   
                }
                else {
                    showMessage(Data);
                  
                }
            }
            else if (obj.optMode === "Delete") {                
                getCategory();
                swal(Data.split('|')[0]);
            }
            else {
                showMessage(Data);
                $('#reset').click();
            }


        },
        error: function (err) {
            showMessage(err.message + "|3");
        }
    });
}
function deleteCategory(id) {
    var obj = new Object();
    obj.optMode = "Delete";
    obj.categoryId = id;
    obj.projectId = $('#projectId').val();
        swal({
            title: "Are you sure?",
            text: "Are you sure you want to delete the record?",
            type: "warning",
            showCancelButton: true,
            confirmButtonColor: "#DD6B55",
            confirmButtonText: "Yes, delete it!",
            cancelButtonText: "No, cancel plx!",
            closeOnConfirm: false,
            closeOnCancel: false
        },
            function (isConfirm) {
                if (isConfirm) {
                    categoryMaterSave(obj);
                    
                } else {
                    swal("Cancelled", "Your have cancelled :)", "error");
                }
            });
        
    
} 
function getCategory() {
    var obj = {};
    obj.projectId = $('#projectId').val();   
    $.ajax({
        type: "POST",
        url: basePath+"/Master/getCategory",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
             bindDataTableWithData(300,0,0,0,'Category',UserName,0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1,2,3,4,5,6,7,8,9,10,11,12,13], [14], 'landscape');

        }
    });
}

function addEditDtoDTransfer() {
    //Ajax call here
    if (validateForm(['batchId', 'transactionId', 'token', '', 'DtoDTransferDetails', 'transferDate','amount'], ['distrcitIdRec','distrcitIdSender','yearId'], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
      
        obj.transferDate = ddmmToMMdd($('#transferDate').val()) ;
        obj.transactionId = $('#transactionId').val();
        obj.token = $('#token').val();
        obj.batchId = $('#batchId').val();
        obj.yearId = $('#yearId').val();        
        obj.amount = $('#amount').val();
        obj.DtoDTransferDetails = $('#DtoDTransferDetails').val();
        obj.amount = $('#amount').val();
        obj.distrcitIdRec = $('#distrcitIdRec').val();
        obj.distrcitIdSender = $('#distrcitIdSender').val();
        obj.DtoDTransferId = $('#DtoDTransferId').val();
        obj.optMode = $('#optMode').val();     
        obj.projectId = $('#projectId').val();
        DtoDTransferMasterSave(obj);
        $('#amount').val('0');
        $('#transactionId').val('');
        $('#token').val('');
        $('#batchId').val('');
        $('#yearId').val(-1); 
        $('#DtoDTransferDetails').val('');
        $('#DtoDTransferId').val(-1);
        $('#distrcitIdRec').val(-1);
        $('#distrcitIdSender').val(-1);
        $('#optMode').val('Insert');
        $('#DtoDTransferDetails').focus();
    }
}
function DtoDTransferMasterSave(obj) {
    $.ajax({
        type: 'POST',
        url: basePath + "/Master/DtoDTransferMasterSave",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (Data) {
            if (obj.optMode === "Update") {
                if (Data.split('|')[1] === "1") {
                    showMessage(Data);

                }
                else {
                    showMessage(Data);

                }
            }
            else if (obj.optMode === "Delete") {
                getDtoDTransfer();
                swal(Data.split('|')[0]);
            }
            else {
                showMessage(Data);
                $('#reset').click();
            }


        },
        error: function (err) {
            showMessage(err.message + "|3");
        }
    });
}
function deleteDtoDTransfer(id) {
    var obj = new Object();
    obj.optMode = "Delete";
    obj.DtoDTransferId = id;
    obj.projectId = $('#projectId').val();
    swal({
        title: "Are you sure?",
        text: "Are you sure you want to delete the record?",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "No, cancel plx!",
        closeOnConfirm: false,
        closeOnCancel: false
    },
        function (isConfirm) {
            if (isConfirm) {
                DtoDTransferMasterSave(obj);

            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });


}
function getDtoDTransfer() {
    var obj = {};
    obj.projectId = $('#projectId').val();
    
    $.ajax({
        type: "POST",
        url: basePath + "/Master/getDtoDTransfer",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindDataTableWithData(300, 0, 0, 0, 'Category', UserName, 0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [14], 'landscape');

        }
    });
}

//******************End Category Master************************


//******************Start Category Master**********************

function checkChangePLA() {
    if ($('#isPla').prop('checked')) {
        $('#divBankDetails').hide();
        $('#isPLADiv').show();
    } else {
        $('#divBankDetails').show();
        $('#isPLADiv').hide();
    }
}

function addEditIA() {
    //Ajax call here
    if (validateForm(['iaName', 'UserNamee', 'Password'], ['financialYearId'], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.UserNamee = $('#UserNamee').val();
        obj.iaName = $('#iaName').val();
        obj.optMode = $('#optMode').val();
        obj.iaID = $('#iaID').val();
        obj.financialYearId = $('#financialYearId').val();
        obj.ttId = $('#ttId').val();
        obj.roleId = 2;
        obj.Password = $('#Password').val();
        obj.projectId = $('#projectId').val();
        obj.bankName = $('#bankName').val();
        obj.bankAccountNo = $('#bankAccountNo').val();
        obj.bankIfsc = $('#bankIfsc').val();
        obj.addr1 = $('#addr1').val();
        obj.addr2 = $('#addr2').val();
        obj.addr3 = $('#addr3').val();
        obj.mobile = $('#mobile').val();
        obj.email = $('#email').val();
        obj.benType = "2";
        obj.BeneficiaryNameInBank = $('#BeneficiaryNameInBank').val();
        obj.BeneficiaryNameInEnglish =$('#BeneficiaryNameInEnglish').val();
        if ($('#isPla').prop('checked')) {
            obj.isPla = true;
        } else {
            obj.isPla = false;
        }
        obj.PLACode = $('#PLACode').val();
        obj.HeadCode = $('#HeadCode').val();
        if ($('#isActive').prop('checked')) {
            obj.isActive = true;
        } else {
            obj.isActive = false;
        }
        iaMasterSave(obj);
        $('#iaName').val('');
        $('#UserNamee').val('');
        $('#Password').val('');
        $('#iaID').val(-1);
        $('#optMode').val('Insert');
       
    }
}
function updateIA() {
    //Ajax call here
    if (validateForm(['hqRemark'], ['IAId', 'yearId'], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.hqRemark = $('#hqRemark').val();
        obj.workId = $('#workId').val();
        obj.optMode = $('#optMode').val();
        obj.yearId = $('#yearId').val(); 
        obj.IAId = $('#IAId').val();      
        workMasterSave(obj);
        $('#hqRemark').val('');      
        $('#IAId').val(-1);
        $('#optMode').val('');

    }
}
function iaMasterSave(obj) {
    $.ajax({
        type: 'POST',
        url: basePath + "/Master/iaMasterSave",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (Data) {
            if (obj.optMode === "Update") {
                if (Data.split('|')[1] === "1") {
                    showMessage(Data);

                }
                else {
                    showMessage(Data);

                }
            }
            else if (obj.optMode === "Delete" || obj.optMode ==='resetPasswordIA') {
                getIA();
                swal(Data.split('|')[0]);
            }
            else if (obj.optMode === "SyncToKoshagar") {
                getIA();
                swal(Data.split('|')[0]);
            }
            else if (obj.optMode === "CheckIAOnKoshagar") {
                getIA();
                swal(Data.split('|')[0]);
            }
            else if (obj.optMode === "ConfirmIAOnKoshagar") {
                getIA();
                swal(Data.split('|')[0]);
            }
            
            else {
                showMessage(Data);
                $('#reset').click();
            }


        },
        error: function (err) {
            showMessage(err.message + "|3");
        }
    });
}
function deleteIA(id) {
    var obj = new Object();
    obj.optMode = "Delete";
    obj.iaID = id;
    obj.projectId = $('#projectId').val();
    swal({
        title: "Are you sure?",
        text: "Are you sure you want to delete the record?",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "No, cancel plx!",
        closeOnConfirm: false,
        closeOnCancel: false
    },
        function (isConfirm) {
            if (isConfirm) {
                iaMasterSave(obj);

            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });


}

function resetPasswordIA(id) {
    var obj = new Object();
    obj.optMode = "resetPasswordIA";
    obj.iaID = id;
    obj.projectId = $('#projectId').val();
    swal({
        title: "Are you sure?",
        text: "Are you sure you want to Reset Password for this IA?",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "Yes, Reset Password !",
        cancelButtonText: "No, cancel plz!",
        closeOnConfirm: false,
        closeOnCancel: false
    },
        function (isConfirm) {
            if (isConfirm) {
                iaMasterSave(obj);

            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });


}

function resetPassword(id) {
    var obj = new Object();
    obj.optMode = "resetPassword";
    obj.userId = id;
    obj.projectId = $('#projectId').val();
    swal({
        title: "Are you sure?",
        text: "Are you sure you want to Reset Password for this User?",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "Yes, Reset Password !",
        cancelButtonText: "No, cancel plz!",
        closeOnConfirm: false,
        closeOnCancel: false
    },
        function (isConfirm) {
            if (isConfirm) {
                workMasterSave(obj);

            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });


}
function SyncIA(id) {
    var obj = new Object();
    obj.optMode = "SyncToKoshagar";
    obj.iaID = id;
    obj.projectId = $('#projectId').val();
    swal({
        title: "Are you sure?",
        text: "Are you sure you want to Sync thi record?",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "Yes, Sync it!",
        cancelButtonText: "No, cancel plz!",
        closeOnConfirm: false,
        closeOnCancel: false
    },
        function (isConfirm) {
            if (isConfirm) {
                iaMasterSave(obj);

            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });

}
function UpdateIAOnKoshagar(id) {
    var obj = new Object();
    obj.optMode = "updateToKoshagar";
    obj.iaID = id;
    obj.projectId = $('#projectId').val();
    swal({
        title: "Are you sure?",
        text: "Are you sure you want to Update this record?",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "Yes, Sync it!",
        cancelButtonText: "No, cancel plz!",
        closeOnConfirm: false,
        closeOnCancel: false
    },
        function (isConfirm) {
            if (isConfirm) {
                iaMasterSave(obj);

            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });

}

function CheckIAOnKoshagar(id) {
    var obj = new Object();
    obj.optMode = "CheckIAOnKoshagar";
   
    obj.batchId = id;
    obj.projectId = $('#projectId').val();
    swal({
        title: "Are you sure?",
        text: "Are you sure you want to Check  On Koshagar this record?",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "Yes, Check it!",
        cancelButtonText: "No, cancel plz!",
        closeOnConfirm: false,
        closeOnCancel: false
    },
        function (isConfirm) {
            if (isConfirm) {
                iaMasterSave(obj);

            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });

}

function checkBillStatus(id) {
    var obj = new Object();
    obj.optMode = "CheckBillOnKoshagar";

    obj.batchId = id;
    obj.projectId = $('#projectId').val();
    workMasterSave(obj);

}
function checkSecondBillStatus(id) {
    var obj = new Object();
    obj.optMode = "CheckSecondBillOnKoshagar";

    obj.batchId = id;
    obj.projectId = $('#projectId').val();
    workMasterSave(obj);

}
function checkBillResponse(id) {
    var obj = new Object();
    obj.optMode = "checkBillResponse";

    obj.batchId = id;
    obj.projectId = $('#projectId').val();
    workMasterSave(obj);

}

function checkSecondBillResponse(id) {
    var obj = new Object();
    obj.optMode = "checkSecondBillResponse";

    obj.batchId = id;
    obj.projectId = $('#projectId').val();
    workMasterSave(obj);

}

function checkBillToken(id) {
    var obj = new Object();
    obj.optMode = "checkBillToken";

    obj.billId = id;
    obj.projectId = $('#projectId').val();
    workMasterSave(obj);

}
function checkSecondBillToken(id) {
    var obj = new Object();
    obj.optMode = "checkSecondBillToken";

    obj.billId = id;
    obj.projectId = $('#projectId').val();
    workMasterSave(obj);

}
function confirmBillTransaction(id) {
    var obj = new Object();
    obj.optMode = "confirmBillTransaction";
    obj.token = id;
    obj.projectId = $('#projectId').val();
    workMasterSave(obj);

}

function confirmSecondBillTransaction(id) {
    var obj = new Object();
    obj.optMode = "confirmSecondBillTransaction";
    obj.token = id;
    obj.projectId = $('#projectId').val();
    workMasterSave(obj);

}

function updateKoshagarBenfId(id) {
    var obj = new Object();
    obj.optMode = "ConfirmIAOnKoshagar";

    obj.batchId = id;
    obj.projectId = $('#projectId').val();
    swal({
        title: "Are you sure?",
        text: "Are you sure you want to Confirm  On Koshagar this record?",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "Yes, Check it!",
        cancelButtonText: "No, cancel plz!",
        closeOnConfirm: false,
        closeOnCancel: false
    },
        function (isConfirm) {
            if (isConfirm) {
                iaMasterSave(obj);

            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });

}
function getIA() {
    var obj = {};
    obj.projectId = $('#projectId').val();
    $.ajax({
        type: "POST",
        url: basePath + "/Master/getIA",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindReport(300, 0, 2, 0, 'IA', UserName, 0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [14], 'landscape');

        }
    });
}

//******************End Category Master************************




function addEditCompany() {
    //Ajax call here
    if (validateForm(['name', 'descriptions'], [], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.id = $('#id').val();
        obj.name = $('#name').val();
        obj.descriptions = $('#descriptions').val();
        obj.addressDetail = $('#addressDetail').val();
        obj.outletsAllowed = $('#outletsAllowed').val();
        obj.optMode = $('#optMode').val();
        obj.isActive = $('#isActive').val();
        companyMasterSave(obj);
        $('#name').focus();
    }
}
function companyMasterSave(obj) {
    $.ajax({
        type: 'POST',
        url: basePath + "/Master/companyMasterSave",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (Data) {
            if (obj.optMode === "Update") {
                if (Data.split('|')[1] === "1") {
                    showMessage(Data);

                }
                else {
                    showMessage(Data);

                }
            }
            else if (obj.optMode === "Delete") {
                getCompany();
                swal(Data);
            }
            else {
                showMessage(Data);
                $('#reset').click();
            }


        },
        error: function (err) {
            showMessage(err.message + "|3");
        }
    });
}
function deleteCompany(id) {
    var obj = new Object();
    obj.optMode = "Delete";
    obj.id = id;
    swal({
        title: "Are you sure?",
        text: "Are you sure you want to delete the record?",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "No, cancel plx!",
        closeOnConfirm: false,
        closeOnCancel: false
    },
        function (isConfirm) {
            if (isConfirm) {
                companyMasterSave(obj);

            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });


}
function getCompany() {
    $.ajax({
        type: "GET",
        url: basePath + "/Master/getCompany",
        contentType: 'application/html; charset=utf-8',
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindDataTableWithData(300,0,0, 0, 'Company', UserName, 0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6], [7]);


        }
    });
}

//******************End company Master**********************



//******************Start Outlet Master**********************

function addEditProjectDetail() {
    //Ajax call here

    if (validateForm(['name', 'nickName', 'descriptions', 'addressDetail'], [], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();

        obj.projectId = $('#projectId').val();    
        obj.restaurentId = $('#restaurentId').val();
        obj.name = $('#name').val();
        obj.nickName = $('#nickName').val();
        obj.descriptions = $('#descriptions').val();
        obj.addressDetail = $('#addressDetail').val();
        obj.usersAllowed = $('#usersAllowed').val();
        if ($('#isActive').prop("checked")) {
            obj.isActive = 'true';
        }
        else {
            obj.isActive = 'false';
        }
       
        var filename = $('#logoPath').val().split('\\').pop();
        if (filename === '') {
            obj.logoPath = $('#imgLogo').attr('src');
        }
        else {

            obj.logoPath = '/Uploads/' + filename;
        }
        obj.showLogo = 'true';       
        obj.maxsupply = $('#maxsupply').val();
        obj.totalsupply = $('#totalsupply').val();               
        obj.logoWidth = $('#logoWidth').val();
        obj.logoHieght = $('#logoHieght').val();
        obj.optMode = $('#optMode').val();
        upload();
        projectDetailSave(obj);
        $('#name').val('');
        $('#descriptions').val('');
        $('#addressDetail').val('');
        $('#logoPath').val('');
        $('#name').focus();
      

    }
}
function upload() {


    // Checking whether FormData is available in browser  
    if (window.FormData !== undefined) {

        var fileUpload = $("#logoPath").get(0);
        var files = fileUpload.files;

        // Create FormData object  
        var fileData = new FormData();

        // Looping over all files and add it to FormData object  
        for (var i = 0; i < files.length; i++) {
            fileData.append(files[i].name, files[i]);
        }

        // Adding one more key to FormData object  
        fileData.append('username', 'Manas');

        $.ajax({
            url: basePath + '/Master/UploadFiles',
            type: "POST",
            contentType: false, // Not to set any content header  
            processData: false, // Not to process data  
            data: fileData,
            success: function (result) {
                // alert('Image Uploaded Successfully..!');  
            },
            error: function (err) {
                alert(err.statusText);
            }
        });
    } else {
        alert("FormData is not supported.");
    }

}
function projectDetailSave(obj) {
    $.ajax({
        type: 'POST',
        url: basePath + "/Master/projectdetailSave",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (Data) {
            if (obj.optMode === "Update") {
                if (Data.split('|')[1] === "1") {
                    showMessage(Data);

                }
                else {
                    showMessage(Data);

                }
            }
            else if (obj.optMode === "Delete") {
                swal(Data.split('|')[0]);
                getProjectDetail();

            }
            else {
                showMessage(Data);
                $('#reset').click();
            }


        },
        error: function (err) {
            showMessage(err.message + "|3");
        }
    });
}
function deleteProjectDetail(id) {
    var obj = new Object();
    obj.optMode = "Delete";
    obj.projectId = id;

    swal({
        title: "Are you sure?",
        text: "Are you sure you want to delete the record?",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "No, cancel plx!",
        closeOnConfirm: false,
        closeOnCancel: false
    },
        function (isConfirm) {
            if (isConfirm) {
                projectDetailSave(obj);

            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });


}
function getProjectDetail() {
    $.ajax({
        type: "GET",
        url: basePath + "/Master/getProjectDetail",
        contentType: 'application/html; charset=utf-8',
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindDataTableWithData(300,0,2, 0, 'Projects', UserName, 0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20], [21]);


        }
    });
}

function uploadFiles(ctrlName) {


    // Checking whether FormData is available in browser  
    if (window.FormData !== undefined) {



        var fileUpload = $("#" + ctrlName).get(0);
        var files = fileUpload.files;

        // Create FormData object  
        var fileData = new FormData();

        // Looping over all files and add it to FormData object  
        for (var i = 0; i < files.length; i++) {
            fileData.append(files[i].name, files[i]);
        }
        fileData.append('guidDetail', $('#guidDetail').val());
        fileData.append('ctrl', ctrlName);
        
        $.ajax({
            url: basePath + '/Master/uploadFiles',
            type: "POST",
            contentType: false, // Not to set any content header  
            processData: false, // Not to process data  
            data: fileData,
            success: function (result) {
                //showMessage(result.msg);
                showMessage("File Uploaded Successfully..|1");
                $("#" + ctrlName + "Link").href = result.msg;
                $('#' + ctrlName +'[type="hidden"]').val(result.msg);
            },
            error: function (err) {
                alert(err.statusText);
                return false;
            }
        });
    } else {
        alert("FormData is not supported.");
        return false;
    }

}

function uploadDPR(ctrlName, guidDetail) {


    // Checking whether FormData is available in browser  
    if (window.FormData !== undefined) {



        var fileUpload = $("#" + ctrlName).get(0);
        var files = fileUpload.files;

        // Create FormData object  
        var fileData = new FormData();

        // Looping over all files and add it to FormData object  
        for (var i = 0; i < files.length; i++) {
            fileData.append(files[i].name, files[i]);
        }
        fileData.append('guidDetail', guidDetail);
        fileData.append('ctrl', 'dprPath');

        $.ajax({
            url: basePath + '/Master/uploadFiles',
            type: "POST",
            contentType: false, // Not to set any content header  
            processData: false, // Not to process data  
            data: fileData,
            success: function (result) {
                //showMessage(result.msg);
                showMessage("File Uploaded Successfully..|1");
                $("#" + guidDetail + "_DPRLink").attr("href", result.msg);
               
                $('#' + ctrlName).val(result.msg);
            },
            error: function (err) {
                alert(err.statusText);
                return false;
            }
        });
    } else {
        alert("FormData is not supported.");
        return false;
    }

}

function uploadGO(ctrlName, guidDetail) {


    // Checking whether FormData is available in browser  
    if (window.FormData !== undefined) {



        var fileUpload = $("#" + ctrlName).get(0);
        var files = fileUpload.files;

        // Create FormData object  
        var fileData = new FormData();

        // Looping over all files and add it to FormData object  
        for (var i = 0; i < files.length; i++) {
            fileData.append(files[i].name, files[i]);
        }
        fileData.append('guidDetail', guidDetail);
        fileData.append('ctrl', ctrlName);

        $.ajax({
            url: basePath + '/Master/uploadFiles',
            type: "POST",
            contentType: false, // Not to set any content header  
            processData: false, // Not to process data  
            data: fileData,
            success: function (result) {
                //showMessage(result.msg);
                showMessage("File Uploaded Successfully..|1");
                $("#GOLink").attr("href", result.msg);

                $('#' + ctrlName).val(result.msg);
            },
            error: function (err) {
                alert(err.statusText);
                return false;
            }
        });
    } else {
        alert("FormData is not supported.");
        return false;
    }

}
function fn_addGeoLocation(workID) {
    $("#modalWorkGeoTags").modal("show");
    $("#hdnGeoWorkID").val(workID);
    $("#txtAddress").val("");
    $("#hdnlat").val("");
    $("#hdnlng").val("");
    initMap();

}
/////////////////////////////////////////////////////////////////////////////// google set
function initMap() {

    geocoder = new google.maps.Geocoder();

    map = new google.maps.Map(document.getElementById("map"), {
        center: { lat: 26.8467, lng: 80.9462 },
        zoom: 16,
        tilt: 45,
        mapTypeId: "hybrid"
    });

    marker = new google.maps.Marker({
        position: { lat: 26.8467, lng: 80.9462 },
        map: map,
        draggable: true
    });

    updateLatLng(26.8467, 80.9462);

    marker.addListener("dragend", function () {
        var position = marker.getPosition();
        updateLatLng(position.lat(), position.lng());
    });

    map.addListener("click", function (event) {
        marker.setPosition(event.latLng);
        updateLatLng(event.latLng.lat(), event.latLng.lng());
    });

    getCurrentLocation();
}

function updateLatLng(lat, lng) {

    if ($("#hdnlat").length) $("#hdnlat").val(lat);
    if ($("#hdnlng").length) $("#hdnlng").val(lng);

}
function getCurrentLocation() {

    if (navigator.geolocation) {

        navigator.geolocation.getCurrentPosition(function (position) {

            var lat = position.coords.latitude;
            var lng = position.coords.longitude;

            var userLocation = new google.maps.LatLng(lat, lng);

            map.setCenter(userLocation);
            marker.setPosition(userLocation);

            updateLatLng(lat, lng);

        });
    }
}

function searchAddress() {

    var address = $("#txtAddress").val();

    if (!address) {
        alert("Enter address");
        return;
    }

    geocoder.geocode({ 'address': address }, function (results, status) {

        if (status === "OK") {

            map.setCenter(results[0].geometry.location);
            marker.setPosition(results[0].geometry.location);

            updateLatLng(
                results[0].geometry.location.lat(),
                results[0].geometry.location.lng()
            );

        } else {
            alert("Address not found: " + status);
        }

    });
}


function fn_SaveGeoLocation() {

    if (window.FormData === undefined) {
        alert("FormData is not supported.");
        return false;
    }

    var _hdnlat = $("#hdnlat").val();
    var _hdnlng = $("#hdnlng").val();
    var hdnGeoWorkID = $("#hdnGeoWorkID").val();

    var fileData = new FormData();

    fileData.append("workId", hdnGeoWorkID);
    fileData.append("latitude", _hdnlat);
    fileData.append("longitude", _hdnlng);

    $.ajax({
        url: basePath + "/Master/UpdateGeoLocation",
        type: "POST",
        data: fileData,
        contentType: false,
        processData: false,
        success: function (Data) {
            if (Data.msg.split('|')[1] === "1") {
                showMessage(Data.msg);
                $("#hdnlat").val("");
                $("#hdnlng").val("");
                $("#hdnGeoWorkID").val("");
                getWorkForDPR('selectWorkForDPRApproval')
                $("#modalWorkGeoTags").modal("hide");
            }
            else {
                showMessage(Data.msg);

            }


        },
        error: function (err) {
            showMessage(err.message + "|3");
        }
    });
}
/////////////////////////////////////////////////////////////////////////////// google set
/////////////////////////////////////////////////////////////////////////////// google view
function fn_viewGeoLocation(lat, long) {

    $("#modalViewMap").modal("show");
    $("#maindvViewMap").html(" <div id='dvViewMap'></div>")
    if (lat === "" || long === "") {
        $("#maindvViewMap").html("<p class='text-danger'>इस कार्य का स्थान दर्ज नहीं किया गया </p>")
    }
    else {
        initViewMap(lat, long);

    }

}
function initViewMap(_lat, _long) {

    geocoder = new google.maps.Geocoder();

    map = new google.maps.Map(document.getElementById("dvViewMap"), {
        center: { lat: _lat, lng: _long },
        zoom: 16,
        tilt: 45,
        mapTypeId: "hybrid",
        draggable: false,
        scrollwheel: false,
        disableDoubleClickZoom: true,
        gestureHandling: "none",
        zoomControl: false
    });

    marker = new google.maps.Marker({
        position: { lat: _lat, lng: _long },
        map: map,
        draggable: false
    });

}
/////////////////////////////////////////////////////////////////////////////// google view