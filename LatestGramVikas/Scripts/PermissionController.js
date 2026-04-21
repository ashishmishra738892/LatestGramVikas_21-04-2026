var basePath = $('#hfBasePath').val();
var fullDate = new Date();
var UserName = 'Exported By-' + $('#UserName').html() + ' On ' + fullDate;



//******************Start Role Master**********************

function addEditRole() {
    //Ajax call here
    if (validateForm(['roleName'], [], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.roleName = $('#roleName').val();
        obj.optMode = $('#optMode').val();
        obj.roleId = $('#roleId').val();
        obj.circleId = $('#circleId').val();
        obj.outletId = $('#outletId').val();
        roleMasterSave(obj);
        $('#roleName').val('');
        $('#roleId').val(-1);
        $('#optMode').val('Insert');
        $('#roleName').focus();
    }
}
function roleMasterSave(obj) {
    $.ajax({
        type: 'POST',
        url: basePath + "/permission/roleMasterSave",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (Data) {
            if (obj.optMode === "Update") {
                if (Data.split('|')[1] === "1") {
                    showMessage(Data);
                    getRole();
                }
                else {
                    showMessage(Data);

                }
            }
            else if (obj.optMode === "Delete") {
                getRole();
                swal(Data.split('|')[0]);
            }
            else {
                showMessage(Data);
               
                $('#reset').click();
                getRole();
            }


        },
        error: function (err) {
            showMessage(err.message + "|3");
        }
    });
}
function deleteRole(id) {
    var obj = new Object();
    obj.optMode = "Delete";
    obj.roleId = id;
    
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
                roleMasterSave(obj);

            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });


}
function getRole() {
    var obj = {};
    obj.outletId = $('#outletId').val();
    $.ajax({
        type: "POST",
        url: basePath + "/permission/getRole",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindDataTableWithData(300,0,0, 0, 'Role', UserName, 0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [14]);

        }
    });
}

function bindRole(id, defaultSelectionValues) {
    defaultSelectionValues = typeof defaultSelectionValues !== 'undefined' ? defaultSelectionValues : '';
    if (defaultSelectionValues == -1 || defaultSelectionValues == 0 || defaultSelectionValues == '-1' || defaultSelectionValues == '') {
        defaultSelectionValues = '-1';
    }
    var obj = new Object();
    obj.optMode = "bindRole";
    $.ajax({
        type: 'POST',
        url: basePath + '/DropdownBinder/fillDropdown',
        async: false,
        contentType: "application/json; charset=utf-8",
        data: "{'obj':" + JSON.stringify(obj) + "}",
        success: function (Data) {
            var ddl = $('#' + id);
            ddl.empty();
            ddl.append($('<option/>', {
                value: "-1",
                text: "Roles"
            }));


            $.each(Data, function (index, rowData) {
                ddl.append($('<option/>', {
                    value: rowData.id,
                    text: rowData.value
                }));
            });
            ddl.val(defaultSelectionValues);
        },
        error: function (errorData) {
            console.log(errorData);
        }
    });

}

function bindRolebyOutletId(id, outletId, defaultSelectionValues) {
    defaultSelectionValues = typeof defaultSelectionValues !== 'undefined' ? defaultSelectionValues : '';
    if (defaultSelectionValues == -1 || defaultSelectionValues == 0 || defaultSelectionValues == '-1' || defaultSelectionValues == '') {
        defaultSelectionValues = '-1';
    }
    var obj = new Object();
    obj.optMode = "bindRole";
    obj.outletId = outletId;
    $.ajax({
        type: 'POST',
        url: basePath + '/DropdownBinder/fillDropdown',
        async: false,
        contentType: "application/json; charset=utf-8",
        data: "{'obj':" + JSON.stringify(obj) + "}",
        success: function (Data) {
            var ddl = $('#' + id);
            ddl.empty();


            $.each(Data, function (index, rowData) {
                ddl.append($('<option/>', {
                    value: rowData.id,
                    text: rowData.value
                }));
            });
            ddl.val(1);
        },
        error: function (errorData) {
            console.log(errorData);
        }
    });

}


//******************End Role Master************************

//*****************Start Page Master**********************

