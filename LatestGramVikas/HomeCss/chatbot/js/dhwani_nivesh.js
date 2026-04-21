cdata={"vaname":"Nivesh Mitra","seccode":"07c6c3fa-e78c-4f54-93ab-5778b82fc632"};
var temptext="";
let speech = new SpeechSynthesisUtterance();
speech.lang = "hi"; 
let voices = []; 
var t = document.createElement('div');
//t.innerHTML = '<div class="dw-open-button" id="dw-open-button" onclick="openChat()"><img src="assets/face.gif" style="width:100%;height:auto;border-radius:999px"></div><div class="dw-msg-area" id="dw-msg-area" style="display:none"><form id="dhwani_bot_form" onsubmit="return sendMessage()" class="dw-form-container" enctype="application/x-www-form-urlencoded"><div class="dw-msg-head"><div class="main_heading"><button type="button" id="close" onclick="closeChat()" class="close_button">X</button><div class="logo"><img src="assets/face.gif" style="float: left;width:40px;height:40px"></div><div class="m_heading">'+cdata.vaname+'</div><div class="sub_heading">Virtual Assistant </div></div><div class="dw-msg-subhead"><div class="dropdown"><button type="button" id="list_menu" class="font_button"><img id="list_menu" src="./assets/list.svg"></button><div class="dropdown-content"><a href="#" onclick="chatmenu(1)">Minimize</a><a href="#" onclick="chatmenu(2)">Clear Chat</a><a href="#" onclick="chatmenu(3)">Save Chat</a><a href="#" onclick="chatmenu(4)">Exit</a></div></div><div class="font_button_cont"><button type="button" id="increaseFont" class="font_button"><img width="16px" id="Aplus_image" src="./assets/Aplus.jpg"></button><button type="button" id="resetFont" class="font_button"><img width="16px" id="resetFont_image" src="./assets/A.jpg"></button><button type="button" id="decreaseFont" class="font_button"><img width="16px" id="decreaseFont_image" src="./assets/Aminus.jpg"></button><button type="button" id="speaker" class="font_button" onclick="toggle_button()"><img id="sound_image" src="./assets/volume-mute-fill.svg"></button></div></div></div><div id="dhwani_bot_div"><table id="dhwani_message_tbl" class="table" cellspacing="0" cellpadding="0"><div id="dw-spinner"></div><tbody id="dhwani_message_body"></tbody></table></div><input type="text" class="dw-textarea" autocomplete="off" placeholder="Type your message here.." id="msg" name="msg" required><button type="button" class="mic_button" name="mic" id="mic"><img id="mic_image" src="assets/mic-mute-fill.svg"></button><div class="poweredText">Powered By Dhwani - Chatbot as a Service (NIC UP)</div></form></div>';
//t.innerHTML ='<div class="dw-open-buttonH">Ask Me !</div><div class="dw-open-button" id="dw-open-button" onclick="openChat()"><img src="assets/face.gif" style="width:100%;height:auto;border-radius:999px"></div><div class="dw-msg-area" id="dw-msg-area" style="display:none"><div class="dw-msg-head"><div class="main_heading"><button type="button" id="close" onclick="closeChat()" class="close_button">X</button><div class="dhwanic_logo"><img src="assets/face.png" style="float:left;width:60px;height:60px;padding-top: 2px;padding-left: 2px;"></div><div class="m_heading">'+cdata.vaname+'</div><div class="sub_heading">Virtual Assistant</div></div><div class="dw-msg-subhead"><div class="dropdown"><button type="button" id="list_menu" class="font_button"><img id="list_menu" src="./assets/list.svg"></button><div class="dropdown-content"><a href="#" onclick="chatmenu(1)">Minimize</a><a href="#" onclick="chatmenu(2)">Clear Chat</a><a href="#" onclick="chatmenu(3)">Save Chat</a><a href="#" onclick="chatmenu(4)">Exit</a></div></div><div class="font_button_cont"><button type="button" id="dhwani_increaseFont" class="font_button">A+</button><button type="button" id="dhwani_resetFont" class="font_button">A</button><button type="button" id="dhwani_decreaseFont" class="font_button">A-</button><button type="button" id="speaker" class="font_button" onclick="toggle_button()"><img id="sound_image" src="./assets/volume-mute-fill.svg"></button></div></div></div><form id="dhwani_bot_form" onsubmit="return sendMessage()" class="dw-form-container" enctype="application/x-www-form-urlencoded"><div id="dhwani_bot_div"><table id="dhwani_message_tbl" class="table" cellspacing="0" cellpadding="0"><div id="dw-spinner"></div><tbody id="dhwani_message_body"></tbody></table></div><input type="text" class="dw-textarea" autocomplete="off" placeholder="Type your message here.." id="msg" name="msg" required><button type="button" class="mic_button" name="mic" id="mic"><img id="mic_image" src="assets/mic-mute-fill.svg"></button><div class="poweredText">Powered By Dhwani - Chatbot as a Service (NIC UP)</div></form></div>';
document.body.insertAdjacentElement("beforeend", t);

