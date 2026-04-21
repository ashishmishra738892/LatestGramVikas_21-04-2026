$(document).ready(function () {

    $('.back_date_show_function').datepicker({
        autoclose: true,
        endDate: new Date(),
        format: 'dd/mm/yyyy'
    });

    $('.back_date_One_show_function').datepicker({
        autoclose: true,
        endDate: 'yesterday',

        format: 'dd/mm/yyyy'
    });
    $('#ContentPlaceHolder1_txt_DOB').datepicker({
        autoclose: true,
        format: 'dd/mm/yyyy',
        endDate: new Date(),
    });


    // Age Calculator 
    $('.date_of_birth').trigger('focus');
    $('.date_of_birth').datepicker("hide");
    $("html, body").animate({ scrollTop: 0 }, "fast");

    $(".nave-tabs > .col-md-4 > .nav-item > .nav-link").click(function () {
        $(".nave-tabs > .col-md-4").each(function (index) {
            $(this).find(".nav-item").removeClass("active");
        });
        $(this).parents(".nav-item").addClass("active");
    });

    // Error Model Message
    $('#Error_close').click(function () {
        $('#ErrorBox').css("right", "-420px");
    });

    $('div.inner').hover(
       function () {
           var icons_html = "";
           icons_html = "<i class='fa fa-camera mediun' aria-hidden='true'></i>";
           $(this).find("#ContentPlaceHolder1_profile_edit").html(icons_html);
       },
       function () {
           var icons_html = "";
           $(this).find("#ContentPlaceHolder1_profile_edit").html(icons_html);
       }
    );

    $('div.inner2').hover(
       function () {
           var icons_html = "";
           icons_html = "<i class='fa fa-trash-o mediun' aria-hidden='true'></i>";
           $("#preview_image_icon").html(icons_html);
       },
       function () {
           var icons_html = "";
           $("#preview_image_icon").html(icons_html);
       }
    );


    $('#ContentPlaceHolder1_profile_edit').click(function () {
        $('#Profile_edit_Modal').modal('show');
    });

    $('.file_browse').click(function () {
        $('#ContentPlaceHolder1_FileUpload1').trigger('click');
    });

    $("#ContentPlaceHolder1_FileUpload1").change(function () {
        if (typeof (FileReader) != "undefined") {
            var dvPreview = $("#preview_image");
            $(dvPreview).parent().find(".preview_pofile_image").show();
            $(dvPreview).addClass("preview_pofile_image").fadeIn("slow");
            dvPreview.html("");
            var regex = /^([a-zA-Z0-9\s_\\.\-:])+(.jpg|.jpeg|.gif|.png|.bmp)$/;

            $($(this)[0].files).each(function () {
                var file = $(this);
                if (regex.test(file[0].name.toLowerCase())) {
                    var reader = new FileReader();
                    reader.onload = function (e) {
                        var img = $("<img />");
                        img.attr("id", "uploadCrop");
                        img.attr("src", e.target.result);
                        dvPreview.append(img);
                        $('#upload_crop').parent("div").show();
                        $uploadCrop = $('#uploadCrop').croppie({
                            enableExif: true,
                            viewport: {
                                width: 150,
                                height: 150,
                                type: 'circle'
                            },
                            boundary: {
                                width: 350,
                                height: 350
                            },
                            quality: 1
                        });
                    }
                    reader.readAsDataURL(file[0]);
                } else {
                    alert(file[0].name + " is not a valid image file.");
                    dvPreview.html("");
                    return false;
                }
            });
        } else {
            alert("This browser does not support HTML5 FileReader.");
        }
    });

    //  Error Model Message
    $('#TriggerModel').click(function () {
        $('#LegendModal').modal('show');
    });


    $('#upload_crop').on('click', function (ev) {
        $uploadCrop.croppie('result', {
            type: 'canvas',
            size: 'viewport'
        }).then(function (resp) {
            popupResult({
                src: resp,
            });
        });
    });

    ShowActiveMenu();
});

