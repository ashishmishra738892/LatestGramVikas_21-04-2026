var basePath = $('#hfBasePath').val();
var fullDate = new Date();
var UserName = 'Exported By-'+ $('#UserName').html() + ' On ' + fullDate;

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

//******************Start Category Master**********************

function wh_EditBill(saleid)
{
    if (saleid != undefined && saleid != null) {
        window.location = '/wh/sale?saleId=' + saleid;
    }
  
}


function addEditCategory() {
    //Ajax call here
    if (validateForm(['categoryName'], [], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.categoryName = $('#categoryName').val();
        obj.optMode = $('#optMode').val();
        obj.categoryId = $('#categoryId').val();
        categoryMaterSave(obj);
        $('#categoryName').val('');
        $('#categoryName').focus();
    }
}
function categoryMaterSave(obj) {
    $.ajax({
        type: 'POST',
        url: basePath + "/wh/categoryMasterSave",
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
    $.ajax({
        type: "GET",
        url: basePath + "/wh/getCategory",
        contentType: 'application/html; charset=utf-8',
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindDataTableWithData(0,0,'Inventory Category', UserName,0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1], [1]);

        }
    });
}

//******************End Category Master************************


//******************Start Process Master**********************

function addEditProcess() {
    //Ajax call here
    if (validateForm(['processName'], [], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.processName = $('#processName').val();
        obj.priority = $('#priority').val();
        obj.optMode = $('#optMode').val();
        obj.processId = $('#processId').val();
        processMasterSave(obj);
        $('#processName').val('');
        $('#priority').val('0');
        $('#processName').focus();
    }
}
function processMasterSave(obj) {
    $.ajax({
        type: 'POST',
        url: basePath + "/wh/processMasterSave",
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
                getProcess();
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
function deleteProcess(id) {
    var obj = new Object();
    obj.optMode = "Delete";
    obj.processId = id;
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
                processMasterSave(obj);

            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });


}
function getProcess() {
    $.ajax({
        type: "GET",
        url: basePath + "/wh/getProcess",
        contentType: 'application/html; charset=utf-8',
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindDataTableWithData(0,0,'Process Detail', UserName, 0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1], [1]);

        }
    });
}

//******************End Process Master************************

//******************Start Store Master**********************

function addEditStore() {
    //Ajax call here
    if (validateForm(['storeName'], [], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.storeName = $('#storeName').val();
        obj.optMode = $('#optMode').val();
        obj.storeId = $('#storeId').val();
        storeMasterSave(obj);
        $('#storeName').val('');
        $('#storeName').focus();
    }
}
function storeMasterSave(obj) {
    $.ajax({
        type: 'POST',
        url: basePath + "/wh/storeMasterSave",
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
                getStore();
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
function deleteStore(id) {
    var obj = new Object();
    obj.optMode = "Delete";
    obj.storeId = id;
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
                storeMasterSave(obj);
                
            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });


}
function getStore() {
    $.ajax({
        type: "GET",
        url: basePath + "/wh/getStore",
        contentType: 'application/html; charset=utf-8',
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindDataTableWithData(0,0,'Kitchen List',UserName,0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1], [1]);

        }
    });
}

//******************End Store Master************************

//******************Start Vendor Master**********************

function addEditVendor() {
    //Ajax call here
    if (validateForm(['name', 'mobile'], [], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.name = $('#name').val();
        obj.mobile = $('#mobile').val();
        obj.address = $('#address').val();
        obj.gstNo = $('#gstNo').val();
        obj.contactPersonName = $('#contactPersonName').val();
        obj.contactPersonMobile = $('#contactPersonMobile').val();
        obj.optMode = $('#optMode').val();
        obj.vendorId = $('#vendorId').val();
        vendorMasterSave(obj);
        $('#name').val('');
       $('#mobile').val('');
         $('#address').val('');
        $('#gstNo').val('');
        $('#contactPersonName').val('');
        $('#contactPersonMobile').val('');
        $('#name').focus();

    }
}
function vendorMasterSave(obj) {
    $.ajax({
        type: 'POST',
        url: basePath + "/wh/vendorMasterSave",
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
    $.ajax({
        type: "GET",
        url: basePath + "/wh/getVendor",
        contentType: 'application/html; charset=utf-8',
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindDataTableWithData(0,0,'Vendor List',UserName,0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6], [1, 2, 3, 4, 5]);

        }
    });
}

//******************End Vendor Master************************


//******************Start Unit Master**********************

function addEditUnit() {
    //Ajax call here
    if (validateForm(['unitName'], [], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.unitName = $('#unitName').val();
        obj.optMode = $('#optMode').val();
        obj.unitId = $('#unitId').val();
        unitMasterSave(obj);
        $('#unitName').val('');
        $('#unitName').focus();
    }
}
function unitMasterSave(obj) {
    $.ajax({
        type: 'POST',
        url: basePath + "/wh/unitMasterSave",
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
                getUnit();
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
function deleteUnit(id) {
    var obj = new Object();
    obj.optMode = "Delete";
    obj.unitId = id;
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
                unitMasterSave(obj);
               
            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });


}
function getUnit() {
    $.ajax({
        type: "GET",
        url: basePath + "/wh/getUnit",
        contentType: 'application/html; charset=utf-8',
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindDataTableWithData(0,0,'Unit List',UserName,0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1], [1, 2]);

        }
    });
}

//******************End Unit Master************************

//******************Start Item Type Master**********************

function addEditItemType() {
    //Ajax call here
    if (validateForm(['itemType'], [], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.itemType = $('#itemType').val();
        obj.optMode = $('#optMode').val();
        obj.isRecipee = $('#isRecipee').is(":checked");
        obj.itemTypeId = $('#itemTypeId').val();
        itemTypeMasterSave(obj);
        $('#itemType').val('');
        $('#itemType').focus();
    }
}
function itemTypeMasterSave(obj) {
    $.ajax({
        type: 'POST',
        url: basePath + "/wh/itemTypeMasterSave",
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
                getItemType();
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
function deleteItemType(id) {
    var obj = new Object();
    obj.optMode = "Delete";
    obj.itemTypeId = id;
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
                itemTypeMasterSave(obj);

            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });


}
function getItemType() {
    $.ajax({
        type: "GET",
        url: basePath + "/wh/getItemType",
        contentType: 'application/html; charset=utf-8',
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindDataTableWithData(0,0,'Item Type List', UserName, 0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1,2,3], [4]);

        }
    });
}

//******************End Unit Master************************


//******************Start Unit Master**********************

function addEditItem() {
    //Ajax call here
    
    if (validateForm(['name', 'reorderQty', 'priorityNo', 'saleStandardUnitQty', 'saleSecondryUnitQty'], ['purStandardUnitID', 'purSecondaryUnitID', 'categoryID','itemTypeId'], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.itemId = $('#itemId').val();
        obj.isProcessItem = $('#isProcessItem').is(":checked");
        debugger
        obj.name = $('#name').val();
        obj.categoryId = $('#categoryID').val();
        obj.priorityNo = $('#priorityNo').val();
        obj.reorderQty = $('#reorderQty').val();
        obj.optMode = $('#optMode').val();     
        obj.defaultPrice = $('#defaultPrice').val();
        obj.itemTypeId = $('#itemTypeId').val();
        obj.purStandardUnitID = $('#purStandardUnitID').val();
        obj.purSecondaryUnitID = $('#purSecondaryUnitID').val();
        obj.saleStandardUnitQty = $('#saleStandardUnitQty').val();
        obj.saleSecondryUnitQty = $('#saleSecondryUnitQty').val();
        obj.recipeeOnProcessId = $('#recipeeOnProcessId').val();
        if ($('#isProcessItem').is(":checked")) {
            if ($('#recipeeOnProcessId').val() == "-1") {
                showMessage("Please Select Process on Which Recipee has to be calculate if this is processed Item|3");
                $('#recipeeOnProcessId').focus();
                return false;
            }
        }
        var process = '';
        var allok = true;
        if (obj.isProcessItem) {
            $('#tblProcessItem > tbody > tr').each(function () {
                var a = $(this).find("input[type=checkbox]").attr('id');
                if ($(this).find('input[type="checkbox"]').is(':checked')) {
                    if ($('#txtItemName_' + a).val() == "") {
                        showMessage("Please Enter Name for Process|3");
                        $('#txtItemName_' + a).focus();
                        allok = false;
                        return false;
                    }
                    if ($('#txtPriority_' + a).val() == "") {
                        showMessage("Please Enter Priority for Process|3");
                        $('#txtPriority_' + a).focus();
                        allok = false;
                        return false ;
                    }
                    if ($('#unitId_' + a).val() == -1) {
                        showMessage("Please Select Unit for Process|3");
                        $('#unitId_' + a).focus();
                        allok = false;
                        return false ;
                    }


                    process = process + a + '_' + $('#txtItemName_' + a).val() + '_' + $('#txtPriority_' + a).val() + '_' + $('#unitId_' + a).val() + "|";
                }
            });
        }
        if (allok) {
        obj.process = process;
        itemMasterSave(obj);
        $('#categoryID').val(-1);
        $('#purStandardUnitID').val(-1);
        $('#purSecondaryUnitID').val(-1);
        $('#itemTypeId').val(-1);
        $('#reorderQty').val('0');
        $('#defaultPrice').val('0');
        $('#saleStandardUnitQty').val('0');
        $('#saleSecondryUnitQty').val('0');
        $('#recipeeOnProcessId').val(-1);
        $('#isProcessItem').prop("checked", false);
        $('#name').val('');
        $('#tblProcessItem > tbody > tr').each(function () {
            var a = $(this).find("input[type=checkbox]").attr('id');
            $(this).find('input[type="checkbox"]').prop("checked", false);
            $('#txtItemName_' + a).val('');
            $('#txtItemName_' + a).prop("disabled", true);
            $('#txtPriority_' + a).val();
            $('#txtPriority_' + a).prop("disabled", true);
            $('#unitId_' + a).val(-1);
            $('#unitId_' + a).prop("disabled", true);
        });
         $('#name').focus();
        }
    }
}
function itemMasterSave(obj) {
    $.ajax({
        type: 'POST',
        url: basePath + "/wh/itemMasterSave",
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
                if (Data == "Record deleted successfuly|1") { swal("Deleted!", "Your record has been deleted.", "success"); }
                else {
                    swal("Msg!", Data, "error");
                }
                
                getItem();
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
function deleteItem(id) {
    var obj = new Object();
    obj.optMode = "Delete";
    obj.itemId = id;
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
                itemMasterSave(obj);
               
            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });


}
function getItem() {
    $.ajax({
        type: "GET",
        url: basePath + "/wh/getItem",
        contentType: 'application/html; charset=utf-8',
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindDataTableWithData(0,0,'Ware House Inventory Item',UserName,0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3,4,5,6,7,8,9,10,11,12,13,14], [15]);

        }
    });
}

//******************End Unit Master************************

//******************Start Category Store Master**********************

function addEditCategoryStore() {
    //Ajax call here
    if (validateForm(['category'], [], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.categoryStoreId = $('#categoryStoreId').val();
        obj.categoryId = $('#categoryId').val();
        obj.storeId = $('#storeId').val();
        obj.optMode = $('#optMode').val();

        categoryStoreMasterSave(obj);
    }
}
function categoryStoreMasterSave(obj) {
    $.ajax({
        type: 'POST',
        url: basePath + "/wh/categoryStoreMasterSave",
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
                getCategoryStore();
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
function deleteCategoryMaster(id) {
    var obj = new Object();
    obj.optMode = "Delete";
    obj.categoryStoreId = id;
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
                categoryStoreMasterSave(obj);
                swal("Deleted!", "Your record has been deleted.", "success");
            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });


}
function getCategoryStore() {
    $.ajax({
        type: "GET",
        url: basePath + "/wh/getCategoryStore",
        contentType: 'application/html; charset=utf-8',
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindDataTableWithData(0,0,'Category Store',UserName,0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6], [1, 2, 3, 4, 5]);

        }
    });
}
function removeRow(id) {

    $(id).parents("tr").remove();
    var rows = $('#tblOrder tbody >tr');
    if (rows.length > 1) {
        $('#btnSave').show();
        $('#divTotal').show();
    }
    else {
        $('#btnSave').hide();
        $('#divTotal').hide();
    }
    
    var columns; var subtotal = 0;
    for (var i = 0; i < rows.length; i++) {
        columns = $(rows[i]).find('td');
        if (i > 0) {
            subtotal = subtotal + (parseFloat($(columns[3]).html()) * parseFloat($(columns[4]).html()));
        }
    }
    $('#SubTotal').val(subtotal);

    calculatePurchaseDiscountInPer();
}
function addPurchaseOrder() {
    if (validateForm(['purchaseDate', 'invoiceNo', 'unitPrice', 'qty', 'secondryQty', 'Total'], ['vendorId', 'itemId'], [], [], [], [], [], [], [], [], [], [])) {
        if ($('#itemId').val() == "-1") {
            showMessage("Please Select Item First|3");
            return;
        }
        if (parseInt($('#qty').val()) <= 0) {
            showMessage("Please Enter Qty First|3");
            return;
        }
        $('#tblOrder').append('<tr><td><a href="#" onclick="removeRow(this)">Delete</a></td><td class="id">' + $('#itemId').val() + '</td><td>' + $('#itemId').find('option:selected').text() + '</td><td>' + $('#unitPrice').val() + '</td><td>' + $('#qty').val() + '</td><td>' + $('#secondryQty').val() + '</td><td>' + $('#Total').val() + '</td></tr>')
        
        $('#itemId').val('-1').trigger('chosen:updated');
        if (!ace.vars['touch']) {
            $('.chosen-select').chosen({ allow_single_deselect: true });
            //resize the chosen on window resize

            $(window)
                .off('resize.chosen')
                .on('resize.chosen', function () {
                    $('.chosen-select').each(function () {
                        var $this = $(this);
                        $this.next().css({ 'width': $this.parent().width() });
                    })
                }).trigger('resize.chosen');
            //resize chosen on sidebar collapse/expand
            $(document).on('settings.ace.chosen', function (e, event_name, event_val) {
                if (event_name != 'sidebar_collapsed') return;
                $('.chosen-select').each(function () {
                    var $this = $(this);
                    $this.next().css({ 'width': $this.parent().width() });
                })
            });



        }

        var rows = $('#tblOrder tbody >tr');
        var columns; var subtotal = 0;
        for (var i = 0; i < rows.length; i++) {
            columns = $(rows[i]).find('td');
            if (i > 0) {
                subtotal = subtotal + (parseFloat($(columns[3]).html()) * parseFloat($(columns[4]).html()));
            }
        }
        $('#SubTotal').val(subtotal);

        calculatePurchaseDiscountInPer();
        $('#unitPrice').val(''); $('#qty').val(''); $('#Total').val('');
        $('#secondryQty').val('0');
        
        if (rows.length > 0) {
            $('#btnSave').show();            
            $('#divTotal').show();
        }
        else {
            $('#btnSave').hide();
            $('#divTotal').hide();
            
        }
    }
}

function readItems() {
    var ar = [];


    var rows = $('#tblOrder tbody >tr');
    var columns;
    for (var i = 0; i < rows.length; i++) {
        columns = $(rows[i]).find('td');
        if (i > 0) {
            ar.push({ itemId: $(columns[1]).html(), unitPrice: $(columns[3]).html(), saleStandardUnitQty: $(columns[4]).html(), saleSecondryUnitQty: $(columns[5]).html() });
        }

    }
    return ar;
}



function addEditPurchaseMaster() {
    //Ajax call here
    var previousWindowKeyDown = window.onkeydown;

    if ($('#invoiceNo').val() === '') {
        showMessage("Please Enter Invoice No." + "|3");
        return;
    }
    if ($('#SubTotal').val() === '') {
        showMessage("Please Enter Sub Total" + "|3");
        return;
    }
    if ($('#disPer').val() === '') {
        showMessage("Please Discount Percentage" + "|3");
        return;
    }
    if ($('#disRs').val() === '') {
        showMessage("Please Discount Rupees" + "|3");
        return;
    }
    if ($('#finalAmount').val() === '') {
        showMessage("Please Enter Final Amount" + "|3");
        return;
    }
    if ($('#vendorId').val() === '-1') {
        showMessage("Please Select Vendor" + "|3");
        return;
    }
    if ($('#purchaseDate').val() === '') {
        showMessage("Please Select Date" + "|3");
        return;
    }
    swal({
        title: "Are you sure ",
        text: "Are you sure you entered correct record You will not get Edit Option Later?",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "Yes, Save it!",
        cancelButtonText: "No, cancel plx!",
        closeOnConfirm: false,
        closeOnCancel: false
    },
        function (isConfirm) {
            if (isConfirm) {
                window.onkeydown = previousWindowKeyDown;
                var obj = new Object();
                obj.purchaseId = $('#purchaseId').val();
                obj.vendorId = $('#vendorId').val();
                obj.invoiceNo = $('#invoiceNo').val();
                obj.purchaseDate = ddmmToMMdd($('#purchaseDate').val());
                obj.SubTotal = $('#SubTotal').val();
                obj.finalAmount = $('#finalAmount').val();
                obj.disPer = $('#disPer').val();
                obj.disRs = $('#disRs').val();
                obj.remakrs = $('#remakrs').val();
                obj.items = readItems();

                obj.optMode = $('#optMode').val();

                purchaseMasterSave(obj);
                
                
                
                
            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });

}
function purchaseMasterSave(obj) {
    $.ajax({
        type: 'POST',
        url: basePath + "/wh/purchaseMasterSave",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (Data) {
            if (obj.optMode === "Update") {
                if (Data.split('|')[1] === "1") {
                    showMessage(Data);
                    swal("Saved!", "Your record has been Submitted.", "success");
                    window.location.href = "/wh/purchaseMaster";
                }
                else {
                    showMessage(Data);
                    swal("Warning!", Data, "error");
                }
            }
            
            else if (obj.optMode === "Delete") {
                if (Data == 'You can delete only todays purchase..|2')
                {
                    swal("Warning!", "You can delete only todays purchase..", "success");
                } else if (Data == 'Related Record exists, Record Cant Delete|1') {
                    swal("Cancelled", "Related Record exists, Record Cant Delete", "error");
                }
                else if (Data == 'Record deleted successfuly|1') {
                    swal("Deleted!", "Record deleted successfuly", "success");
                }                 
                else
                    {
                 showMessage(Data);
                }
                showMessage(Data);
               getPurchaseMaster();
                
                
            }
            else {
               
                if (Data.split('|')[1] === "1") {
                    showMessage(Data);
                    swal("Saved!", Data, "success");
                }
                else {
                    showMessage(Data);
                    swal("Warning!", Data, "error");
                }


                $('#reset').click();
                $("#tblOrder > tbody").html("");
                $("#tblOrder > tbody").html("<tr></tr>");
                $('#purchaseDate').datepicker();
                wh_bindVendor('vendorId', $('#hfvendorId').val());
                wh_bindItem('itemId', -1);
                $('#purchaseId').val(-1);
                $('#vendorId').val(-1);
                $('#purchaseDate').val('');
                $('#invoiceNo').val('');
                $('#btnSave').hide();
                $('#divTotal').hide();
            }


        },
        error: function (err) {
            showMessage(err.message + "|3");
        }
    });
}
function deletePurchase(id) {
    var obj = new Object();
    obj.optMode = "Delete";
    obj.purchaseId = id;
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
                purchaseMasterSave(obj);                
            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });


}
function getPurchaseMaster() {
    $.ajax({
        type: "GET",
        url: basePath + "/wh/getPurchaseMaster",
        contentType: 'application/html; charset=utf-8',
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindDataTableWithData(0,0,'Purchase Details',UserName,0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6,7,8,9,10,11,12,13], [1, 2, 3, 4, 5,6,7,8,9,10,11,12,13,14]);

        }
    });
}

