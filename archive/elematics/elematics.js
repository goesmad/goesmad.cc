function elematics() {
    'use strict';
	
	
	// Settings
	var settings = {
		wrapper: document.getElementById('elematics'),
		load: function() {
			this.wrapper.classList.add('elematics-loaded');
			this.wrapper.setAttribute('tool-active', toolbox.active);
		}
	}
	
	
	// Toolbox
	var toolbox = {
		tool: document.getElementsByClassName('tool'),
		activeElement: null,
		active: '',
		load: function() {
			this.activeElement = this.tool[0];
			this.activeElement.classList.add('active');
			this.active = this.tool[0].innerText.toLowerCase();
			settings.wrapper.setAttribute('tool-active', toolbox.active);
			
			for (var xa = 0; xa < this.tool.length; xa++) {
				this.tool[xa].addEventListener('click', function() {
					if (toolbox.activeElement !== this) {
						if (toolbox.activeElement !== null) {
							toolbox.activeElement.classList.remove('active');
							toolbox.activeElement = this;
							toolbox.active = this.innerText.toLowerCase();
							this.classList.add('active');
						} else {
							toolbox.activeElement = this;
							toolbox.active = this.innerText.toLowerCase();
							this.classList.add('active');
						}
						
						settings.wrapper.setAttribute('tool-active', toolbox.active);
					}
				});
			}
			
			window.addEventListener('click', function() {
				var target = event.target,
					type = event.target.classList[0];
				
				switch (toolbox.active) {
					case 'remove':
						switch (type) {
							case 'elematics-col':
								var colCount = parseInt(target.parentNode.classList[1].replace('elematics-col-', ''), 10);
									
								if (colCount > 1) {
									target.parentNode.classList.add('elematics-col-' + (colCount - 1));
									target.parentNode.classList.remove(target.parentNode.classList[1]);
									target.parentNode.removeChild(target);
								} else if (colCount === 1) {
									target.parentNode.parentNode.removeChild(target.parentNode);
								}
								break;
								
							case 'elematics-element':
								target.parentNode.removeChild(target);
								break;
						}
						break;
						
					case 'divide':
						switch (type) {
							case 'elematics-col':
								var colCount = parseInt(target.parentNode.classList[1].replace('elematics-col-', ''), 10),
									newCol = target.cloneNode(true);
								
								if (colCount < 9) {
									target.parentNode.classList.add('elematics-col-' + (colCount + 1));
									target.parentNode.classList.remove(target.parentNode.classList[1]);
									target.parentNode.appendChild(newCol);
								}
								break;
						}
						break;
						
					case 'p':
						switch (type) {
							case 'elematics-col':
								layout.insert(target, 'p');
								break;
						}
						break;
						
					case 'h1':
						switch (type) {
							case 'elematics-col':
								layout.insert(target, 'h1');
								break;
						}
						break;
						
					case 'h2':
						switch (type) {
							case 'elematics-col':
								layout.insert(target, 'h2');
								break;
						}
						break;
						
					case 'h3':
						switch (type) {
							case 'elematics-col':
								layout.insert(target, 'h3');
								break;
						}
						break;
						
					case 'h4':
						switch (type) {
							case 'elematics-col':
								layout.insert(target, 'h4');
								break;
						}
						break;
						
					case 'h5':
						switch (type) {
							case 'elematics-col':
								layout.insert(target, 'h5');
								break;
						}
						break;
						
					case 'h6':
						switch (type) {
							case 'elematics-col':
								layout.insert(target, 'h6');
								break;
						}
						break;
				}
			});
		}
	}
	
	
	// User actions
	var controller = {
		addRowIcon: document.getElementsByClassName('elematics-add')[0],
		load: function() {
			this.addRowIcon.addEventListener('click', function() { layout.insert(layout.container, 'row'); });
		}
	}
	
	
    // Layout controller
    var layout = {
		container: document.getElementsByClassName('layout')[0],
		insert: function(target, element) {
			switch (element) {
				case 'row':
					target.insertAdjacentHTML('beforeend', '<div class="elematics-row elematics-col-1"><div class="elematics-col"></div></div>');
					break;
					
				case 'p':
					target.insertAdjacentHTML('beforeend', '<p class="elematics-element elematics-p">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer erat ipsum, interdum sit amet nisi vulputate, sodales rutrum massa. Phasellus sollicitudin sed velit sed suscipit. Praesent tristique elit eu orci sodales, eu egestas ex feugiat.</p>');
					break;
					
				case 'h1':
					target.insertAdjacentHTML('beforeend', '<h1 class="elematics-element elematics-h1">H1 Heading</h1>');
					break;
					
				case 'h2':
					target.insertAdjacentHTML('beforeend', '<h2 class="elematics-element elematics-h2">H2 Heading</h2>');
					break;
					
				case 'h3':
					target.insertAdjacentHTML('beforeend', '<h3 class="elematics-element elematics-h3">H3 Heading</h3>');
					break;
					
				case 'h4':
					target.insertAdjacentHTML('beforeend', '<h4 class="elematics-element elematics-h4">H4 Heading</h4>');
					break;
					
				case 'h5':
					target.insertAdjacentHTML('beforeend', '<h5 class="elematics-element elematics-h5">H5 Heading</h5>');
					break;
					
				case 'h6':
					target.insertAdjacentHTML('beforeend', '<h6 class="elematics-element elematics-h6">H6 Heading</h6>');
					break;
				
			}
			
		}
	}
	
	
	// Load
	settings.load();
	toolbox.load();
	controller.load();
}

if (document.getElementById('elematics')) {
	elematics();
}