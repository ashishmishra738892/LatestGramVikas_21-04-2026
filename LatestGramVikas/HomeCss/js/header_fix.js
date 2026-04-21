$(document).ready(function () {
    /**
        * This object controls the nav bar. Implement the add and remove
        * action over the elements of the nav bar that we want to change.
        * @type {{flagAdd: boolean, elements: string[], add: Function, remove: Function}}
        */

    var myNavBar = {
        flagAdd: true,
        elements: [],

        init: function (elements) {
            this.elements = elements;
        },

        add: function () {
            if (this.flagAdd) {
                document.getElementById(this.elements[0]).className = "wrapper mega-nav-wrapper scroll_Header_test";
                document.getElementById(this.elements[0]).setAttribute("style", "max-width:" + getMax_width(this.elements[0]) + "px;");
                if ($('#Image13').length > 0) {
                    document.getElementById("Image13").setAttribute("style", "width:" + getImg_Size("Image13") + "px;");
                }
                if ($('#Image4').length > 0) {
                    document.getElementById("Image4").setAttribute("style", "width:" + getImg_Size("Image4") + "px;");
                }
                document.getElementById("chg_head").setAttribute("style", "font-size:" + getCurrentFont_Size("chg_head") + "px;");
                this.flagAdd = false;
            }
        },

        remove: function () {
            document.getElementById(this.elements[0]).className = "wrapper mega-nav-wrapper";
            document.getElementById(this.elements[0]).style.removeProperty("max-width");
            if ($('#Image13').length > 0) {
                document.getElementById("Image13").style.removeProperty("width");
            }

            if ($('#Image4').length > 0) {
                document.getElementById("Image4").style.removeProperty("width");
            }
            document.getElementById("chg_head").style.removeProperty("font-size");
            this.flagAdd = true;
        }
    };

    /**
    * Init the object. Pass the object the array of elements
    * that we want to change when the scroll goes down
    */
    myNavBar.init([
        "scroll_Header",
    ]);

    /**
    * Function that manage the direction
    * of the scroll
    */

    function offSetManager() {
        var yOffset = 0;
        var currYOffSet = window.pageYOffset;
        if (yOffset < currYOffSet) {
            myNavBar.add();
        }else if (currYOffSet == yOffset) {
            myNavBar.remove();
        }
    }

    /**
    * bind to the document scroll detection
    */
    window.onscroll = function (e) {
        offSetManager();
    }

    /**
    * We have to do a first detectation of offset because the page
    * could be load with scroll down set.
    */
    offSetManager();
});

function getCurrentFont_Size(font_id) {
    var $font_size = $("#" + font_id).css('font-size');
    return parseInt($font_size) * (0.85);
}

function getImg_Size(img_id) {
    var $Img_Size = $("#" + img_id).css('width');
    return parseInt($Img_Size) * (0.85);
}

function getMax_width(Max_id) {
    return $("#" + Max_id).css('max-width');
}


  