function popupResult(result) {
    $('#upload_crop').parent("div").hide();
    var html;
    if (result.html) {
        html = result.html;
    }
    if (result.src) {
        html = '<img class="img-thumbnail img-circle" src="' + result.src + '" />';
        $("#ContentPlaceHolder1_txt_img_data").val(result.src);
        // PageMethods.GetCrop_Image_Details(result.src, Crop_Img_Success);
    }
    setTimeout(function () {
        $('#preview_image').html(html);
    }, 1);
}

//function Crop_Img_Success(response, userContext, methodName) {
//    alert(response);
//}


// Helper function that formats the file sizes
function formatFileSize(bytes) {
    if (typeof bytes !== 'number') {
        return '';
    }

    if (bytes >= 1000000000) {
        return (bytes / 1000000000).toFixed(2) + ' GB';
    }

    if (bytes >= 1000000) {
        return (bytes / 1000000).toFixed(2) + ' MB';
    }

    return (bytes / 1000).toFixed(2) + ' KB';
}


function ShowActiveMenu() {
    var url = window.location.href;
    if (url.indexOf("nmmasters") !== -1) {
        if (url.indexOf("?") !== -1) {
            var New_Url_Arr = [];
            var New_Url_Arr = url.split("?");
            var StrArr = [];
            StrArr = New_Url_Arr[0].split("/");
        } else {
            var StrArr = [];
            StrArr = url.split("/");
        }

        var StrNewArr = [];
        StrNewArr = StrArr[parseInt(StrArr.length - 1)].split(".");
        var Page_id = StrNewArr[0];
        if (Page_id != "") {
            $("#" + Page_id).css({ 'color': 'navy', 'background': '#f4f4f5'});
            // $('#' + Page_id).attr({ 'color': 'navy', 'background': '#f4f4f5', 'border-left': '2px solid #444444' });
            $('#' + Page_id).parent("li").addClass("active");
            $('#' + Page_id).parents(".treeview-menu").css({ 'display': 'block' });
            $('#' + Page_id).parents(".treeview").addClass("menu-open");
        }
    }
}



function ShowErrorBox(msg) {
    $('.ErrorMsg').html(msg);
    $('.popup').css("right", "20px");
    return false;
}

function ChangeTab(dive_id, Tab_id, msg) {
    $("#" + dive_id + " a[href='#" + Tab_id + "']").tab('show');
    if (msg != '') {
        ShowErrorBox(msg);
    }
}

function RefreshCaptcha() {
    var img = document.getElementById("ContentPlaceHolder1_userControlCaptcha_ImgCaptcha");
    img.src = "Captcha.ashx?query=" + Math.random();
    var txtbx = document.getElementById("<%=txtInput.ClientID%>");
    $(txtbx).focus();
}

function RefreshCaptcha_Home1(data_id) {
    var img = document.getElementById(data_id);
    img.src = window.location.origin + "/Captcha.ashx?query=" + Math.random();
    var txtbx = document.getElementById("<%=txtInput.ClientID%>");
    $(txtbx).focus();
}

function RefreshCaptcha_Home(data_id) {
    var Current_url = window.location.href;
    var img = document.getElementById(data_id);
   // var n = Current_url.indexOF("NM-Udhyog-Bandhu");
    if (Current_url.indexOf("NM-Udhyog-Bandhu") !== -1) {
        img.src = window.location.origin + "/NM-Udhyog-Bandhu/Captcha.ashx?query=" + Math.random();
    } else {
        img.src = window.location.origin + "/Captcha.ashx?query=" + Math.random();
    }
    var txtbx = document.getElementById("<%=txtInput.ClientID%>");
    $(txtbx).focus();
}

function RefreshCaptcha_hi() {
    var img = document.getElementById("img1");
    img.src = "../Captcha/Captcha.ashx?query=" + Math.random();
    var txtbx = document.getElementById("<%=txtInput.ClientID%>");
    $(txtbx).focus();
}

function show_date(data_id) {
    $("#" + data_id).datepicker({
        autoclose: true,
        format: 'dd/mm/yyyy'
    });
}

function trigger_File(file_div_id) {
    $('#' + file_div_id).trigger('click');
    Preview_Encloser(file_div_id);
}

