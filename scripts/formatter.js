class Formatter {
    constructor(spacedText) {
        this.originalText = spacedText.trim();
    }

    // formatted diffusion
    
     format(diffusedLetters, diffusedDigits) {

            var letterCount = 0;
            var digitCount = 0;
            
            var myFormatArray = new Array();
            
            for (var i = 0; i < this.originalText.length; i++) {
                
                if(this.isLetter(this.originalText[i]) || this.isDigit(this.originalText[i])){
                    
                      if(this.isLetter(this.originalText[i])){
                          if (this.originalText[i] === this.originalText[i].toUpperCase()) {
                            myFormatArray.push(diffusedLetters[letterCount].toUpperCase());
                             letterCount++;
                          } else {
                              myFormatArray.push(diffusedLetters[letterCount].toLowerCase());
                              letterCount++;
                             }
                          
                     }else{
                        myFormatArray.push(diffusedDigits[digitCount]);
                         digitCount++;
                    }
                    
                }else{
                    myFormatArray.push(originalText[i]);
                }
                
                
            }// for loop

       // }// else check equality
//document.getElementById("demo").innerHTML=myFormatArray.join("");
        return myFormatArray.join("");
    }// format()
    
    // checks if given character is a letter
     isLetter(myChar){
        myChar = myChar.toUpperCase();
        var result = false;
          if(myChar.charCodeAt(0) >= 65 && myChar.charCodeAt(0) <= 91){
            
              result = true;
            }
        return result;
    }
    
    isDigit(myChar){
     var result = false;
          if(myChar.charCodeAt(0) >= 48 && myChar.charCodeAt(0) <= 57){
            
              result = true;
            }
        return result;
   }


} // class