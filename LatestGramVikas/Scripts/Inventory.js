var basePath = $('#hfBasePath').val();
var fullDate = new Date();
var UserName = 'Exported By-'+ $('#UserName').html() + ' On ' + fullDate;
//******************Start Category Master**********************

function addEditCategory() {
    //Ajax call here
    if (validateForm(['category'], [], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.categoryName = $('#categoryName').val();
        obj.optMode = $('#optMode').val();
        obj.categoryId = $('#categoryId').val();
        obj.outletId = $('#outletId').val();
        categoryMaterSave(obj);
        $('#categoryName').val('');
        $('#categoryName').focus();
    }
}
function categoryMaterSave(obj) {
    $.ajax({
        type: 'POST',
        url: basePath + "/Inventory/categoryMasterSave",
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
    obj.outletId = $('#outletId').val();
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
    var obj = new Object();
    obj.outletId = $('#outletId').val();
    $.ajax({
        type: "POST",
        url: basePath + "/Inventory/getCategory",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindDataTableWithData(0,0,'Inventory Category', UserName,0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1], [1]);

        }
    });
}

//******************End Category Master************************

//******************Start Store Master**********************

function addEditStore() {
    //Ajax call here
    if (validateForm(['storeName'], [], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.storeName = $('#storeName').val();
        obj.optMode = $('#optMode').val();
        obj.storeId = $('#storeId').val();
        obj.outletId = $('#outletId').val();
        storeMasterSave(obj);
        $('#storeName').val('');
        $('#storeName').focus();
    }
}
function storeMasterSave(obj) {
    $.ajax({
        type: 'POST',
        url: basePath + "/Inventory/storeMasterSave",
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
    obj.outletId = $('#outletId').val();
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
    var obj = new Object();
    obj.outletId = $('#outletId').val();
    $.ajax({
        type: "POST",
        url: basePath + "/Inventory/getStore",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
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
    if (validateForm(['name'], [], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.name = $('#name').val();
        obj.mobile = $('#mobile').val();
        obj.address = $('#address').val();
        obj.gstNo = $('#gstNo').val();
        obj.contactPersonName = $('#contactPersonName').val();
        obj.contactPersonMobile = $('#contactPersonMobile').val();
        obj.optMode = $('#optMode').val();
        obj.vendorId = $('#vendorId').val();
        obj.outletId = $('#outletId').val();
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
        url: basePath + "/Inventory/vendorMasterSave",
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
    obj.outletId = $('#outletId').val();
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
    var obj = new Object();
    obj.outletId = $('#outletId').val();
    $.ajax({
        type: "POST",
        url: basePath + "/Inventory/getVendor",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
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
        obj.outletId = $('#outletId').val();
        unitMasterSave(obj);
        $('#unitName').val('');
        $('#unitName').focus();
    }
}
function unitMasterSave(obj) {
    $.ajax({
        type: 'POST',
        url: basePath + "/Inventory/unitMasterSave",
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
    obj.outletId = $('#outletId').val();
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
    var obj = new Object();
    obj.outletId = $('#outletId').val();
    $.ajax({
        type: "POST",
        url: basePath + "/Inventory/getUnit",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindDataTableWithData(0,0,'Unit List',UserName,0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1], [1, 2]);

        }
    });
}

//******************End Unit Master************************


//******************Start Unit Master**********************

function addEditItem() {
    //Ajax call here
    
    if (validateForm(['name', 'reorderQty'], ['categoryID','unitId'], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.itemId = $('#itemId').val();
        obj.name = $('#name').val();
        obj.categoryId = $('#categoryID').val();
        obj.priorityNo = $('#priorityNo').val();
        obj.reorderQty = $('#reorderQty').val();
        obj.optMode = $('#optMode').val();
        obj.unitId = $('#unitId').val();
        obj.secondryUnitId = $('#secondryUnitId').val();
        obj.outletId = $('#outletId').val();
        itemMasterSave(obj);
        $('#categoryId').val(-1);
        $('#reorderQty').val('0'); $('#name').val('');
        $('#unitId').val(-1);
        $('#secondryUnitId').val(-1);
        $('#name').focus();

    }
}
function itemMasterSave(obj) {
    $.ajax({
        type: 'POST',
        url: basePath + "/Inventory/itemMasterSave",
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
    obj.outletId = $('#outletId').val();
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
                swal("Deleted!", "Your record has been deleted.", "success");
            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });


}
function getItem() {
    var obj = new Object();
    obj.outletId = $('#outletId').val();
    $.ajax({
        type: "POST",
        url: basePath + "/Inventory/getItem",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindDataTableWithData(0,0,'Inventory Item',UserName,0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3,4,5,7,8,9], [10]);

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
        obj.outletId = $('#outletId').val();
        obj.optMode = $('#optMode').val();

        categoryStoreMasterSave(obj);
    }
}
function categoryStoreMasterSave(obj) {
    $.ajax({
        type: 'POST',
        url: basePath + "/Inventory/categoryStoreMasterSave",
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
    obj.outletId = $('#outletId').val();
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
    var obj = new Object();
    obj.outletId = $('#outletId').val();
    $.ajax({
        type: "POST",
        url: basePath + "/Inventory/getCategoryStore",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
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
            subtotal = subtotal + (parseFloat($(columns[3]).html()) * parseFloat($(columns[5]).html()));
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
        if (parseFloat($('#qty').val()) <= 0) {
            showMessage("Please Enter Qty First|3");
            return;
        }
        $('#tblOrder').append('<tr><td><a href="#" onclick="removeRow(this)">Delete</a></td><td class="id">' + $('#itemId').val() + '</td><td>' + $('#itemId').find('option:selected').text() + '</td><td>' + $('#qty').val() + '</td><td>' + $('#secondryQty').val() + '</td><td>' + $('#unitPrice').val() + '</td><td>' + $('#Total').val() + '</td></tr>');
        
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
                subtotal = subtotal + (parseFloat($(columns[3]).html()) * parseFloat($(columns[5]).html()));
            }
        }
        $('#SubTotal').val(subtotal);

        calculatePurchaseDiscountInPer();
        $('#unitPrice').val(''); $('#qty').val(''); $('#Total').val('');
        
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
            ar.push({ itemId: $(columns[1]).html(), unitPrice: $(columns[5]).html(), qty: $(columns[3]).html(), secondryQty: $(columns[4]).html(),sno:i });
        }

    }
    return ar;
}



function addEditPurchaseMaster() {
    //Ajax call here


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
    if ($('#paymentTypeId').val() === '-1') {
        showMessage("Please Select Mode" + "|3");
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
                var obj = new Object();
                obj.purchaseId = $('#purchaseId').val();
                obj.vendorId = $('#vendorId').val();
                obj.invoiceNo = $('#invoiceNo').val();
                obj.purchaseDate = ddmmToMMdd($('#purchaseDate').val());
                obj.paymentTypeId = $('#paymentTypeId').val();
                obj.SubTotal = $('#SubTotal').val();
                obj.finalAmount = $('#finalAmount').val();
                obj.disPer = $('#disPer').val();
                obj.disRs = $('#disRs').val();
                obj.remakrs = $('#remakrs').val();
                obj.items = readItems();

                obj.optMode = $('#optMode').val();

                purchaseMasterSave(obj);
                swal("Saved!", "Your record has been Submitted.", "success");
            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });

}

function purchasePriceMasterSelect(obj) {
    $.ajax({
        type: 'POST',
        url: basePath + "/Inventory/purchasePriceMasterSelect",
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
            else if (obj.optMode === "selectItemPriceByItemId") {
                $('#unitPrice').val(Data);
            }
           

        },
        error: function (err) {
            showMessage(err.message + "|3");
        }
    });
}



function purchaseMasterSave(obj) {
    $.ajax({
        type: 'POST',
        url: basePath + "/Inventory/purchaseMasterSave",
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
            else if (obj.optMode === "selectItemPriceByItemId")
            {
                $('#unitPrice').val(Data);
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
                showMessage(Data);
                $('#reset').click();
                $("#tblOrder > tbody").html("");
                $("#tblOrder > tbody").html("<tr></tr>");
                $('#purchaseDate').datepicker();
                inv_bindVendor('vendorId', -1);
                $('#purchaseId').val(-1);
                $('#vendorId').val(-1);
                $('#paymentTypeId').val(-1);
                
                $('#purchaseDate').val('01/01/1900');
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
    obj.outletId = $('#outletId').val();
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
    var obj = new Object();
    obj.outletId = $('#outletId').val();
    $.ajax({
        type: "POST",
        url: basePath + "/Inventory/getPurchaseMaster",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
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
    obj.outletId = $('#outletId').val();
    $.ajax({
        type: "POST",
        data: "{'obj':" + JSON.stringify(obj) + "}",
        contentType: "application/json; charset=utf-8",
        dataType: "html",
        url: basePath + "Inventory/getDetails",
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindDataTableWithData(0,0,'Purchase Details Inovice Wise',UserName,0, dataset, 'demo1', 'simpleedatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6,7,8,9,10,11,12,13,14,15,16,17,18], [1, 2, 3, 4, 5,6,7,8,9,10,11,12,13,14,15,16,17,18,19]);
            $('#btnPurchaseDetail').click();  
        }
    });
  
   
}

//******************End Category Store Master************************

//******************Start Recipee Master************************

function getRecipeeMaster() {
    var obj = new Object();
    obj.outletId = $('#outletId').val();
    $.ajax({
        type: "POST",
        url: basePath + "/Inventory/getRecipeeMaster",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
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
    obj.outletId = $('#outletId').val();
    $.ajax({
        type: "POST",
        data: "{'obj':" + JSON.stringify(obj) + "}",
        contentType: "application/json; charset=utf-8",
        dataType: "html",
        url: basePath + "/Inventory/getItemRecipeeMaster",
        async: false,
        success: function (dataset) {
            $('#divRecipeeItems').html(dataset);
        }
    });
}

function receipeeMasterSave(obj) {
    $.ajax({
        type: 'POST',
        url: basePath + "/Inventory/recipeeMasterSave",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (Data) {
            if (obj.optMode === "Update") {
                if (Data.split('|')[1] === "1") {
                    showMessage(Data);
                    $('#categoryId').prop('selectedIndex', 0);
                    $('#foodId').prop('selectedIndex', 0);
                    $('#unitId').prop('selectedIndex', 0);
                    $('.theClass input:checkbox:checked').each(function () {
                        var id = $(this).attr('id');
                        var ar = id.split('_');
                        $('#txt_' + id).val('0');
                        $(this).prop("checked", false);
                    });
                }
                else {
                    showMessage(Data);

                }
            }
            else if (obj.optMode === "Delete") {
                getRecipeeMaster();
            }
            else {
                if (Data.split('|')[1] === "1") {
                    showMessage(Data);
                    $('#categoryId').prop('selectedIndex', 0);
                    $('#foodId').prop('selectedIndex', 0);
                    $('#unitId').prop('selectedIndex', 0);
                    $('.theClass input:checkbox:checked').each(function () {
                        var id = $(this).attr('id');
                        var ar = id.split('_');                        
                        $('#txt_' + id).val('0');
                        $(this).prop("checked", false);
                    });
                }
                else {
                    showMessage(Data);

                }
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
    obj.outletId = $('#outletId').val();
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
        obj.outletId = $('#outletId').val();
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
    var obj = new Object();
    obj.outletId = $('#outletId').val();
    $.ajax({
        type: "POST",
        url: basePath + "/Inventory/getStockTake",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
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
    obj.outletId = $('#outletId').val();
   // obj.
    $.ajax({
        type: "POST",
        data: "{'obj':" + JSON.stringify(obj) + "}",
        contentType: "application/json; charset=utf-8",
        dataType: "html",
        url: basePath + "/Inventory/getStockTakeView",
        async: false,
        success: function (dataset) {
            $('#divStock').html(dataset);
        }
    });
}

function stockTakeSave(obj) {
    var tillDate = ddmmToMMdd( $('#tillDate').val());
    $.ajax({
        type: 'POST',
        url: basePath + "/Inventory/stockTakeSave",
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

function stockTakeUpdate(obj) {    
    $.ajax({
        type: 'POST',
        url: basePath + "/Inventory/stockTakeUpdate",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (Data) {
            if (obj.optMode === "Update") {
                if (Data.split('|')[1] === "1") {
                    showMessage(Data);
                    window.location.href = "/Inventory/stockTake";

                }
                else {
                    showMessage(Data);

                }
            }
           
        },
        error: function (err) {
            showMessage(err.message + "|3");
        }
    });
}

function UpdateStockTake() {
    if (validateForm([], ['openingQty', 'buyQty', 'saleQty', 'availableQty', 'closingQty','varianceQty'], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.currentStockID = $('#currentStockID').val();
        obj.optMode = $('#optMode').val();
        obj.openingQty = $('#openingQty').val();
        obj.buyQty = $('#buyQty').val();
        obj.saleQty = $('#saleQty').val();
        obj.availableQty = $('#availableQty').val();
        obj.closingQty = $('#closingQty').val();
        obj.varianceQty = $('#varianceQty').val();
        obj.outletId = $('#outletId').val();
        stockTakeUpdate(obj);

    }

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
        obj.outletId = $('#outletId').val();
        reasonMasterSave(obj);
        $('#name').val('');
        $('#operation').val(-1);
        $('#name').focus();
    }
}
function reasonMasterSave(obj) {
    $.ajax({
        type: 'POST',
        url: basePath + "/Inventory/reasonMasterSave",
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
    obj.outletId = $('#outletId').val();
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
    var obj = new Object();
    obj.outletId = $('#outletId').val();
    $.ajax({
        type: "POST",
        url: basePath + "/Inventory/getReasonMaster",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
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
        obj.forOutletId = $('#forOutletId').val();
        obj.itemId = $('#itemId').val();
        obj.qty = $('#qty').val();
        obj.optMode = $('#optMode').val();
        obj.remarks = $('#reason').val();
        obj.outletId = $('#outletId').val();
        reasonStockEntrySave(obj);
        $('#qty').val("0");
        $('#itemId').prop('selectedIndex', 0);
        
    }
}
function reasonStockEntrySave(obj) {
    $.ajax({
        type: 'POST',
        url: basePath + "/Inventory/reasonStockEntrySave",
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
    obj.outletId = $('#outletId').val();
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
    var obj = new Object();
    obj.outletId = $('#outletId').val();
    $.ajax({
        type: "POST",
        url: basePath + "/Inventory/getReasonStockEntry",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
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
        obj.forOutletId = $('#forOutletId').val();
        obj.foodId = $('#foodId').val();
        obj.qty = $('#qty').val();
        obj.optMode = $('#optMode').val();
        obj.remarks = $('#reason').val();
        obj.outletId = $('#outletId').val();
        reasonFoodStockEntrySave(obj);
        $('#qty').val("0");
        $('#categoryId').prop('selectedIndex', 0);
        $('#foodId').prop('selectedIndex', 0);
    }
}
function reasonFoodStockEntrySave(obj) {
    $.ajax({
        type: 'POST',
        url: basePath + "/Inventory/reasonFoodStockEntrySave",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (Data) {
            if (obj.optMode === "Update") {
                if (Data.split('|')[1] === "1") {
                    addEditReasonStockEntry()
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
    obj.outletId = $('#outletId').val();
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
    var obj = new Object();
    obj.outletId = $('#outletId').val();
    $.ajax({
        type: "POST",
        url: basePath + "/Inventory/getReasonFoodStockEntry",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindDataTableWithData(0,0,'Reason Lists', UserName, 0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6, 7], [9]);

        }
    });
}

//******************End Category Master************************