function populateModel() {
    var dvPreview = $("#preview_image");
    dvPreview.append("");
    $(dvPreview).hide();
    $('#Profile_edit_Modal').modal('show');
}
function populateModel_Director() {
    var dvPreview = $("#preview_image_D");
    dvPreview.append("");
    $(dvPreview).hide();
    $('#Profile_edit_Modal_Director').modal('show');
}

function pageLoad() {
    // From Datepicker
    $(".expected_date_commencement").datepicker({
        defaultDate: "+1d",
        startDate: new Date(),
        changeMonth: false,
        numberOfMonths: 1,
    }).on('hide', function (e) {
        $('.expected_date_commercial').data("datepicker").setStartDate($('.expected_date_commencement').val());
    });


    // Age Calculator 
    $(".date_of_birth").datepicker({
        autoclose: true,
        endDate: new Date(),
        format: 'dd/mm/yyyy',
    }).on('hide', function (e) {
         
        //var birthDate = $(this).datepicker('getDate');
        var To_date = new Date();
        var From_date = new Date($(this).datepicker('getDate'));
        var diff_date = To_date - From_date;
        var years = Math.floor(diff_date / 31536000000);
        var months = Math.floor((diff_date % 31536000000) / 2628000000);
        var days = Math.floor(((diff_date % 31536000000) % 2628000000) / 86400000);
        var dob = years + " year(s) " + months + " month(s) " + days + " and day(s)";

        if ($('#ContentPlaceHolder1_txt_DOB1').val() != "") {
            if (getCookie("dob") == null) {
                document.cookie = "dob=" + dob;
            }
            else { document.cookie = "dob=" + dob; }
            $("#ContentPlaceHolder1_txt_label").val(getCookie("dob"));
            $("#ContentPlaceHolder1_lblAge").html(getCookie("dob"));
        }

    });

    // To Datepicker
    $(".expected_date_commercial").datepicker({
        defaultDate: "+1w",
        changeMonth: false,
        numberOfMonths: 1,
    });

    $('.date_show_function').datepicker({
        autoclose: true,
        format: 'dd/mm/yyyy'
    });

    try {
        var progressPopup = getProgressPopUp();
        if (progressPopup != null) {
            progressPopup.style.display = 'none';
        }
        var sm;
        try {
            sm = Sys.WebForms.PageRequestManager.getInstance();
        }
        catch (E) { }
        if (sm != null) {
            if (!sm.get_isInAsyncPostBack()) {
                sm.add_beginRequest(onBeginRequest);
                sm.add_endRequest(onRequestDone);
            }
        }
    }
    catch (E) { }
}

function Custom_Validate() {
    Radio_list_Valiadtion();
}

function Radio_list_Valiadtion() {
    var rb = document.getElementById("<%=radio_weights.ClientID%>");
    var radio = rb.getElementsByTagName("input");
    var isChecked = false;
    for (var i = 0; i < radio.length; i++) {
        if (radio[i].checked) {
            isChecked = true;
            break;
        }
    }
    if (!isChecked) {
        ShowErrorBox("Please select an option!")
    }
    return isChecked;
}