function addEditPermission() {
    //Ajax call here
    if (validateForm(['permission'], [], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.permission = $('#permission').val();
        obj.optMode = $('#optMode').val();
        obj.id = $('#id').val();
        
        permissionMasterSave(obj);
        $('#permission').val('');
        $('#id').val(-1);
        $('#optMode').val('Insert');
        $('#permission').focus();
    }
}
function permissionMasterSave(obj) {
    $.ajax({
        type: 'POST',
        url: basePath +"/permission/permissionMasterSave",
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
                getPermission();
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
function deletePermission(id) {
    var obj = new Object();
    obj.optMode = "Delete";
    obj.id = id;
    obj.outletId = $('#outletId').val();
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
                    permissionMasterSave(obj);
                    
                } else {
                    swal("Cancelled", "Your have cancelled :)", "error");
                }
            });
        
    
} 
function getPermission() {
    var obj = {};
    obj.outletId = $('#outletId').val();   
    $.ajax({
        type: "POST",
        url: basePath +"/Permission/getPermission",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindDataTableWithData(300,0,0, 0,'Permission',UserName,0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1,2,3,4,5,6,7,8,9,10,11,12,13], [14]);

        }
    });
}
function bindPages(id, defaultSelectionValues) {
    defaultSelectionValues = typeof defaultSelectionValues !== 'undefined' ? defaultSelectionValues : '';
    if (defaultSelectionValues == -1 || defaultSelectionValues == 0 || defaultSelectionValues == '-1' || defaultSelectionValues == '') {
        defaultSelectionValues = '-1';
    }
    var obj = new Object();
    obj.optMode = "bindPages";
    $.ajax({
        type: 'POST',
        url: basePath + '/DropdownBinder/fillDropdown',
        async: false,
        contentType: "application/json; charset=utf-8",
        data: "{'obj':" + JSON.stringify(obj) + "}",
        success: function (Data) {
            var ddl = $('#' + id);
            ddl.empty();
            ddl.append($('<option/>', {
                value: "-1",
                text: "Pages"
            }));

            $.each(Data, function (index, rowData) {
                ddl.append($('<option/>', {
                    value: rowData.id,
                    text: rowData.value
                }));
            });
            ddl.val(defaultSelectionValues);
        },
        error: function (errorData) {
            console.log(errorData);
        }
    });

}



//******************End Page Master************************

//******************Start Role wise Permission Master**********************

function addEditRolePermission() {
    //Ajax call here
    if (validateForm([], ['roleId','permissionId'], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.permissionId = $('#permissionId').val();
        obj.optMode = $('#optMode').val();
        obj.roleId = $('#roleId').val();        
        rolePermissionMasterSave(obj);
       // $('#roleId').val(-1);
        $('#permissionId').val(-1);
        $('#optMode').val('Insert');
        $('#permissionId').focus();
    }
}
function rolePermissionMasterSave(obj) {
    $.ajax({
        type: 'POST',
        url: basePath + "/permission/rolePermissionMasterSave",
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
                getRolePermission();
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
function deleteRolePermission(ids) {
    var obj = new Object();
    obj.optMode = "Delete";
    
    obj.roleId = ids.toString().split('-')[0];
    obj.permissionId = ids.toString().split('-')[1];;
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
                rolePermissionMasterSave(obj);

            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });


}
function getRolePermission() {
    var obj = {};
    obj.outletId = $('#outletId').val();
    $.ajax({
        type: "POST",
        url: basePath + "/permission/getRolePermission",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindDataTableWithData(300,0,0, 0, 'Role Permission', UserName, 0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [14]);

        }
    });
}

//******************End Role wise Permission Master************************

//******************Start User Master**********************

function addEditPlan() {
    //Ajax call here
    if (validateForm(['planName'], [], [], [], [], [], [], [], [], [], [], [])) {
        var obj = new Object();
        obj.planName = $('#planName').val();
        obj.optMode = $('#optMode').val();
        obj.planId = $('#planId').val();
        obj.outletId = $('#outletId').val();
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
                planMasterSave(obj);

            } else {
                swal("Cancelled", "Your have cancelled :)", "error");
            }
        });


}
function getPlan() {
    var obj = {};
    obj.outletId = $('#outletId').val();
    $.ajax({
        type: "POST",
        url: basePath + "/master/getPlan",
        contentType: 'application/json; charset=utf-8',
        data: "{'obj':" + JSON.stringify(obj) + "}",
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindDataTableWithData(300,0,0, 0, 'Category', UserName, 0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [14]);

        }
    });
}

//******************Start User Master**********************




function getRestaurentDetail() {
    $.ajax({
        type: "GET",
        url: basePath + "/Permission/getRestaurentDetail",
        contentType: 'application/html; charset=utf-8',
        async: false,
        success: function (dataset) {
            var arOfcolumnProperties = [];
            bindDataTableWithData(300,0,2, 0, 'Outlets', UserName, 0, dataset, 'demo', 'simpledatatable', arOfcolumnProperties, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20], [21]);


        }
    });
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











