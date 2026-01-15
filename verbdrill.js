verbDrill = function() {
    
    var showPronouns, randomizeDrill, selectedSpeed, drillTimeline,
    
    selectedVerbs = [], selectedTenses = [], selectedConjs = [],
     
    customSelectionToggle = "off";
    drill = [],
    speeds = {
        slow: { pre: 6000, post: 3000},
        medium: { pre: 4000, post: 2000},
        fast: { pre: 2000, post: 1000 }
    }
    
    function getPreferences() {
        randomizeDrill = document.getElementById("random-order").checked;
        showPronouns = document.getElementById("show-pronouns").checked;
        jQuery.each($(".select-speed input"),function() {
            if (this.checked == true) selectedSpeed = this.value; 
        });
    }
    
    function populateVerbs () {
        var customSelection = $("#custom-selection");
        jQuery.each(verbs, function(i) {
            var label = this.cat.infinitive + " (" + this.eng.infinitive + ")";
            customSelection.append("<div><label><input type='checkbox' name='verb' value='" + i + "' />" + label + "</label></div>")
        });
    }
    
    function bindEvents() {
    
        $("a.select-all").bind("click", function(e){
            jQuery.each($("." + this.rel + " input"), function() {
                this.checked = true;
            });
        });
        
        $("a.select-none").bind("click", function(e){
            jQuery.each($("." + this.rel + " input"), function() {
                this.checked = false;
            });
        });
    }
   
    function prepareDrill() {
        
        if (drill.length > 0) resetDrill();
         
        jQuery.each($(".select-custom-verb input"),function(i) {
            if (this.checked) selectedVerbs.push(verbs[i]);
        });

        jQuery.each($(".select-tense input"),function() {
            if (this.checked) selectedTenses.push(this.value);
        });
        
        jQuery.each($(".select-conj input"),function() {
            if (this.checked) selectedConjs.push(this.value);
        });
        
        jQuery.each(selectedVerbs,function(){
            var verb = this;
            jQuery.each(selectedTenses, function(i,val) {
                var tense = val; 
                var tenseLabel = tenses[tense];
                jQuery.each(selectedConjs, function(i,val) {
                    drill.push({
                        catInf : verb.cat.infinitive,
                        nativeInf : verb.eng.infinitive,
                        tense : tenseLabel, 
                        nativeLang : pronouns.eng[val] + " " + verb.eng[tense][val], 
                        catPronoun : pronouns.cat[val], 
                        catVerb : verb.cat[tense][val]
                    });
                });
            });
        });
        
        if (randomizeDrill) {
            drill = $.shuffle(drill);
        }

    }

    function resetDrill() {
        selectedVerbs = []; 
        selectedTenses = [];
        selectedConjs = [];
        drill = [];
    }

    function startDrill() {
        if (typeof (drillTimeline) !="undefined") {
                    drillTimeline.stop();
                    delete drillTimeline;
            }

        var functionArray = [];
        
        for (var i=0;i<drill.length;i++) {
            var fillArray = function(i) {
                    return function(g) {
                        functionArray.push({fn : function(){ writePrompt(g)}, postDelay : speeds[selectedSpeed].pre});
                        functionArray.push({fn : function(){ writeAnswer(g)}, postDelay : speeds[selectedSpeed].post});
                }(i);
            }(i);
        }
    
        drillTimeline = new timeLine(functionArray);
        drillTimeline.start();
        $("#stop").bind("click", function(e){ drillTimeline.stop(); });
        $("#start").bind("click", function(e){ drillTimeline.start(); });
        $("#pause").bind("click", function(e){ drillTimeline.pause(); });
         
    }

    function validateForm() {
        var valid = false;
        
            jQuery.each($(".select-custom-verb input"),function(i) {
                if (this.checked == true) {
                     valid = true;
                }
            });
     
        return valid;
    }


    function writePrompt(i) {
        $("#cat-answer").html("");
        $("#question-info").html(drill[i].tense + " of " + drill[i].catInf + " (" + drill[i].nativeInf + ")"); 
        var prompt = drill[i].nativeLang;
        if ((drill[i].catInf == "Ser") || (drill[i].catInf == "Estar")) {
            prompt += " (" + drill[i].catInf + ")";
        }
        $("#prompt").html(prompt);
        $("#timeline-slider").css("width",(i+1)*400/drill.length + "px");     
    }
    
    function writeAnswer(i) {
        var answer = showPronouns ? drill[i].catPronoun + " " + drill[i].catVerb : drill[i].catVerb;  
        $("#cat-answer").html(answer);
    }
    
    function init() {
        populateVerbs();
        bindEvents();
        $("#verbDrills").bind("submit", function(e){
            e.preventDefault();
            var isValid = validateForm();
            if (isValid == false) {
                alert("Please select at least one verb");
                return false; }
            getPreferences();
            prepareDrill();
            startDrill();
        });    
      }

    return {
        init : init
    }


}();