function Preview_Encloser(file_div_id) {
    debugger;
    clearFile(file_div_id);
    $("#" + file_div_id).change(function () {
        if (typeof (FileReader) != "undefined") {
            var dvPreview = $("#preview_image");
            $(dvPreview).parent().find(".preview_pofile_image").show();
            $(dvPreview).addClass("preview_pofile_image").fadeIn("slow");
            dvPreview.html("");
            var regex = /^([a-zA-Z0-9\s_\\.\-:])+(.jpg|.jpeg|.gif|.png|.bmp|.pdf|.doc|.docx|)$/;
            $($(this)[0].files).each(function () {
                var file = $(this);
                if (regex.test(file[0].name.toLowerCase())) {
                    var reader = new FileReader();
                    reader.onload = function (e) {
                        var Div1 = $("<div />");
                        Div1.addClass("col-md-5");
                        Div1.attr("style", "padding-left:0px;padding-right:0px;padding-top: 30px;");
                        Div1.append("<span>" + file[0].name.toLowerCase() + "</span>");

                        var Div2 = $("<div />");
                        var Div_2_progess = $("<div />");
                        Div_2_progess.addClass("my-progress-bar");
                        Div2.append(Div_2_progess);

                        Div2.addClass("col-md-2");
                        Div2.attr("style", "padding-left:0px;padding-right:0px;");

                        var Div3 = $("<div />");
                        Div3.addClass("col-md-5");

                        Div3.attr("style", "padding-left:0px;padding-right:0px;padding-top: 30px;");
                        Div3.append("<span>" + formatFileSize(file[0].size) + "</span>");

                        dvPreview.append(Div1);
                        dvPreview.append(Div2);
                        dvPreview.append(Div3);
                        Circle_Progess_Bar();
                    }
                    reader.readAsDataURL(file[0]);
                } else {
                    alert(file[0].name + " is not a valid image file.");
                    dvPreview.html("");
                    return false;
                }
            });
        } else {
            alert("This browser does not support HTML5 FileReader.");
        }
        //clearFile(file_div_id);
    });


}

function Circle_Progess_Bar() {
    $(".my-progress-bar").circularProgress({
        line_width: 6,
        color: "green",
        starting_position: 0, // 12.00 o' clock position, 25 stands for 3.00 o'clock (clock-wise)
        percent: 0, // percent starts from
        percentage: true,
        height: "80px",
        width: "80px",
    }).circularProgress('animate', 100, 2000);
}

function clearFile(file_div_id) {
    var input = $("#" + file_div_id);
    input = input.val('').clone(true);
};

function clearPreview() {
    var dvPreview = $("#preview_image");
    $(dvPreview).fadeOut("slow");
}

function Load_Page(url) {
    var LoadDiv1 = $("<div />");
    LoadDiv1.load(url + " #Load_View_1");
    //LoadDiv1.addClass("style", "margin-top:15px;margin-bottom:15px;display:block;");
    var LoadDiv2 = $("<div />");
    LoadDiv2.load(url + " #Load_View_2");
    //$("#Load_View_1").add("style", "margin-top:15px;margin-bottom:15px;display:block;");
    $("#ContentPlaceHolder1_div1").append(LoadDiv1);
    $("#ContentPlaceHolder1_div1").append(LoadDiv2);
    setTimeout(Disable_Control, 1000);
}

function Disable_Control() {
    $('#Load_View_1 textarea').attr('readonly', 'readonly');
    $('#Load_View_1 select').prop("disabled", true);
    $('#Load_View_1 input[type="text"]').attr('readonly', 'readonly');
    $('#Load_View_1 input[type="checkbox"]').attr('disabled', true);

    $("#ContentPlaceHolder1_gvEncloserure").each(function (index) {
        $(this).find(".ent_file_upload").parent("td").hide();
        $(this).find(".delete_icon").parent("td").hide();
        $(this).find(".grid_check_status").parent("span").parent("td").hide();
        $(this).find(".grid_cross_status").parent("span").parent("td").hide();
    });
}

function Load_Page_2(url) {
    var LoadDiv1 = $("<div />");
    LoadDiv1.load(url + " #Load_View_1");
}

function openFeeModel(data_id) {
    $('#' + data_id).modal('show');
}

function GetAge(birthDate) {
    return age;
}

function CalculateDiff() {
    if ($("#FromDate").val() != "" && $("#ToDate").val() != "") {
        var From_date = new Date($("#FromDate").val());
        var To_date = new Date($("#ToDate").val());
        var diff_date = To_date - From_date;

        var years = Math.floor(diff_date / 31536000000);
        var months = Math.floor((diff_date % 31536000000) / 2628000000);
        var days = Math.floor(((diff_date % 31536000000) % 2628000000) / 86400000);
        $("#Result").html(years + " year(s) " + months + " month(s) " + days + " and day(s)");
        //alert( years+" year(s) "+months+" month(s) "+days+" and day(s)");
    }
    else {
        alert("Please select dates");
        return false;
    }
}

