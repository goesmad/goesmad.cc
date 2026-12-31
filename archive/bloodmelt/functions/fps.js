//
// FPS counter
//
//

var fps = {
	timeLast: 0,
	timeNow: 0,
	timeIndex: 0,
	timePeriod: 0,
	fpsAverageCount: 20,
	fpsCalculated: 0,
	element: kgm.querySelector('.fps-wrapper'),
	calculate: function() {
		if (this.timeIndex === 0) {
			this.timeLast = performance.now();
			this.timeIndex++;
			
		} else if (this.timeIndex < this.fpsAverageCount) {
			this.timeNow = performance.now();
			this.timePeriod = this.timePeriod + (this.timeNow - this.timeLast);
			this.timeLast = this.timeNow;
			this.timeIndex++;
			
		} else if (this.timeIndex === this.fpsAverageCount) {
			this.timeNow = performance.now();
			this.timePeriod = this.timePeriod + (this.timeNow - this.timeLast);
			this.timeLast = this.timeNow;
			this.fpsCalculated = (1000 / (this.timePeriod / this.fpsAverageCount)).toFixed(0);
			this.timePeriod = 0;
			this.timeIndex = 1;
		}
		
		this.element.innerText = this.fpsCalculated;
	}
};