function calculatePurchaseDiscountInRs()
{
    var subtTotal = 0, disPer = 0, disRs = 0, finalAmount = 0;
    subtTotal = parseFloat($('#SubTotal').val());
    disPer = parseFloat($('#disPer').val());
    disRs = parseFloat($('#disRs').val());
    finalAmount = parseFloat($('#finalAmount').val());
    if (isNaN(subtTotal)) {
        subtTotal = 0;
    }
    if (isNaN(disPer)) {
        disPer = 0;
    }
    if (isNaN(disRs)) {
        disRs = 0;
    }
    if (isNaN(finalAmount)) {
        finalAmount = 0;
    }
    disPer = (100 * parseFloat(disRs)) / parseFloat(subtTotal);
    $('#disPer').val(Math.round(parseFloat(disPer), 2));
    finalAmount = parseFloat(subtTotal) - parseFloat(disRs);
    $('#finalAmount').val(parseFloat(finalAmount));

}
function calculatePurchaseDiscountInPer() {
    var subtTotal = 0, disPer = 0, disRs = 0, finalAmount = 0;
    subtTotal = parseFloat($('#SubTotal').val());
    disPer = parseFloat($('#disPer').val());
    disRs = parseFloat($('#disRs').val());
    finalAmount = parseFloat($('#finalAmount').val());
    if (isNaN(subtTotal)) {
        subtTotal = 0;
    }
    if (isNaN(disPer)) {
        disPer = 0;
    }
    if (isNaN(disRs)) {
        disRs = 0;
    }
    if (isNaN(finalAmount)) {
        finalAmount = 0;
    }
    disRs = (parseFloat(subtTotal) * parseFloat(disPer) / 100);
    $('#disRs').val(Math.round(parseFloat(disRs), 2));
    finalAmount = parseFloat(subtTotal) - parseFloat(disRs) ;
    $('#finalAmount').val(parseFloat(finalAmount));

}
function calculateTotal() {

    var unitPrice = 0, qty = 0, total = 0,subtotal=0;
    unitPrice = $('#unitPrice').val();
    qty = $('#qty').val();
    total = $('#Total').val();
    if (isNaN(unitPrice)) {
        unitPrice = 0;
    }
    if (isNaN(qty)) {
        qty = 0;
    }
    if (isNaN(total)) {
        total = 0;
    }
    total = parseFloat(unitPrice) * parseFloat(qty);
    $('#Total').val(total.toFixed(2));
    
}
function calculateQtyTotal() {

    var unitPrice = 0, qty = 0, total = 0, subtotal = 0;
    unitPrice = $('#unitPrice').val();
    qty = $('#qty').val();
    total = $('#Total').val();
    if (isNaN(unitPrice)) {
        unitPrice = 0;
    }
    if (isNaN(qty)) {
        qty = 0;
    }
    if (isNaN(total)) {
        total = 0;
    }
    total = parseFloat(unitPrice) * parseFloat(qty);
    $('#Total').val(total.toFixed(2));
    if ($('#stdQty').html() == $('#secQty').html()) {
        $('#secondryQty').val($('#qty').val());

    }


}
function calculateTotalSecondry() {

    var unitPrice = 0, qty = 0, total = 0, subtotal = 0;
    unitPrice = $('#unitPrice').val();
    qty = $('#qty').val();
    total = $('#Total').val();
    if (isNaN(unitPrice)) {
        unitPrice = 0;
    }
    if (isNaN(qty)) {
        qty = 0;
    }
    if (isNaN(total)) {
        total = 0;
    }
    total = parseFloat(unitPrice) * parseFloat(qty);
    $('#Total').val(total.toFixed(2));

}