function Modal_Box(Form_type, unit_id, Dept_Id, Services_Id, status_id) {
    $('#ContentPlaceHolder1_lbl_Unit_IdTool').html(unit_id);
    $('#ContentPlaceHolder1_lbl_Ser_IdTool').html(Services_Id);
    PageMethods.Fill_Modal_Grid(Form_type, unit_id, Dept_Id, Services_Id, status_id, Modal_Success);
}


function Modal_Success(response, userContext, methodName) {
    var str_data = "";
    str_data = '<tr><th class="col-md-1" scope="col">Sr.No.</th><th class="col-md-3" scope="col"> Status Name <br /> Status Change Date</th><th class="col-md-1"> Fee Details </th><th class="col-md-1"> Amount </th> <th class="col-md-1"> Status </th><th class="col-md-2"> Trans ID  Trans Date </th><th class="col-md-3"> Remarks </th></tr>'
    
    if (response == 'false') {
        var $tr = $("<tr />");
        $tr.html("");
        $tr.attr("align", "center");
        $tr.attr("style", "font-size:Medium;");
        $tr.append("<td colspan='7'> There is no record </td>");
        str_data += '<tr align="center" style="font-size:Medium;">';
        str_data += $tr.html();
        str_data += '</tr>';
        $('#gv_Modal_Service > tbody').html(str_data);

    } else {
        $tr
        var Modal_data = response.substring(1, response.length - 1);
        var Modal_data_json = JSON.parse(Modal_data);
        $.each(Modal_data_json, function (i, item) {
            var $tr = $("<tr />");
            $tr.html("");
            $tr.append("<td class='col-md-1'> " + (i + 1) + "</td>");
            $tr.append("<td class='col-md-3'> " + item['Status_name'] + " <br /> " + item['Entry_Date'] + "</td>");
            $tr.append("<td class='col-md-1'> </td>");
            $tr.append("<td class='col-md-1'> " + item['Fee_Amount'] + "</td>");
            $tr.append("<td class='col-md-1'> </td>");
            $tr.append("<td class='col-md-2'> " + item['Transaction_ID'] + " <br /> " + item['Transaction_Date'] + " </td>");
            $tr.append("<td class='col-md-3'> " + item['Remarks'] + "</td>");
            str_data += '<tr align="center">';
            str_data += $tr.html();
            str_data += '</tr>';
            $('#gv_Modal_Service > tbody').html(str_data);
            $('#ContentPlaceHolder1_lbl_dpt_Name').html(item['Dept_Name']);
            $('#ContentPlaceHolder1_lbl_Service_Name').html(item['Service_Name']);
        });
    }
    $('#Modal_Box_data').modal('show');
}


function onReady(callback) {
    var intervalID = window.setInterval(checkReady, 1000);
    function checkReady() {
        if (document.getElementsByTagName('body')[0] !== undefined) {
            window.clearInterval(intervalID);
            callback.call(this);
        }
    }
}

function show(id, value) {
    if (value == true) {
        $('#' + id).show();
    } else {
        $('#' + id).hide();
    }
}

onReady(function () {
    show('page', true);
    show('loader', false);
});








function getCookie(Name) {
    var re = new RegExp(Name + "=[^;]+", "i"); //construct RE to search for target name/value pair
    if (document.cookie.match(re)) //if cookie found
        return document.cookie.match(re)[0].split("=")[1] //return its value
    return null
}







function Modal_Box(unit_id, Dept_Id, Services_Id, Request_ID) {
    debugger;
    $('#ContentPlaceHolder1_lbl_Unit_IdTool').html(unit_id);
    $('#ContentPlaceHolder1_lbl_Ser_IdTool').html(Services_Id);
    PageMethods.Fill_Modal_Grid(unit_id, Dept_Id, Services_Id, Request_ID, Modal_Success);
}