function openChat() {
	document.getElementById("dw-open-button").style.display = "none";
	document.getElementById("dw-msg-area").style.display = "block";
	var table = document.getElementById("dhwani_message_tbl");
	var rowCount = table.rows.length;

	if(rowCount == 0) {
		setTimeout(function() {
			var div = document.getElementById('dhwani_message_body');
			div.innerHTML += '<tr><td><li class="dw-list-item"><span class="dw-progress-info text-left" ><img src="assets/face.gif" width="6%"> Welcome to Nivesh Mitra. I am your Virtual Assistant deployed for queries on the services offered by Nivesh Mitra.</span></li></td></tr>';	
			speech.text="Welcome to Nivesh Mitra. I am your Virtual Assistant deployed for queries on the services offered by Nivesh Mitra.";
			window.speechSynthesis.speak(speech);
      setTimeout(function(){},10000);
      window.speechSynthesis.pause();
      getInteractiveReply(24, "Hii"); 
		}, 1000);
	}
}

function closeChat() {
	document.getElementById("dw-open-button").style.display = "block";
	document.getElementById("dw-msg-area").style.display = "none";
}

function sendMessage() {
  let usermsg = document.forms["dhwani_bot_form"]["msg"].value;
  if (usermsg != "") {
	var div = document.getElementById('dhwani_message_body');
	div.innerHTML += '<tr><td><li class="dw-list-item"><span class="dw-progress-warning text-left" >'+usermsg+'</span></li></td></tr>';
    updateScroll();
	document.getElementById("dw-spinner").style.display = "block"; 
	document.getElementById("dhwani_bot_form").reset();
    
	var xhttp = new XMLHttpRequest();
	xhttp.onreadystatechange = function() {
		if (this.readyState == 4 && this.status == 200) {
			var obj = JSON.parse(this.responseText);
			setTimeout(function() {
				document.getElementById("dw-spinner").style.display = "none"; 
				var div = document.getElementById('dhwani_message_body');
				div.innerHTML += '<tr><td><li class="dw-list-item"><span class="dw-progress-info text-left" ><img src="assets/face.gif" width="6%"> '+obj["html"]+'</span></li></td></tr>';
				//speech.text=removeHTMLTags(obj["html"]);
        speech.text=obj["html"];
				window.speechSynthesis.speak(speech);				
				updateScroll();
			}, 1000);
		}
	};
		var actionurl = "https://dhwani.up.nic.in/api/auth/getreply";
		var params = "apikey="+cdata.seccode+"&msg="+usermsg;
		xhttp.open("POST", actionurl, true);
		xhttp.setRequestHeader('Content-type', 'application/x-www-form-urlencoded;charset=UTF-8');
	  xhttp.send(params);
  }
  return false;
}

function getInteractiveReply(qid, usermsg) {
	const elements = document.getElementsByClassName("interactiveBtn");
	while (elements.length > 0) elements[0].remove();
	var div = document.getElementById("dhwani_message_body");
  if(usermsg!="Hii")
	 div.innerHTML += '<tr><td><li class="dw-list-item"><span class="dw-progress-warning text-left">'+usermsg+'</span></li></td></tr>';
	document.getElementById("dw-spinner").style.display = "block"; 
	var xhttp = new XMLHttpRequest();
	xhttp.onreadystatechange = function() {
		if (this.readyState == 4 && this.status == 200) {
			var obj = JSON.parse(this.responseText);
			setTimeout(function() {
				document.getElementById("dw-spinner").style.display = "none"; 
				var div = document.getElementById("dhwani_message_body");
				div.innerHTML += obj["html"];
				updateScroll();
			}, 1000);
		}
	};

	var url = "https://dhwani.up.nic.in/api/auth/getinteractivereply";
	var params = "apikey="+cdata.seccode+"&msg="+qid;
	xhttp.open("POST", url, true);
	xhttp.setRequestHeader('Content-type', 'application/x-www-form-urlencoded;charset=UTF-8');
  xhttp.send(params);
}

function interactiveClick(qid) {
	var usermsg = document.getElementById("interactiveBtn"+qid).innerText;
	getInteractiveReply(qid, usermsg);
}

function backClick(qid) {
	var usermsg = document.getElementById("backBtn"+qid).innerText;
	getInteractiveReply(qid, usermsg);
}

function updateScroll() {
	var objDiv = document.getElementById('dhwani_bot_div');
	objDiv.scrollTop = objDiv.scrollHeight;
}

window.speechSynthesis.onvoiceschanged = () => {
  voices = window.speechSynthesis.getVoices();
  speech.voice = voices[0];
};

