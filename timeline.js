timeLine = function(functions) {
    this.functions = functions;
    this.length = functions.length;
    this.position = 0; 
    this.timer;
    this.visualTimeline; 
}

timeLine.prototype = {
    
    start : function() {
        j = this.position;
        var self = this; 
        if (j<this.length-1) {
            runTimeTable(j);
        }
        function runTimeTable(j) { 
           self.functions[j].fn(); 
           if (j < self.length-1) {
                self.timer = setTimeout(function() {
                        self.position = j+1;
                        runTimeTable(j+1);
                },self.functions[j].postDelay);
            } else {
                 self.stop();
            }
        }
    },
    
    pause : function() {
        clearTimeout(this.timer);
    },
    
    stop : function() {
        clearTimeout(this.timer);
        this.position = 0;
    },
    
    end : function() {
        alert("end");
        
    }
} 