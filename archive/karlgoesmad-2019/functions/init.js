//
// First in queue defines all things
// to use by another functions
//

'use strict';


// Get page wrapper
var kgm = document.querySelector('.page-wrapper');


// Settings
var debug = true;

if (!debug) {
	kgm.querySelector('.info-wrapper').style.display = 'none';
}