function calculateRate() {

    var unitPrice = 0, qty = 0, total = 0;
     
    qty = $('#qty').val();
    total = $('#Total').val();
    if (isNaN(unitPrice)) {
        unitPrice = 0;
    }
    if (isNaN(qty)) {
        qty = 0;
    }
    if (isNaN(total)) {
        total = 0;
    }
    unitPrice = parseFloat(total) / parseFloat(qty);
    $('#unitPrice').val(unitPrice.toFixed(2));
}

function PurchaseDetailsById(id) {
    var obj = new Object();
    obj.purchaseId = id;
   
    $.ajax({
        type: "POST",
        data: "{'obj':" + JSON.stringify(obj) + "}",
        contentType: "application/json; charset=utf-8",
        dataType: "html",
        url: basePath + "wh/getDetails",
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindDataTableWithData(0,0,'Purchase Details Inovice Wise',UserName,0, dataset, 'demo1', 'simpleedatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6,7,8,9,10,11,12,13], [1, 2, 3, 4, 5,6,7,8,9,10,11,12,13,14]);
            $('#btnPurchaseDetail').click();  
        }
    });
  
   
}

//******************End Category Store Master************************

//******************Start Recipee Master************************

function getRecipeeMaster() {
    $.ajax({
        type: "GET",
        url: basePath + "/wh/getRecipeeMaster",
        contentType: 'application/html; charset=utf-8',
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [0, 1, 2, 3];
            bindDataTableWithData(0,0,'Recipee Details',UserName,0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [], []);

        }
    });
}

