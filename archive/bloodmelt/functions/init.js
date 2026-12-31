//
// First in queue defines all things
// to use by another functions
//

'use strict';


// Get page wrapper
const kgm = document.querySelector('.viewport');

	
// Game version
const gameVersion = 'BUILD 0.0.07',
	  gameVersionElement = kgm.querySelector('.gameVersion');

gameVersionElement.innerText = gameVersion;


// Settings
const debug = true;


// Disable right click context menu
document.addEventListener('contextmenu', event => event.preventDefault());