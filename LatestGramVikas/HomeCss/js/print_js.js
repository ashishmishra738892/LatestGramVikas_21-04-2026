function print_PDf(DivName) {
    var base_url = window.location.origin;
    var current_url = window.location.href;
    var n = current_url.includes("NM");

    if (n == true) {
        base_url = base_url + '/NM-Udhyog-Bandhu/';
    } else {
        base_url = base_url;
    }

    if (DivName == 'grid_div') {
        var prt_head = "<div style='margin-bottom:15px;background: linear-gradient(to bottom,#478baf 0%,#02486d 100%);text-align: center; color: #FFF; padding: 6px;'> User Access Details </div>";
    } else {
        var prt_head = "";
    }

    var contents = $("#" + DivName).html();
    var frame1 = $('<iframe />');
    frame1[0].name = "frame1";
    frame1.css({ "position": "absolute", "top": "-1000000px" });
    $("body").append(frame1);
    var frameDoc = frame1[0].contentWindow ? frame1[0].contentWindow : frame1[0].contentDocument.document ? frame1[0].contentDocument.document : frame1[0].contentDocument;
    frameDoc.document.open();
    //Create a new HTML document.
    frameDoc.document.write('<html><head><title> Fee Payment Slip </title>');
    frameDoc.document.write('<link href="' + base_url + 'assets/css/print_2.css" rel="stylesheet" type="text/css" />');
    frameDoc.document.write('<link href="' + base_url + 'assets/css/font-awesome.min.css" rel="stylesheet" type="text/css" />');

    frameDoc.document.write('</head><body>');
    //Append the DIV contents.
    frameDoc.document.write(prt_head);
    frameDoc.document.write(contents);
    frameDoc.document.write('</body></html>');
    frameDoc.document.close();
    setTimeout(function () {
        window.frames["frame1"].print();
        frame1.remove();
        window.close();
    }, 300);
}
function print_PDf_new2(DivName, title,subsection) {
    debugger;
    var base_url = window.location.origin;
    var current_url = window.location.href;
    var n = current_url.includes("NM");

    if (n == true) {
        base_url = base_url + '/NM-Udhyog-Bandhu/';
    } else {
        base_url = base_url + '/';
    }

   
   
    var sText = title; // date lead in text

    var now = new Date();
    var date = now.getDate()
    if (date.toString().length == 1) {
        date = '0' + date
    }
    var month = now.getMonth() + 1
    if (month.toString().length == 1) {
        month = '0' + month
    }
    var datetime = date + '/' + month + '/' + now.getFullYear();
    var hour = now.getHours();
    var ampm = hour >= 12 ? 'PM' : 'AM';
    datetime += ' ' + hour + ':' + now.getMinutes() + ':' + now.getSeconds() +'  '+ampm;
   
    sText = sText ;

  
    var prt_head = "<div style='margin-bottom:5px;margin-top:0px;text-align: center;text-decoration:underline; font-weight: bold;'> Nivesh Mitra,Single Window System,Govt. of Uttar Pradesh </div><div style='margin-bottom:1px;margin-top:0px;text-align: center;'> " + sText + " </div> <div class='col-xs-12 col-sm-12 col-md-12 col-lg-12'><div class='col-xs-12 col-sm-6 col-md-6 col-lg-6' style='margin-bottom:1px;margin-top:0px;text-align: center;'>" + subsection + "</div><div class='col-xs-12 col-sm-6 col-md-6 col-lg-6' style='margin-bottom:1px;margin-top:0px;text-align: right;'> " + datetime + " </div></div>";



    var contents = $("#" + DivName).html();
    var frame1 = $('<iframe />');
    frame1[0].name = "frame1";
    frame1.css({ "position": "absolute", "top": "-1000000px" });
    $("body").append(frame1);
    var frameDoc = frame1[0].contentWindow ? frame1[0].contentWindow : frame1[0].contentDocument.document ? frame1[0].contentDocument.document : frame1[0].contentDocument;
    frameDoc.document.open();
    //Create a new HTML document.

   
    frameDoc.document.write('<link href="' + base_url + 'assets/css/print.css" rel="stylesheet" type="text/css" />');
    frameDoc.document.write('<link href="' + base_url + 'assets/css/font-awesome.min.css" rel="stylesheet" type="text/css" />');
   
    //Append the DIV contents.
    frameDoc.document.write(prt_head);
   
    frameDoc.document.write(contents);
    frameDoc.document.write('</body></html>');
  //  frameDoc.document.close();
    setTimeout(function () {
        window.frames["frame1"].print();
        frame1.remove();
       // window.close();
    }, 300);
}
function print_PDf_new(DivName, title) {
    debugger;
    var base_url = window.location.origin;
    var current_url = window.location.href;
    var n = current_url.includes("NM");

    if (n == true) {
        base_url = base_url + '/NM-Udhyog-Bandhu/';
    } else {
        base_url = base_url + '/';
    }

    if (DivName == 'abc1') {
        var prt_head = "<div style='margin-bottom:15px;background: linear-gradient(to bottom,#478baf 0%,#02486d 100%);text-align: center; color: #FFF; padding: 6px;'> User Access Details </div>";
    } else {
        var prt_head = "";
    }

    var sText = title; // date lead in text


    var now = new Date();
    var date = now.getDate()
    if (date.toString().length == 1) {
        date = '0' + date
    }
    var month = now.getMonth() + 1
    if (month.toString().length == 1) {
        month = '0' + month
    }
    var datetime = date + '/' + month + '/' + now.getFullYear();

    datetime += ' ' + now.getHours() + ':' + now.getMinutes() + ':' + now.getSeconds();

    sText = sText + datetime;

    var contents = $("#" + DivName).html();
    var frame1 = $('<iframe />');
    frame1[0].name = "frame1";
    frame1.css({ "position": "absolute", "top": "-1000000px" });
    $("body").append(frame1);
    var frameDoc = frame1[0].contentWindow ? frame1[0].contentWindow : frame1[0].contentDocument.document ? frame1[0].contentDocument.document : frame1[0].contentDocument;
    frameDoc.document.open();
    //Create a new HTML document.

    frameDoc.document.write('<html><head><title> ' + sText + ' </title>');
    frameDoc.document.write('<link href="' + base_url + 'assets/css/print_2.css" rel="stylesheet" type="text/css" />');
    frameDoc.document.write('<link href="' + base_url + 'assets/css/font-awesome.min.css" rel="stylesheet" type="text/css" />');
    frameDoc.document.write('</head><body>');
    //Append the DIV contents.
    frameDoc.document.write(sText);
    frameDoc.document.write(contents);
    frameDoc.document.write('</body></html>');
    frameDoc.document.close();
    setTimeout(function () {
        window.frames["frame1"].print();
        frame1.remove();
        window.close();
    }, 300);
}


