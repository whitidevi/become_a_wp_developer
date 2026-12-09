import $ from 'jquery';
/*export class S1 {
	constructor() {
		alert("S1");
	}
}*/
class Search {
    // 1. describe and create/initiate our object
    constructor() {
	this.openButton = $(".js-search-trigger");
	this.closeButton = $(".search-overlay__close");
	this.searchOverlay = $(".search-overlay");
	this.searchField = $("#search-term");
	this.events();
	this.isOverlayOpen = false;
	this.typingTimer;
    }

    // 2. event
    events() {
	this.openButton.on("click", this.openOverlay.bind(this));
	this.closeButton.on("click", () => {
		this.closeOverlay();
	});
	$(document).on("keydown", this.keyPressDispatcher.bind(this));
 	this.searchField.on("keydown", this.typingLogic.bind(this));
	//this.searchField.on("input", this.typingLogic.bind(this));
    }

    // 3. method (functions, actions, ...)
    typingLogic () { 
	clearTimeout(this.typingTimer);
	this.typingTimer = setTimeout(function () {console.log("search field value has changed");}, 2000);
	//this.typingTimer = setTimeout(() => {console.log("search field value has changed");}, 2000);
    }

    keyPressDispatcher(e) {
	if (e.keyCode == 83 && !this.isOverlayOpen) {
		this.openOverlay();
	}

	if (e.keyCode == 27 && this.isOverlayOpen) {
		this.closeOverlay();
	}
    }
    openOverlay() {
	this.searchOverlay.addClass("search-overlay--active");
    	$("body").addClass("body-no-scroll");
	this.isOverlayOpen = true;
    }

    closeOverlay() {
	this.searchOverlay.removeClass("search-overlay--active");
	$("body").removeClass("body-no-scroll");
        this.isOverlayOpen = false;
    }
}

export default Search // At the very bottom of the file.
// We should use the name of the class 'Search'
// this line of code will allow us to import this file into our main scripts file. 