function bindRecipeePartial() {
    var obj = new Object();
    obj.recipeeId = $('#recipeeId').val();
    obj.unitId = $('#unitId').val();
    obj.foodId = $('#foodId').val();
    $.ajax({
        type: "POST",
        data: "{'obj':" + JSON.stringify(obj) + "}",
        contentType: "application/json; charset=utf-8",
        dataType: "html",
        url: basePath + "/wh/getItemRecipeeMaster",
        async: false,
        success: function (dataset) {
            $('#divRecipeeItems').html(dataset);
        }
    });
}

function receipeeMasterSave(obj) {
    $.ajax({
        type: 'POST',
        url: basePath + "/wh/recipeeMasterSave",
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
                getRecipeeMaster();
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

function deleteRecipeeItem(id) {
    var obj = new Object();
    obj.optMode = "Delete";
    obj.recipeeId = id;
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
                receipeeMasterSave(obj);
                swal("Deleted!", "Record deleted successfuly", "success");
            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });


}
function addEditRecipeeMaster() {
    if (validateForm([], ['foodId', 'unitId'], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.recipeeId = $('#recipeeId').val();
        obj.optMode = $('#optMode').val();
        obj.foodId = $('#foodId').val();
        obj.unitId = $('#unitId').val();
        var arc = [];
        var recipeeDetailId = 0;
        var recipeeId = obj.recipeeId;
        var itemId = 0;
        var decrementQty = 0;
        var objDetail;
        $('.theClass input:checkbox:checked').each(function () {
            var id = $(this).attr('id');
            var ar = id.split('_');
            recipeeDetailId = ar[0];
            itemId = ar[1];
            decrementQty = $('#txt_' + id).val();
            objDetail = new Object();
            objDetail.recipeeDetailId = recipeeDetailId;
            objDetail.recipeeId = recipeeId;
            objDetail.itemId = itemId;
            objDetail.decrementQty = decrementQty;
            arc.push(objDetail);
        });
        obj.listItemMaster = arc;
        if (arc.length > 0) {
            receipeeMasterSave(obj);
        } else {
            showMessage('Please check items|3')
        }

    }
}

function valueChanged(id) {
    $('#txt_' + id).attr('disabled', $('#id').is(':checked'));
}


//******************End Recipee Master************************



//******************Start Stck Take Master************************

function getStockTake() {
    $.ajax({
        type: "GET",
        url: basePath + "/wh/getStockTake",
        contentType: 'application/html; charset=utf-8',
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [0, 1, 2, 3];
            bindDataTableWithData(0,0,'Stock Report',UserName,0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [], []);

        }
    });
}

function bindStockPartial() {
    var obj = new Object();
    obj.tillDate = ddmmToMMdd($('#tillDate').val());
    obj.categoryId = $('#categoryID').val();
   // obj.
    $.ajax({
        type: "POST",
        data: "{'obj':" + JSON.stringify(obj) + "}",
        contentType: "application/json; charset=utf-8",
        dataType: "html",
        url: basePath + "/wh/getStockTakeView",
        async: false,
        success: function (dataset) {
            $('#divStock').html(dataset);
        }
    });
}

function stockTakeSave(obj) {
    var tillDate = ddmmToMMdd($('#tillDate').val());
    var categoryId = $('#categoryID').val();
    $.ajax({
        type: 'POST',
        url: basePath + "/wh/stockTakeSave",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        data: "{'obj':" + JSON.stringify(obj) + ",'tillDate':'" + tillDate + "','categoryId':'" + categoryId+"'}",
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
                getStockTake();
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


function addEditStockTake() {
    if (validateForm([], ['foodId', 'unitId'], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        var arc = [];
        var objDetail;
        var i = 0;
        var check = 0;
        $('#tblStock tbody>tr').each(function () {
            if (i > 0) {
                var id = $(this).find('td').eq(1).find('[type="hidden"]').attr('id');
                var ar = id.split('_');
                var itemId = ar[1];
                if ($('#availableQty_' + itemId).val() < 0 && $('#varianceQty_' + itemId).val() < 0) {
                    $('#closingQty_' + itemId).focus();
                    showMessage('Available qty can not be negative!|3');
                    check = 1;
                    return false;
                }
                if ($('#chk_' + itemId).is(':checked')){

                   
                 
                    objDetail = new Object();
                    objDetail.itemId = itemId;

                    objDetail.closingQty = $('#closingQty_' + itemId).val();
                    objDetail.varianceQty = $('#varianceQty_' + itemId).val();

                    objDetail.remarks = $('#remark_' + itemId).val();
                    arc.push(objDetail);
                }
            }
            i = i + 1;

        });

        if (arc.length > 0 && check === 0) {
            stockTakeSave(arc);
        }

    }
}



//******************End Stock Take Master************************


//******************Start Reason Master**********************

function addEditReasonMaster() {
    //Ajax call here
    if (validateForm(['name'], ['operation'], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.reasonId = $('#reasonId').val();
        obj.optMode = $('#optMode').val();
        obj.name = $('#name').val();
        obj.operation = $('#operation').val();
        reasonMasterSave(obj);
        $('#name').val('');
        $('#operation').val(-1);
        $('#name').focus();
    }
}
function reasonMasterSave(obj) {
    $.ajax({
        type: 'POST',
        url: basePath + "/wh/reasonMasterSave",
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
                getReasonMaster();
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
function deleteReason(id) {
    var obj = new Object();
    obj.optMode = "Delete";
    obj.reasonId = id;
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
                reasonMasterSave(obj);
                
            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });


}
function getReasonMaster() {
    $.ajax({
        type: "GET",
        url: basePath + "/wh/getReasonMaster",
        contentType: 'application/html; charset=utf-8',
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindDataTableWithData(0,0,'Reason Masters',UserName,0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2], [1, 2, 3]);

        }
    });
}

//******************End Category Master************************

//******************Start Reason Stock Entry Master**********************

function addEditReasonStockEntry() {
    //Ajax call here
    if (validateForm(['entryReasonId', 'reasonId', 'qty', 'reason'], ['itemId'], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.entryReasonId = $('#entryReasonId').val();
        obj.reasonId = $('#reasonId').val();
        obj.itemId = $('#itemId').val();
        obj.qty = $('#qty').val();
        obj.optMode = $('#optMode').val();
        obj.remarks = $('#reason').val();

        reasonStockEntrySave(obj);
    }
}
function reasonStockEntrySave(obj) {
    $.ajax({
        type: 'POST',
        url: basePath + "/wh/reasonStockEntrySave",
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
                getReasonStockEntry();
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
function deleteStockEntry(id) {
    var obj = new Object();
    obj.optMode = "Delete";
    obj.entryReasonId = id;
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
                reasonStockEntrySave(obj);
                swal("Deleted!", "Your record has been deleted.", "success");
            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });


}
function getReasonStockEntry() {
    $.ajax({
        type: "GET",
        url: basePath + "/wh/getReasonStockEntry",
        contentType: 'application/html; charset=utf-8',
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindDataTableWithData(0,0,'Reason Lists',UserName,0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3,4,5,6,7], [9]);

        }
    });
}

//******************End Category Master************************


//******************Start Reason Stock Entry Master**********************

function addEditReasonFoodStockEntry() {
    //Ajax call here
    if (validateForm(['entryReasonId', 'reasonId', 'qty', 'reason'], ['foodId'], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.entryReasonId = $('#entryReasonId').val();
        obj.reasonId = $('#reasonId').val();
        obj.foodId = $('#foodId').val();
        obj.qty = $('#qty').val();
        obj.optMode = $('#optMode').val();
        obj.remarks = $('#reason').val();

        reasonFoodStockEntrySave(obj);
    }
}
function reasonFoodStockEntrySave(obj) {
    $.ajax({
        type: 'POST',
        url: basePath + "/wh/reasonFoodStockEntrySave",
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
                getReasonFoodStockEntry();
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
function deleteFoodStockEntry(id) {
    var obj = new Object();
    obj.optMode = "Delete";
    obj.entryReasonId = id;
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
                reasonFoodStockEntrySave(obj);
                swal("Deleted!", "Your record has been deleted.", "success");
            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });


}
function getReasonFoodStockEntry() {
    $.ajax({
        type: "GET",
        url: basePath + "/wh/getReasonFoodStockEntry",
        contentType: 'application/html; charset=utf-8',
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindDataTableWithData(0,0,'Reason Lists', UserName, 0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6, 7], [9]);

        }
    });
}

//******************End Category Master************************


//******************Start store Stock Master**********************

function adIssueOrder() {
    if (validateForm(['issueDate', 'Standardqty','Secondryqty'], ['storeId', 'itemId'], [], [], [], [], [], [], [], [], [], [])) {
        if ($('#itemId').val() == "-1") {
            showMessage("Please Select Item First|3");
            return;
        }
        if (parseFloat($('#Standardqty').val()) <= 0) {
            showMessage("Please Enter Qty First|3");
            return;
        }
        $('#tblOrder').append('<tr><td><a href="#" onclick="removeRow(this)">Delete</a></td><td class="id" style="display:none">' + $('#itemId').val() + '</td><td>' + $('#itemId').find('option:selected').text() + '</td><td>' + $('#Standardqty').val() + '</td><td>' + $('#Secondryqty').val() + '</td></tr>');

        $('#itemId').val('-1').trigger('chosen:updated');
        if (!ace.vars['touch']) {
            $('.chosen-select').chosen({ allow_single_deselect: true });
            //resize the chosen on window resize

            $(window)
                .off('resize.chosen')
                .on('resize.chosen', function () {
                    $('.chosen-select').each(function () {
                        var $this = $(this);
                        $this.next().css({ 'width': $this.parent().width() });
                    })
                }).trigger('resize.chosen');
            //resize chosen on sidebar collapse/expand
            $(document).on('settings.ace.chosen', function (e, event_name, event_val) {
                if (event_name != 'sidebar_collapsed') return;
                $('.chosen-select').each(function () {
                    var $this = $(this);
                    $this.next().css({ 'width': $this.parent().width() });
                })
            });



        }

        var rows = $('#tblOrder tbody >tr');
        var columns; 

      
        $('#Standardqty').val('0'); $('#Secondryqty').val('');

        if (rows.length > 0) {
            $('#btnSave').show();
           
        }
        else {
            $('#btnSave').hide();
         

        }
    }
}
function checkIssueIfUnitSame() {
    if ($('#stdQty').html() == $('#secQty').html()) {
        $('#Secondryqty').val($('#Standardqty').val());

    }
}

function readIssueItems() {
    var ar = [];


    var rows = $('#tblOrder tbody >tr');
    var columns;
    for (var i = 0; i < rows.length; i++) {
        columns = $(rows[i]).find('td');
        if (i > 0) {
            ar.push({ itemId: $(columns[1]).html(), saleStandardUnitQty: $(columns[3]).html(), saleSecondryUnitQty: $(columns[4]).html(), sno: i });
        }

    }
    return ar;
}
function addEditIssueStoreStock() {
    //Ajax call here
    if (validateForm(['issueDate'], ['storeId'], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.issueDate = ddmmToMMdd($('#issueDate').val());
        obj.optMode = $('#optMode').val();
        obj.storeId = $('#storeId').val();
        obj.items = readIssueItems();
      

        storeStockMasterSave(obj);
        $('#issueDate').val('');
        $('#Standardqty').val('');
        $('#Secondryqty').val('');
        $('#itemId').val(-1);
        $('#storeId').val(-1);
        $('#itemId').focus();
        $("#tblOrder > tbody").html("");
        $("#tblOrder > tbody").html("<tr></tr>");
    }
}

function addEditStoreStock() {
    //Ajax call here
    if (validateForm(['issueDate'], ['storeId','itemId'], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.issueDate = ddmmToMMdd($('#issueDate').val());
        obj.optMode = $('#optMode').val();
        obj.itemId = $('#itemId').val();
        obj.storeId = $('#storeId').val();
        obj.Standardqty = $('#Standardqty').val();
        obj.Secondryqty = $('#Secondryqty').val();
        obj.storeStockId = $('#storeStockId').val();

        storeStockMasterSave(obj);
        $('#issueDate').val('');
        $('#Standardqty').val('');
        $('#Secondryqty').val('');
        $('#itemId').val(-1);       
        $('#storeId').val(-1);
        $('#itemId').focus();
       
    }
}
function storeStockMasterSave(obj) {
    $.ajax({
        type: 'POST',
        url: basePath + "/wh/issueStockToKitchenSave",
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
                getStoreStock();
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
function deleteStoreStock(id) {
    var obj = new Object();
    obj.optMode = "Delete";
    obj.storeStockId = id;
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
                storeStockMasterSave(obj);

            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });


}
function getStoreStock() {
    $.ajax({
        type: "GET",
        url: basePath + "/wh/getissueStockToKitchen",
        contentType: 'application/html; charset=utf-8',
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindDataTableWithData(0,0,'Issue Store Stock Details', UserName, 0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17], [18]);

        }
    });
}

//******************End Category Master************************

//******************Start Process Master************************

function getItemProcess() {
    $.ajax({
        type: "GET",
        url: basePath + "/wh/getItemProcess",
        contentType: 'application/html; charset=utf-8',
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [0, 1, 2, 3];
            bindDataTableWithData(0,0,'Stock Report', UserName, 0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [], []);

        }
    });
}

function bindItemProcessPartial() {
    var obj = new Object();
    obj.tillDate = ddmmToMMdd($('#tillDate').val());
    // obj.
    $.ajax({
        type: "POST",
        data: "{'obj':" + JSON.stringify(obj) + "}",
        contentType: "application/json; charset=utf-8",
        dataType: "html",
        url: basePath + "/wh/getItemProcessView",
        async: false,
        success: function (dataset) {
            $('#divProcess').html(dataset);
        }
    });
}

function itemProcessSave(obj) {
    var tillDate = ddmmToMMdd($('#tillDate').val());
    $.ajax({
        type: 'POST',
        url: basePath + "/wh/itemProcessSave",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        data: "{'obj':" + JSON.stringify(obj) + ",'tillDate':'" + tillDate + "'}",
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
                getItemProcess();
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


function addEditItemProcess() {
    if (validateForm([], [], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        var arc = [];
        var objDetail;
        var i = 0;
        var check = 0;
        $('#tblStock tbody>tr').each(function () {
            if (i > 0) {
                var id = $(this).find('td').eq(1).find('[type="hidden"]').attr('id');
                var ar = id.split('_');
                var itemId = ar[1];
                if ($('#availableQty_' + itemId).val() < 0 && $('#varianceQty_' + itemId).val() < 0) {
                    $('#closingQty_' + itemId).focus();
                    showMessage('Available qty can not be negative!|3');
                    check = 1;
                    return false;
                }
                if ($('#chk_' + itemId).is(':checked')) {



                    objDetail = new Object();
                    objDetail.itemId = itemId;

                    objDetail.closingQty = $('#closingQty_' + itemId).val();
                    objDetail.varianceQty = $('#varianceQty_' + itemId).val();

                    objDetail.remarks = $('#remark_' + itemId).val();
                    arc.push(objDetail);
                }
            }
            i = i + 1;

        });

        if (arc.length > 0 && check === 0) {
            itemProcessSave(arc);
        }

    }
}



//******************End Stock Take Master************************



function addEditItemProcess(a1) {
    //Ajax call here
    var btn_id = a1;
    var rec = 'txtRec_' +a1;
    var processItem = 'hfProcessItemId_' + a1;
    var ret = 'txtRet_' + a1;
    var storeProcess = 'hf_' + a1;
    if (validateForm([ret,'tillDate'], [], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.storeProcessId = $('#' + storeProcess).val();
        obj.optMode = "Insert";
        obj.processItemId = $('#' + processItem).val();
        obj.receivedQty = $('#' + rec).val();
        obj.returnedQty = $('#' + ret).val();
        obj.processDate = ddmmToMMdd($('#tillDate').val());

        ItemProcessMasterSave(obj);
       
    }
}
function ItemProcessMasterSave(obj) {
    $.ajax({
        type: 'POST',
        url: basePath + "/wh/ItemProcessMasterSave",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (Data) {
            if (obj.optMode === "Update") {
                if (Data.split('|')[1] === "1") {
                    showMessage(Data);
                    bindItemProcessPartial();
                }
                else {
                    showMessage(Data);
                    bindItemProcessPartial();
                }
            }
            else if (obj.optMode === "Delete") {
                bindItemProcessPartial();
                swal(Data.split('|')[0]);
            }
            else {
                showMessage(Data);
                bindItemProcessPartial();
                $('#reset').click();
            }
            

        },
        error: function (err) {
            showMessage(err.message + "|3");
        }
    });
}

function getItemDetail(id) {
    renderPartials($('#saleId').val(), "/wh/getItemDetails", 'tbCart');
}
function getBookingDetails() {
    renderPartials($('#saleId').val(), "/wh/getBookingDetails", 'dvBooking');
}
function saleSave(obj, url) {

    $.ajax({
        type: 'POST',
        url: basePath + url,
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (Data) {

            if (obj.optMode === 'saveItem') {
                $('#saleId').val(Data);
                getItemDetail($('#saleId').val());
                getVendorDetailsById();
                getBookingDetails();
                
            }
            if (obj.optMode === 'ResetOrder') {
               
                getItemDetail($('#saleId').val());
                getVendorDetailsById();
                getBookingDetails();

            }
            if (obj.optMode === "deleteItem") {
                getItemDetail($('#saleId').val());
                getVendorDetailsById();
                getBookingDetails();
                showMessage(Data);
               
            }
            if (obj.optMode === "printOrder" ) {
                showMessage(Data);
                
            }
            if (obj.optMode === "updateDeliveryStatus") {
                showMessage(Data);

            }

            
            if (obj.optMode === "cancelSale") {
                showMessage(Data);
                $('#rePrintRemark').val();
                $('#popupClose').click();
                wh_modifyChallan();

            }
            if (obj.optMode === "updateCustomerOnBill") {
                
                getVendorDetailsById();
                
                showMessage(Data);
            }
            if (obj.optMode === "updateNotes") {

              

                showMessage(Data);
            }
           
            
        },
        error: function (err) {
            showMessage(err.message + "|3");
        }
    });
}

function confirmOrderDeletion() {
    if ($('#CancellationRemark').val() == "") {
        showMessage("Please enter remark first|3");
    } else {
        var obj = new Object();
        obj.optMode = 'updateDeliveryStatus';
        obj.status = 'Cancelled';
        obj.CancellationRemark = $('#CancellationRemark').val();
        obj.saleId = $('#saleId').val();
        var url = "/wh/AddItem";
        saleSave(obj, url);
        $('#btnRefresh').click();
        $('#popupClose').click();
        
        $('#CancellationRemark').val('');
    }

}


function addItem(id) {
    var qty = $("#qty_" + id).val();
    var unitPrice = $("#unitPrice_" + id).val();
    var itemId = id;
    var unitId = $("#unitId_" + id).val();

    if (qty == "") {
        $("#qty_" + id).focus();
        showMessage("Please Enter Qty|3");
        return;
    }
    if (parseFloat(qty) == 0) {
        $("#qty_" + id).focus();
        showMessage("Please Enter Qty More Than Zero|3");
        return;
    }
    if (unitPrice == "") {
        $("#unitPrice_" + id).focus();
        showMessage("Please Enter Unit Price |3");
        return;
    }
    

    var obj = new Object();
    var customerMaster = new Object();
    customerMaster.name = $('#name').val();
    customerMaster.mobile = $('#mobile').val();
    customerMaster.gstNo = $('#gstNo').val();
    customerMaster.gstNo = $('#gstNo').val();
    customerMaster.address = $('#address').val();
    customerMaster.contactPersonName = $('#contactPersonName').val();
    customerMaster.contactPersonMobile = $('#contactPersonMobile').val();
    
    obj.customerMaster = customerMaster;
    obj.customerId = $('#customerId').val();
    obj.saleId = $('#saleId').val();
    obj.discountRs = $('#discountRs').val();
    obj.discountPer = $('#discountPer').val();
    obj.Totaltax = $('#Totaltax').val();
    
    obj.taxableAmount = $('#taxableAmount').val();
    obj.subTotal = $('#subTotal').val();
    obj.total = $('#total').val();
    obj.unitPrice = unitPrice;
    obj.challanNo = $('#challanNo').val();
    obj.itemId = itemId;
    obj.unitId = unitId;
    obj.qty = qty;
    obj.notes = $('#notes').val();
    obj.status = "Pending";
    obj.optMode = 'saveItem';
  
    var url = "/wh/AddItem";
    saleSave(obj, url);
    $('#itemDiv').empty();
    $('#txtItemName').focus();
    $('#txtItemName').val('');
    
    
}

$('#customerDetail').on('shown.bs.modal', function () {
    $('#mobile').focus();
});

function calculatePercentProfit(id) {
    var price = $('#unitPrice_' + id).val();
    var rate = $('#unitPrePrice_' + id).val();
    var profitpercentage = (parseFloat(price) / parseFloat(rate)) ;
    $('#profitPercentage_' + id).text(profitpercentage);
}


    function showPopup(id, showOrHide) {

        var previousWindowKeyDown = window.onkeydown;
        $('#hf_'+id).val();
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
                        window.onkeydown = previousWindowKeyDown;
                        var obj = new Object();
                        obj.saleItemId = $('#hf_' + id).val();
                        obj.saleId = $('#saleId').val();
                        obj.discountPer = $('#txtDiscountPercentage').val();
                        obj.discountRs = $('#txtDiscountRs').val();
                        obj.optMode = "deleteItem";
                        var url = "/wh/AddItem";
                        saleSave(obj, url);
                        getItemDetail($('#saleId').val());
                        swal("Deleted!", "Your Kot has been deleted", "success");
                    }
                    else {
                       
                        swal("Cancelled", "Kot deletion has been cancelled have cancelled :)", "error");
                    }
                });

        }
    }
function getVendorDetailsById() {
    
    renderPartials($('#saleId').val(), "/wh/getVendorDetailsById", 'divVendor');
}
function getVendorDetails() {

    
  
    var number = $('#mobile').val();
    $('#hfMobile').val(number);
    renderPartials($('#mobile').val(), "/wh/getVendorDetails", 'divVendor');
    if ($('#customerId').val() >= 1) {
        $('#customerId').val($('#customerId').val());
        $('#mobile').val(number);
        $('#txtItemName').focus();
    } else {
        $('#mobile').val(number);
        showMessage('This is New Client|2');
        $('#name').focus();
    }
}

function updateVendor() {
    var obj = new Object();
    var customerMaster = new Object();
    customerMaster.name = $('#name').val();
    customerMaster.mobile = $('#mobile').val();
    customerMaster.email = $('#email').val();
    customerMaster.dob = $('#dob').val();
    customerMaster.anniversary = $('#anniversary').val();
    customerMaster.address = $('#address').val();
    customerMaster.CompanyName = $('#CompanyName').val();
    customerMaster.gstNo =  $('#gstNo').val();
    obj.customerMaster = customerMaster;
    obj.customerId = $('#customerId').val();
    obj.saleId = $('#saleId').val();
    obj.optMode = 'updateCustomerOnBill';
   
    var url = "/wh/AddItem";
    saleSave(obj, url);
    $('#customerDetailClose').click();
}

function updateNotes() {
    if ($('#notes').val() != "") {
        if (parseInt($('#saleId').val()) > 0) {
        var obj = new Object();
        obj.saleId = $('#saleId').val();
        obj.notes = $('#notes').val();
        obj.optMode = "updateNotes";
        var url = "/wh/AddItem";
            saleSave(obj, url);
        }
        else {
            showMessage("Please Add Any Item First|3");
        }
    } else {
        showMessage("Please Enter Notes First|3");
    }
}

function printBill() {
    if ($('#customerId').val() >= 1) {
        var obj = new Object();
        obj.saleId = $('#saleId').val();
        obj.optMode = "printOrder";
        var url = "/wh/AddItem";
        saleSave(obj, url);
        url = "/wh/getBillDetail";
        renderPartials($('#saleId').val(), url, 'bill', '');
        printDiv('bill');
        reset();
    } else {
        showMessage("Please Add Vendor First |3");
    }

  
}
function printChallan() {
    if ($('#customerId').val() >= 1) {
        var obj = new Object();
        obj.saleId = $('#saleId').val();
        obj.optMode = "printChallan";
        var url = "/wh/AddItem";
       
        url = "/wh/getChallanDetail";
        renderPartials($('#saleId').val(), url, 'bill', '');
        printDiv('bill');
        
    } else {
        showMessage("Please Add Vendor First |3");
    }


}
function cancelChalan() {

    if ($('#rePrintRemark').val() != "")
    {
    var obj = new Object();
    obj.saleId = $('#saleId').val();
    obj.cancellationRemark = $('#rePrintRemark').val();
    obj.optMode = "cancelSale";
    var url = "/wh/AddItem";
    saleSave(obj, url);
    } else {
        showMessage("Please Add Remark First |3");
    }
}

function resetBill() {
    var previousWindowKeyDown = window.onkeydown;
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
            window.onkeydown = previousWindowKeyDown;
            if (isConfirm) {
                var obj = new Object();
                obj.saleId = $('#saleId').val();
                obj.optMode = "ResetOrder";
                var url = "/wh/AddItem";
                saleSave(obj, url);
                $('#saleId').val(-1);
                swal("Deleted Order", "Your have Reset Order :)", "success");

            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });

   




}

function rePrint(id) {
    
    var obj = new Object();
    obj.saleId = id;
    obj.optMode = "printOrder";
    url = "/wh/getBillDetail";
    renderPartials(id, url, 'bill', '');
    printDiv('bill');
   

}
function wh_viewBill(id) {
    var obj = new Object();
    obj.saleId = id;
    obj.optMode = "printOrder";
    url = "/wh/getBillDetail";
   
    renderPartials(id, url, 'viewbill', '');
}
function reset() {

    $('#saleId').val(-1);
    getItemDetail($('#saleId').val());
    getVendorDetailsById();
    getBookingDetails();
    $('#bill').empty();
    $('#notes').val('');

}

function printDiv(divName) {


    var divToPrint = document.getElementById(divName);

    var newWin = window.open('', 'Print-Window');

    newWin.document.open();

    newWin.document.write('<html><body onload="window.print();window.close();">' + divToPrint.innerHTML + '</body></html>');

    newWin.document.close();

    setTimeout(function () { newWin.close(); }, 20000);

}