function PrintDiv_Pdf() {
    var contents = document.getElementById("print_content").innerHTML;
    var frame1 = document.createElement('iframe');
    frame1.name = "frame1";
    frame1.style.position = "absolute";
    frame1.style.top = "-1000000px";
    document.body.appendChild(frame1);
    var frameDoc = (frame1.contentWindow) ? frame1.contentWindow : (frame1.contentDocument.document) ? frame1.contentDocument.document : frame1.contentDocument;
    frameDoc.document.open();
    frameDoc.document.write('<html><head><title>Registration Slip</title>');
    frameDoc.document.write('</head><body>');
    frameDoc.document.write(contents);
    frameDoc.document.write('</body></html>');
    $('#div_cut').show();
    // document.getElementById(div_cut).style.display = 'none';
    frameDoc.document.close();
    setTimeout(function () {
        window.frames["frame1"].focus();
        window.frames["frame1"].print();
        document.body.removeChild(frame1);
    }, 500);
    return false;   
}

function print_PDf_new3(DivName, title, subsection) {
    debugger;
    var base_url = window.location.origin;
    var current_url = window.location.href;
    var n = current_url.includes("NM");

    if (n == true) {
        base_url = base_url + '/NM-Udhyog-Bandhu/';
    } else {
        base_url = base_url + '/';
    }



    var sText = title; // date lead in text

    var now = new Date();
    var date = now.getDate()
    if (date.toString().length == 1) {
        date = '0' + date
    }
    var month = now.getMonth() + 1
    if (month.toString().length == 1) {
        month = '0' + month
    }
    var datetime = date + '/' + month + '/' + now.getFullYear();
    var hour = now.getHours();
    var ampm = hour >= 12 ? 'PM' : 'AM';
    datetime += ' ' + hour + ':' + now.getMinutes() + ':' + now.getSeconds() + '  ' + ampm;

    sText = sText;


    var prt_head = "<div style='margin-bottom:5px;margin-top:0px;text-align: center;text-decoration:underline; font-weight: bold;'> Nivesh Mitra,Single Window System,Govt. of Uttar Pradesh </div><div style='margin-bottom:1px;margin-top:0px;text-align: center;'> " + sText + " </div> <div class='col-xs-12 col-sm-12 col-md-12 col-lg-12'><div class='col-xs-12 col-sm-6 col-md-6 col-lg-6' style='margin-bottom:1px;margin-top:0px;text-align: center;'>" + subsection + "</div><div class='col-xs-12 col-sm-6 col-md-6 col-lg-6' style='margin-bottom:1px;margin-top:0px;text-align: right;'> " + datetime + " </div></div>";



    var contents = $("#" + DivName).html();
    var frame1 = $('<iframe />');
    frame1[0].name = "frame1";
    frame1.css({ "position": "absolute", "top": "-1000000px" });
    $("body").append(frame1);
    var frameDoc = frame1[0].contentWindow ? frame1[0].contentWindow : frame1[0].contentDocument.document ? frame1[0].contentDocument.document : frame1[0].contentDocument;
    frameDoc.document.open();
    //Create a new HTML document.


    frameDoc.document.write('<link href="' + base_url + 'assets/css/print_view.css" rel="stylesheet" type="text/css" />');
    frameDoc.document.write('<link href="' + base_url + 'assets/css/font-awesome.min.css" rel="stylesheet" type="text/css" />');

    //Append the DIV contents.
    frameDoc.document.write(prt_head);

    frameDoc.document.write(contents);
    frameDoc.document.write('</body></html>');
    //  frameDoc.document.close();
    setTimeout(function () {
        window.frames["frame1"].print();
        frame1.remove();
        // window.close();
    }, 300);
}


