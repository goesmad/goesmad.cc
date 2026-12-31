function luika() {
    'use strict';
	
	
	// Declare DOM elements
	var dom = {
		chat: document.getElementsByClassName('chat')[0],
		feed: document.getElementsByClassName('feed')[0],
		typing: document.getElementsByClassName('typing')[0],
		input: document.getElementsByClassName('input')[0],
		button: document.getElementsByClassName('submit')[0]
	},
	
	
	// Messages history
	history = {
		all: [],
		user: [],
		bot: [],
		input: 0
	},
	
	
	// Generate response from Luika
	response = {
		reply: '',
		welcome:	[ "Hi!", "Hello!", "Hey!", "Welcome!" ],
		begin:		[ "How can I help you?", "What's up?", "Wanna talk?", "Ask me anything!" ],
		stupid: [
					"I'm not sure what do you want from me...",
					"Please, be more specific.",
					"I'm trying but i don't know what you're talking about",
				 	"What do you mean exactly?",
				 	"I don't know how to say that... sorry.",
					"I don't know that.",
					"I'm afraid that I was not programmed to aswer this.",
					"What do you mean?"
				],
		emoji:		[ ":)", ":))", ":P", ":D", "^^" ],
		
		avoid: [ 'the', 'an', 'im', 'me', 'please', 'could', 'can', 'some', 'you', 'and', 'a', 'is', 'over', 'most', 'in', 'are', 'of', 'what', 'who', 'which', 'used', 'that', 'this', 'those', 'these', 'all', 'every', 'now', 'then', 'he', 'since', 'my', 'I', 'alone', 'need', 'to', 'very', 'much', 'for', 'it', 'on' ],
		nouns: [ 'area', 'book', 'business', 'case', 'child', 'company', 'country', 'day', 'eye', 'fact', 'family', 'government', 'group', 'hand', 'home', 'job', 'life', 'lot', 'man', 'money', 'month', 'mother', 'Mr', 'night', 'number', 'part', 'people', 'place', 'point', 'problem', 'program', 'question', 'right', 'room', 'school', 'state', 'story', 'student', 'study', 'system', 'thing', 'time', 'water', 'way', 'week', 'woman', 'word', 'work', 'world', 'year' ],
		verbs: [ 'ask', 'be', 'become', 'begin', 'call', 'can', 'come', 'could', 'do', 'feel', 'find', 'get', 'give', 'go', 'have', 'hear', 'help', 'keep', 'know', 'leave', 'let', 'like', 'live', 'look', 'make', 'may', 'mean', 'might', 'move', 'need', 'play', 'put', 'run', 'say', 'see', 'seem', 'should', 'show', 'start', 'take', 'talk', 'tell', 'think', 'try', 'turn', 'use', 'want', 'will', 'work', 'would' ],
		adjectives: [ 'able', 'bad', 'best', 'better', 'big', 'black', 'certain', 'clear', 'different', 'early', 'easy', 'economic', 'federal', 'free', 'full', 'good', 'great', 'hard', 'high', 'human', 'important', 'international', 'large', 'late', 'little', 'local', 'long', 'low', 'major', 'military', 'national', 'new', 'old', 'only', 'other', 'political', 'possible', 'public', 'real', 'recent', 'right', 'small', 'social', 'special', 'strong', 'sure', 'true', 'white', 'whole', 'young' ],
		nounEnds: [ 'ion', 'row', 'her', 'sion', 'tion', 'acy', 'age', 'ance', 'ence', 'hood', 'or', 'ism', 'ist', 'ment', 'ness', 'ity', 'ar' ],
		verbEnds: [ 'ify', 'ate', 'ize', 'en', 'ing', 'ell' ],
		adjectiveEnds: [ 'al', 'ful', 'ly', 'ic', 'ish', 'like', 'ous', 'y', 'ate', 'able', 'ible', 'ice', 'st' ],
		
		message: function() {
			var words = submit.message.toLowerCase(),
				filtered = [],
				nouns = [],
				verbs = [],
				adjectives = [];
			
			// Remove punctuation marks from string and make it the words array
			words = words.replace(/[^\w\s]|_/g, '').replace(/\s+/g, ' ').split(' ');
			
			// Remove avoid words
			for (var xa = 0; xa < words.length; xa++) {
				for (var xb = 0; xb < this.avoid.length; xb++) {
					if (words[xa] === this.avoid[xb].toLowerCase()) {
						delete words[xa];
						continue;
					}
				}
				if (words[xa]) {
					filtered.push(words[xa]);
				}
			}
			words = filtered;
			
			var match = false;
			for (var xc = 0; xc < words.length; xc++) {
				match = false;
				
				// Look for the nouns
				for (var xd = 0; xd < this.nouns.length; xd++) {
					if (words[xc] === this.nouns[xd].toLowerCase()) {
						nouns.push(words[xc]);
						match = true;
						break;
					}
				}
				if (match) { continue; }
				
				for (var xe = 0; xe < this.nounEnds.length; xe++) {
					if (words[xc].substr(words[xc].length - this.nounEnds[xe].length) === this.nounEnds[xe]) {
						nouns.push(words[xc]);
						match = true;
						break;
					}
				}
				if (match) { continue; }
				
				// Look for the verbs
				for (var xf = 0; xd < this.verbs.length; xd++) {
					if (words[xc] === this.verbs[xf].toLowerCase()) {
						verbs.push(words[xc]);
						match = true;
						break;
					}
				}
				if (match) { continue; }
				
				for (var xg = 0; xg < this.verbEnds.length; xg++) {
					if (words[xc].substr(words[xc].length - this.verbEnds[xg].length) === this.verbEnds[xg]) {
						verbs.push(words[xc]);
						match = true;
						break;
					}
				}
				if (match) { continue; }
				
				// Look for the adjectives
				for (var xh = 0; xh < this.adjectives.length; xh++) {
					if (words[xc] === this.adjectives[xh].toLowerCase()) {
						adjectives.push(words[xc]);
						match = true;
						break;
					}
				}
				if (match) { continue; }
				
				for (var xi = 0; xi < this.adjectiveEnds.length; xi++) {
					if (words[xc].substr(words[xc].length - this.adjectiveEnds[xi].length) === this.adjectiveEnds[xi]) {
						adjectives.push(words[xc]);
						match = true;
						break;
					}
				}
				if (match) { continue; }
			}
			
			console.log('This sentence contains ' + words.length + ' important words: ' + words.join(', ') + '. I found ' + nouns.length + ' nouns (' + nouns.join(', ') + '), ' + verbs.length + ' verbs (' + verbs.join(', ') + ') and ' + adjectives.length + ' adjectives (' + adjectives.join(', ') + ').');
			
			if (this.reply === '') {
				var random = Math.round(Math.random() * (this.stupid.length - 1));
				this.reply = this.stupid[random];
			}
			
			return this.reply;
		}
	},
	
	
	// Control send button and user messages
	submit = {
		message: '',
		send: function(msg, more) {
			submit.message = dom.input.value;
			
			if (msg) {
				msg = msg[Math.round(Math.random() * (msg.length - 1))];
				if (more) {
					more = more[Math.round(Math.random() * (more.length - 1))];
					msg = msg + ' ' + more;
				}
			}
			
			if (submit.message || msg) {
				if (!msg) {
					dom.feed.insertAdjacentHTML('beforeend', '<div class="message user"><div class="text">' + submit.message + '</div></div>');
					history.all.push(submit.message);
					history.user.push(submit.message);
				}
				dom.typing.classList.add('now');
				
				if (!msg) {
					response.reply = response.message();
				} else {
					response.reply = msg;
				}
				var wait = response.reply.length * 40;
				
				setTimeout( function() {
					if (Math.round(Math.random() * 100) > 80) {
						response.reply = response.reply + ' ' + response.emoji[Math.round(Math.random() * (response.emoji.length - 1))];
					}
					
					dom.feed.insertAdjacentHTML('beforeend', '<div class="message bot"><div class="text">' + response.reply + '</div></div>');
					history.all.push(response.reply);
					history.bot.push(response.reply);
					response.reply = '';
					dom.typing.classList.remove('now');
					
					dom.chat.scrollTo(0, dom.chat.scrollHeight);
				}, wait);
			}
			
			dom.chat.scrollTo(0, dom.chat.scrollHeight);
			dom.input.value = '';
			dom.input.focus();
		},
		load: function() {
			dom.input.focus();
			dom.button.addEventListener('click', submit.send);
			dom.input.addEventListener('keydown', function (event) {
    			if (event.keyCode == '13') {
					history.input = 0;
      				submit.send();
    			} else if (event.keyCode == '38' || event.keyCode == '40') {
					if (event.keyCode == '38') {
						history.input++;
					} else {
						history.input--;
					}
					if (history.input < 1) {
						history.input = history.user.length;
					} else if (history.input > history.user.length) {
						history.input = 1;
					}
      				dom.input.value = history.user[history.user.length - history.input];
    			}
			});
			
			// Welcome message
			submit.send(response.welcome, response.begin);
		}
	}
	
	
	// Load everything
	submit.load();
}

if (document.getElementById('luika')) {
	luika();
}