function Modal_Success(response, userContext, methodName) {
    debugger;
    var str_data = "";
    str_data = '<tr style="background-color:#3c8dbc;color: #fff;"><th class="col-md-1" scope="col">Sr.No.</th><th class="col-md-3" scope="col"> Status Name <br /> Status Change Date</th><th class="col-md-3"> Remarks </th><th title="Amount&#13;Transaction Status&#13;Transaction ID&#13;Transaction Date" class="col-md-5"> Fee Details <br/>[Amount : Trans Status : Trans ID : Trans Date : PaymentID] </th></tr>'
    if (response == 'false') {
        var $tr = $("<tr />");
        $tr.html("");
        //$tr.attr("align", "center");
        $tr.attr("style", "font-size:Medium;");
        $tr.append("<td colspan='7'> There is no record </td>");
        str_data += '<tr align="center" style="font-size:small;">';
        str_data += $tr.html();
        str_data += '</tr>';
        $('#gv_Modal_Service > tbody').html(str_data);

    } else {
        var Modal_dataSTATHIS = response.substring(1, response.length - 1);
        var Modal_data_jsonSTATHIS = JSON.parse(Modal_dataSTATHIS);
        $.each(Modal_data_jsonSTATHIS, function (i, item) {
            var $tr = $("<tr />");
            $tr.html("");
            
            $tr.append("<td class='col-md-1' style='font-size:small;'> " + (i + 1) + "</td>");
            $tr.append("<td class='col-md-3' style='font-size:small;'> " + item['Status_name'] + " <br /> " + item['Entry_Date'] + "</td>");
            $tr.append("<td class='col-md-3' style='font-size:small;'> " + item['Remarks'] + "</td>");
            if (item['Fee_Amount'] == '') {
                $tr.append("<td class='col-md-5' style='font-size:small;'> </td>");
            } else {
                $tr.append("<td class='col-md-5' style='font-size:small;'> " + item['Fee_Amount'] + "   :   " + item['Fee_Status'] + " <br />" + item['Transaction_ID'] + "   :   " + item['Transaction_Date'] + " " + item['Payment_ID'] + " </td>");
            }
            str_data += '<tr>';
            str_data += $tr.html();
            str_data += '</tr>';
            $('#gv_Modal_Service > tbody').html(str_data);
            $('#ContentPlaceHolder1_lbl_dpt_Name').html(item['Dept_Name']);
            $('#ContentPlaceHolder1_lbl_Service_Name').html(item['Service_Name']);
        });
    }
    $('#Modal_Box_data').modal('show');
}



function Modal_Service_Modal_Box(unit_id, Payment_Id) {
    $('#ContentPlaceHolder1_lbl_Unit_IdTool').html(unit_id);
    PageMethods.Fill_Service_Modal(unit_id, Payment_Id, Service_Modal_Success);
}


function Service_Modal_Success(response, userContext, methodName) {
    debugger;
    var str_data = "";
    str_data = '<tr style="background-color:#3c8dbc;color: #fff;"><th class="col-md-2" scope="col">Sr.No.</th><th class="col-md-7" scope="col"> Service Name</th></tr>'
  
    if (response == 'false') {
        var $tr = $("<tr />");
        $tr.html("");
        //$tr.attr("align", "center");<th class="col-md-3" scope="col"> Service Id</th>
        $tr.attr("style", "font-size:Medium;");
        $tr.append("<td colspan='7'> There is no record </td>");
        str_data += '<tr align="center" style="font-size:small;">';
        str_data += $tr.html();
        str_data += '</tr>';
        $('#gv_Modal_data_div > tbody').html(str_data);

    } else {
        $tr
        var Modal_dataDoubleVer = response.substring(1, response.length - 1);
        var Modal_data_jsonDoubleVer = JSON.parse(Modal_dataDoubleVer);
        $.each(Modal_data_jsonDoubleVer, function (i, item) {
            var $tr = $("<tr />");
            $tr.html("");
            $tr.append("<td class='col-md-2'> " + (i + 1) + "</td>");
            //$tr.append("<td class='col-md-3'> " + item['Service_id'] + "</td>");
            $tr.append("<td colspan='2' class='col-md-7'> " + item['Service_Name_En'] + "</td>");
            str_data += '<tr>';
            str_data += $tr.html();
            str_data += '</tr>';
            $('#gv_Modal_data_Service > tbody').html(str_data);
        });
    }
    $('#Modal_Box_data').modal('show');
}
 