function toggle_button()
{   
   img_name =document.getElementById("sound_image");
   if(img_name.src.match("volume-up-fill.svg"))
   {    document.getElementById("sound_image").src="./assets/volume-mute-fill.svg";
 				window.speechSynthesis.pause();
   }
   else
   {   document.getElementById("sound_image").src="./assets/volume-up-fill.svg";
       speech.text="Voice is enabled.";
       window.speechSynthesis.speak(speech);
 			// window.speechSynthesis.resume();
 	 }
}
document.querySelector("#dhwani_increaseFont").addEventListener("click", () => {
	var x = document.getElementsByClassName('dw-progress-info');
	for (var i = 0; i < x.length; i++) {
		var currfontSize = window.getComputedStyle(x[i], null).getPropertyValue('font-size');
		console.log('obj contains ' + currfontSize);
  	x[i].style.fontSize = parseInt(currfontSize)+1+'px';
	}
});
document.querySelector("#dhwani_resetFont").addEventListener("click", () => {
 	var obj=document.getElementById("dhwani_message_body");	
 	var x = document.getElementsByClassName('dw-progress-info');
 	for (var i = 0; i < x.length; i++) {
		var currfontSize = window.getComputedStyle(x[i], null).getPropertyValue('font-size');
		console.log('obj contains ' + currfontSize);
    x[i].style.fontSize = '15px';
	}
});
document.querySelector("#dhwani_decreaseFont").addEventListener("click", () => {
 	var x = document.getElementsByClassName('dw-progress-info');
	for (var i = 0; i < x.length; i++) {
		var currfontSize = window.getComputedStyle(x[i], null).getPropertyValue('font-size');
		console.log('obj contains ' + currfontSize);
    x[i].style.fontSize = parseInt(currfontSize)-1+'px';
	}
});
function chatmenu(oper){
  if(oper=='1') {
    document.getElementById("dw-open-button").style.display = "block";
    document.getElementById("dw-msg-area").style.display = "none";
  }
  if(oper=='2')
  {
    document.getElementById("dhwani_message_body").innerHTML="";
  }
  if(oper=='3')
  {  var style;
     var printWindow = window.open('', '', 'height=400,width=400');
     style="<style>";
     style=style+".dw-progress-info {max-width: 90%;background-color: #d2d0d0;float: left;border-radius: 16px;padding: 10px;font-size: 15px;}.dw-progress-warning {max-width: 90%;background-color: #ADD8E6;float: right;border-radius: 16px;padding: 10px;}li.dw-list-item {list-style-type: none;}";
     style=style+"</style>";
     printWindow.document.write(style);

     var printContents = document.getElementById("dhwani_message_body").innerHTML;
     printContents="<table><tbody>"+printContents+"</tbody></table>";
     var originalContents = document.body.innerHTML;
     
     printWindow.document.write(printContents);
     printWindow.print();
     printWindow.document.close();
     printWindow.close();
     
     document.body.innerHTML = printContents;

     //window.print();

     document.body.innerHTML = originalContents;
  }
  if(oper=='4')
  {
    document.getElementById("dhwani_message_body").innerHTML="";
    document.getElementById("dw-open-button").style.display = "block";
    document.getElementById("dw-msg-area").style.display = "none";
  }
}
function removeHTMLTags(str) {
  if ((str===null) || (str===''))
  return false;
  else
  str = str.toString();

  // Regular expression to identify HTML tags in
  // the input string. Replacing the identified
  // HTML tag with a null string.
  return str.replace('/(<([^>]+)>/ig', '');
}

/**********Speech Recognition****/
var SpeechRecognition = SpeechRecognition || webkitSpeechRecognition
var SpeechGrammarList = SpeechGrammarList || window.webkitSpeechGrammarList
var SpeechRecognitionEvent = SpeechRecognitionEvent || webkitSpeechRecognitionEvent

var recognition = new SpeechRecognition();
recognition.continuous = false;
recognition.lang = 'en-US';
recognition.interimResults = false;
recognition.maxAlternatives = 1;
recognition.continuous = true;

var msg = document.querySelector('#msg');

document.getElementById('mic').onclick = function() {
  img_name =document.getElementById("mic_image");
   if(img_name.src.match("mic-fill.svg"))
   {    document.getElementById("mic_image").src="assets/mic-mute-fill.svg";
        try{
          recognition.stop();
        }
        catch{
          console.log("mic already stopped");
        }
   }
   else
   {   document.getElementById("mic_image").src="assets/mic-fill.svg";
       try{
        recognition.start();
       }
       catch{
        console.log("mic already started");
       }
       
   }
}

let final_transcript = "";

recognition.onresult = function(event) {
  let interim_transcript = "";
  for (let i = event.resultIndex; i < event.results.length; ++i) {
    if (event.results[i].isFinal) {
      final_transcript += event.results[i][0].transcript;
    } else {
      interim_transcript += event.results[i][0].transcript;
    }
  }
  msg.value = final_transcript;
  console.log('Confidence: ' + event.results[0][0].confidence);
}

recognition.onerror = function(event) {
  alert("Mic is not working or it is blocked/not supported by browser.");
  msg.value = 'Sorry, I cannot recognize the voice.' + event.error;

}