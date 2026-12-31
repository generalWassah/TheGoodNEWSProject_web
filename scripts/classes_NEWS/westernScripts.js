/* combined classes */

class WestHLDE {

    constructor(coefficientsArray) {
        this.coefficientsArray = coefficientsArray;
        this.varCoefficientsArray = this.coefficientsArray;
        this.numAlgoArray = new Array();

        this.z0 = new Array();
        this.len = coefficientsArray.length;

        this.myModulo;
    }

    setModulo(modulo) {
        this.myModulo = modulo;
    }

    getWestReconstructionSum() {

        let ArithSign = "";
        let signAOpen = "", signAClose = "";
        let sum = "";
        let sum2 = "";

        let _SDSumT = 0;
        let _SDSumP = 0;
        let _SDSumN = 0;

        let _WestReconstructionSumT = 0;
        let _WestReconstructionSumP = 0;
        let _WestReconstructionSumN = 0;
        for (let i = 0; i < this.len; i++) {
            if (this.myModulo > 1) {
                if (i % 2 == 0) {
                    _WestReconstructionSumP = ((_WestReconstructionSumP + this.varCoefficientsArray[i]) % this.myModulo + this.myModulo) % this.myModulo;
                    _SDSumP = _SDSumP + this.varCoefficientsArray[i];
                } else {
                    _WestReconstructionSumN = ((_WestReconstructionSumN - this.varCoefficientsArray[i]) % this.myModulo + this.myModulo) % this.myModulo;
                    _SDSumN = _SDSumN - this.varCoefficientsArray[i];
                }
            } else {
                if (i % 2 == 0) {
                    _WestReconstructionSumP = _WestReconstructionSumP + this.varCoefficientsArray[i];
                } else {
                    _WestReconstructionSumN = _WestReconstructionSumN - this.varCoefficientsArray[i];
                }
            }

            if (i % 2 == 0 && i != 0) {
                ArithSign = " + ";
            } else if (i % 2 == 1) {
                ArithSign = " - ";
            }

            if (this.varCoefficientsArray[i] < 0) {
                signAOpen = "(";
                signAClose = ")";
            } else {
                signAOpen = "", signAClose = "";
            }

            let openBrac = "";
            let closeBrac = "";
            let modSymbol = "";

            if ((i == 0) && (this.myModulo > 1)) {
                openBrac = "("
            }

            if (i == this.len - 1) {

                if (this.myModulo > 1) {
                    _WestReconstructionSumT = (_WestReconstructionSumP + _WestReconstructionSumN) % this.myModulo;
                    _SDSumT = _SDSumP + _SDSumN;
                } else {
                    _WestReconstructionSumT = _WestReconstructionSumP + _WestReconstructionSumN;
                }

                if (this.myModulo > 1) {
                    modSymbol = "Mod " + this.myModulo + " = ";
                    closeBrac = ")";
                    sum2 = "(" + _SDSumT + ") Mod " + this.myModulo;
                }

                sum = " = " + _WestReconstructionSumT;

            }// parent if

            this.z0.push(openBrac + ArithSign + signAOpen + this.varCoefficientsArray[i] + signAClose + closeBrac + " " + modSymbol + sum2 + sum);

        } // for loop

        return _WestReconstructionSumT;
    } // getWestReconstructionSum()

    getWestSolution() {
        let _WestSolutionArray = new Array();
        let a1 = 0, z1 = this.getWestReconstructionSum();
        let a2 = 0, z2 = 0;
        let val = "";
        // function
        for (let i = 0; i < this.len; i++) {

            if (this.myModulo > 1) {
                a2 = this.varCoefficientsArray[i];
                z2 = ((a2 - z1 - a1) % this.myModulo + this.myModulo) % this.myModulo;
                val = z2.toString().padStart(this.myModulo.toString().length - 1, '0');
            } else {
                a2 = this.varCoefficientsArray[i];
                z2 = a2 - z1 - a1;
                val = z2;
            }

            _WestSolutionArray.push(val);

            let signXOpen = "", signXClose = "";
            let signA1Open = "", signA1Close = "";
            let signA2Open = "", signA2Close = "";

            if (z1 < 0) {
                signXOpen = "(", signXClose = ")";
            }

            if (a1 < 0) {
                signA1Open = "(", signA1Close = ")";
            }

            if (a2 < 0) {
                signA2Open = "(", signA2Close = ")";
            }

            let openBrac = "";
            let closeBrac = "";
            let modSymbol = "";
            if (this.myModulo > 1) {
                modSymbol = "Mod " + this.myModulo;
                openBrac = "(", closeBrac = ")";
            }
            // create paragraph element with a textContent element
            let p = document.createElement("p");
            p.id = "numpara";
            p.textContent = "$" + "z_{" + (i + 1) + "} = " + openBrac + " " + signA2Open + a2 + signA2Close + " - " + signXOpen + z1 + signXClose + "-" + signA1Open + a1 + signA1Close + closeBrac + " " + modSymbol + " = " + val + "$";
            this.numAlgoArray.push(p);
            a1 = a2;
            z1 = z2;
        } // for loop

        return _WestSolutionArray;
    } // getWestSolution()

    getFirstOrbit() {

        return this.getWestSolution();
    } // getFirstOrbit()

    getOrbitAtIndex(index) {
        this.varCoefficientsArray = this.coefficientsArray;
        let orbitAtIndex;
        let t = 1;
        while (true) {
            orbitAtIndex = this.getWestSolution();
            if (index == t || orbitAtIndex.join("") === this.coefficientsArray.join("")) {
                return orbitAtIndex;
            }
            this.varCoefficientsArray = null;

            this.varCoefficientsArray = orbitAtIndex;
            t++;
        }//while loop
    }//getOrbitAtIndex(index)

    printOrbitsInRange(range) {
        this.varCoefficientsArray = this.coefficientsArray;
        let t = 1;
        let orbitsInRange;
        while (range > 0) {
            orbitsInRange = this.getWestSolution();
            document.getElementById("printOrbits").value += t++ + ". " + orbitsInRange.join(" ") + String.fromCharCode(10);

            this.varCoefficientsArray = null;

            this.varCoefficientsArray = orbitsInRange;

            range--;

            if (this.coefficientsArray.join("") == this.varCoefficientsArray.join("")) {
                break;
            }
        } // while
    } // printOrbitsInRange()

    printAllOrbits() {
        this.varCoefficientsArray = this.coefficientsArray;

        let firstOrbit = this.getWestSolution();
        document.getElementById("printOrbits").value = 1 + ". " + firstOrbit.join(" ") + String.fromCharCode(10);

        this.varCoefficientsArray = null;

        this.varCoefficientsArray = firstOrbit;
        let orbitGen;
        let t = 2;
        while (true) {
            orbitGen = this.getWestSolution();

            if (firstOrbit.join("") == orbitGen.join("")) {
                break;
            }

            document.getElementById("printOrbits").value += t++ + ". " + orbitGen.join(" ") + String.fromCharCode(10);

            this.varCoefficientsArray = null;

            this.varCoefficientsArray = orbitGen;
        }
    } // printAllOrbits()

    getVarAlgorithm() {
        let openBrac = "";
        let closeBrac = "";
        let modSymbol = "";
        if (this.myModulo > 1) {
            modSymbol = "Mod " + this.myModulo;
            openBrac = "(", closeBrac = ")";
        }

        let varAlgoArray = new Array();
        for (let i = 0; i < this.len; i++) {
            // create paragraph element and a textContent
            let pformula = document.createElement("p");
            pformula.textContent = "$z_{" + (i + 1) + "} = " + openBrac + " A_{" + (i + 1) + "} - z_{" + i + "} - A_{" + i + "} " + closeBrac + " " + modSymbol + "$";
            varAlgoArray.push(pformula);
        } // for loop

        return varAlgoArray;
    } // getAlgorithm()

    getKis() {
        let k = new Array();
        for (let i = 0; i < this.len; i++) {
            // create paragraph element and a textContent
            let pki = document.createElement("p");
            pki.textContent = "$ k = " + (i + 1) + "$";
            k.push(pki);
        }
        return k;
    }

}


// CLASS CLASS CLASS CLASS CLASS
class InverseWest {

    setMessage(message) {
        this.originalText = message;
    }

    constructor(text) {

        this.text = text.toUpperCase();

        this.initText;

        this.modulo;
        this.strtIndex;
    }

    getWestInverseDiffusion(_RIndex) {

        if (this.isLetter(this.initText.charAt(0))) {

            this.modulo = 26;
            this.strtIndex = 65;

        } else if (this.isDigit(this.initText.charAt(0))) {

            this.modulo = 10;
            this.strtIndex = 48;

        }

        let msgLen = this.initText.length;
        let oddCheck = msgLen % 2;

        let textNsum = 0;
        let aski = 0;

        if (oddCheck == 1) {
            for (let i = 0; i < this.initText.length; i++) {
                if (i != _RIndex) {
                    aski = this.initText.charCodeAt(i) - this.strtIndex;
                    textNsum = ((textNsum - aski) % this.modulo + this.modulo) % this.modulo;
                } else {
                    continue;
                } // else 

            } // for loop
        } else {
            for (let i = 0; i < this.initText.length; i++) {
                aski = this.initText.charCodeAt(i) - this.strtIndex;
                textNsum = ((textNsum - aski) % this.modulo + this.modulo) % this.modulo;
            }  // for loop
        }


        let reconstructionSum;
        let discardedVal;

        if (oddCheck == 1) {
            discardedVal = (textNsum) % this.modulo;
        } else {
            reconstructionSum = (textNsum) % this.modulo;
        }

        let discardedCharAski = String.fromCharCode(discardedVal + this.strtIndex);

        let dChar = this.initText.split("");

        if (oddCheck == 1) {
            reconstructionSum = this.initText.charCodeAt(_RIndex) - this.strtIndex;
            dChar[_RIndex] = discardedCharAski;
        }

        // here the original diffused text is recovered
        let myStr = dChar.join("");
        //clear array
        dChar.splice(0, dChar.length);
        // InverseWest diffusion function definition
        let a1 = 0, z1 = reconstructionSum;
        let a2 = 0, z2 = 0;
        // diffusion function
        for (let j = 0; j < myStr.length; j++) {
            z2 = myStr.charCodeAt(j) - this.strtIndex;
            a2 = ((z2 + z1 + a1) % this.modulo + this.modulo) % this.modulo;
            dChar.push(String.fromCharCode(a2 + this.strtIndex));
            a1 = a2;
            z1 = z2;
        } // for loop for diffusion function
        return dChar.join("");
    }// getWestInverseDiffusion

    // get the first orbit of the iterated sequence
    getFirstOrbit(_RIndex) {
        this.initText = this.text;
        return this.getWestInverseDiffusion(_RIndex);
    }// first orbit

    // get orbit at specified index
    getOrbitAt(noOfIters, _RIndex) {
        this.initText = this.text;
        let i = 1;
        let orbitAt;
        while (true) {
            orbitAt = this.getWestInverseDiffusion(_RIndex);
            if (i == noOfIters || orbitAt === this.text) {
                return orbitAt;
            }
            this.initText = orbitAt;
            i++;
        }//while
    }// orbitAt

    // prints orbit from the first to the specified index
    printOrbitsInRange(range, _RIndex) {
        this.initText = this.text;
        let orbitsInRange = "";
        let i = 1;
        while (range > 0) {
            orbitsInRange = this.getWestInverseDiffusion(_RIndex);
            document.getElementById("printText").value += i++ + ". " + orbitsInRange + String.fromCharCode(10);
            this.initText = orbitsInRange;
            range--;
            if (orbitsInRange == this.text) {
                break;
            }
        }
    }// printOrbitsInRange

    // print all of the orbits 
    printAllOrbits(_RIndex) {
        this.initText = this.text;
        let firstOrbit = this.getWestInverseDiffusion(_RIndex);
        let firstOrbitOdd = firstOrbit;
        document.getElementById("printText").value += 1 + ". " + firstOrbit + String.fromCharCode(10);
        this.initText = firstOrbit;
        let orbitGen;
        let t = 2;
        while (true) {
            orbitGen = this.getWestInverseDiffusion(_RIndex);
            if (firstOrbit == orbitGen) {
                break;
            } else if (firstOrbitOdd == orbitGen) {
                break;
            }
            document.getElementById("printText").value += t++ + ". " + orbitGen + String.fromCharCode(10);
            this.initText = orbitGen;
        }
    }// print all orbit

    extractLettersFrom(text) {

        let extractedLetters = "";

        for (let i = 0; i < text.length; i++) {

            if (this.isLetter(text.charAt(i))) {
                extractedLetters = extractedLetters + text.charAt(i);
            } else {
                continue;
            }
        }

        return extractedLetters;
    }

    isLetter(myChar) {
        myChar = myChar.toUpperCase();
        let result = false;

        if (myChar.charCodeAt(0) >= 65 && myChar.charCodeAt(0) <= 90) {
            result = true;
        }

        return result;
    }

    extractDigitsFrom(text) {
        let extractedDigits = "";

        for (let i = 0; i < text.length; i++) {

            if (this.isDigit(text.charAt(i))) {
                extractedDigits = extractedDigits + text.charAt(i);
            } else {
                continue;
            }
        }

        return extractedDigits;
    }

    isDigit(myChar) {
        let result = false;
        if (myChar.charCodeAt(0) >= 48 && myChar.charCodeAt(0) <= 57) {

            result = true;
        }
        return result;
    }

}// class




//import {East} from './eastern.js';
// West class
class West {

    setMessage(message) {
        this.originalText = message;
    }

    constructor(text) {

        this.text = text.toUpperCase();

        this.initText;

        this.modulo;
        this.strtIndex;
    }

    getWestSum() {
        let textNsum = 0, textPsum = 0;
        let aski;
        for (let i = 0; i < this.initText.length; i++) {
            aski = this.initText.charCodeAt(i) - this.strtIndex;
            if (i % 2 == 0) {
                textPsum = ((textPsum + aski) % this.modulo + this.modulo) % this.modulo;
            } else {
                textNsum = ((textNsum - aski) % this.modulo + this.modulo) % this.modulo;
            }
        }// for loop for textNsum and textPsum
        let textTsum = (textNsum + textPsum) % this.modulo;
        return textTsum;
    }// getWestSum

    // West diffusion function
    getWestDiffusion(_RIndex) {

        if (this.isLetter(this.initText.charAt(0))) {

            this.modulo = 26;
            this.strtIndex = 65;

        } else if (this.isDigit(this.initText.charAt(0))) {

            this.modulo = 10;
            this.strtIndex = 48;

        }

        let textTsum = this.getWestSum();
        let a1 = 0, z1 = textTsum;
        let a2 = 0, z2 = 0;
        let dChar = new Array();
        // diffusion function
        for (let j = 0; j < this.initText.length; j++) {
            a2 = this.initText.charCodeAt(j) - this.strtIndex;
            z2 = ((a2 - z1 - a1) % this.modulo + this.modulo) % this.modulo;
            dChar.push(String.fromCharCode(z2 + this.strtIndex));
            a1 = a2;
            z1 = z2;
        } // for loop for diffusion function

        if (((_RIndex > -1) && (_RIndex < this.initText.length)) && (this.initText.length % 2 == 1)) {

            dChar[_RIndex] = String.fromCharCode(textTsum + this.strtIndex);

        }

        let westDiffusedText = dChar.join("");
        return westDiffusedText;
    }// getWestDiffusion

    // get the first orbit of the iterated sequence
    getFirstOrbit(_RIndex) {
        this.initText = this.text;
        return this.getWestDiffusion(_RIndex);
    }// first orbit

    // prints the last orbit of the iterated sequence
    /* getLastOrbit(){
        let west = new West(this.text);
        return west.getFirstOrbit();
    }
     */

    // get orbit at specified index
    getOrbitAt(noOfIters, _RIndex) {
        this.initText = this.text;
        let orbitAt = "";
        let i = 1;
        while (true) {
            orbitAt = this.getWestDiffusion(_RIndex);
            if (i == noOfIters || orbitAt === this.text) {
                return orbitAt;
            }
            this.initText = orbitAt;
            i++;
        }//while
    }// orbitAt

    // prints orbit from the first to the specified index
    printOrbitsInRange(range, _RIndex) {
        this.initText = this.text;
        let orbitsInRange = "";
        let i = 1;
        while (range > 0) {
            orbitsInRange = this.getWestDiffusion(_RIndex);
            document.getElementById("printText").value += i++ + ". " + orbitsInRange + String.fromCharCode(10);
            this.initText = orbitsInRange;
            range--;
            if (orbitsInRange === this.text) {
                break;
            }
        }
    }// printOrbitsInRange
    // print all of the orbits 
    printAllOrbits(_RIndex) {
        this.initText = this.text;
        let firstOrbit = "";
        let firstOrbitOdd = "";
        firstOrbit = this.getWestDiffusion(_RIndex);
        firstOrbitOdd = firstOrbit;
        document.getElementById("printText").value += 1 + ". " + firstOrbit + String.fromCharCode(10);
        this.initText = firstOrbit;
        let orbitGen = "";
        let t = 2;
        while (true) {
            orbitGen = this.getWestDiffusion(_RIndex);
            if (firstOrbit === orbitGen) {
                break;
            } else if (firstOrbitOdd === orbitGen) {
                break;
            }
            document.getElementById("printText").value += t++ + ". " + orbitGen + String.fromCharCode(10);
            this.initText = orbitGen;
        }
    }// print all orbit

    // prints texts that share same output i.e f(x) = f(y), x!=y
    printCollisions() {

        this.initText = this.text;

        if (this.initText.length % 2 === 1 && this.initText !== "") {
            let firstOrbit = this.getWestDiffusion();
            let sz = 0;
            if (this.isLetter(this.initText.charAt(0))) {

                this.modulo = 26;
                this.strtIndex = 65;
                //  sz = this.modulo - 1;

            } else if (this.isDigit(this.initText.charAt(0))) {

                this.modulo = 10;
                this.strtIndex = 48;
                // sz = this.modulo - 1;
            }

            let collisions = new Array();
            let textChars = new Array();

            let a1 = 0, z1 = 0;
            let a2 = 0, z2 = 0;
            // initializing the number of collision with 0 inclusive
            while (sz < this.modulo) {
                a1 = 0, z1 = sz;
                a2 = 0, z2 = 0;
                // function to compute collisions
                for (let j = 0; j < firstOrbit.length; j++) {
                    z2 = firstOrbit.charCodeAt(j) - this.strtIndex;
                    a2 = ((z2 + z1 + a1) % this.modulo + this.modulo) % this.modulo;
                    textChars.push(String.fromCharCode(a2 + this.strtIndex));
                    a1 = a2;
                    z1 = z2;
                } // for loop
                collisions.push(textChars.join(""));
                textChars.splice(0, firstOrbit.length);

                sz++;
            }// while loop
            for (let i = 0; i < this.modulo; i++) {
                document.getElementById("printText").value += i + 1 + ". " + collisions[i] + " ..." + i + String.fromCharCode(10);
            }
        } else {

            if (this.isLetter(this.initText[0])) {
                alert("The letters are even and therefore have no collisions");
            } else if (this.isDigit(this.initText[0])) {
                alert("The digits are even and therefore have no collisions");
            }

        }
    }// print collisions 

    extractLettersFrom(text) {

        let extractedLetters = "";

        for (let i = 0; i < text.length; i++) {

            if (this.isLetter(text.charAt(i))) {
                extractedLetters = extractedLetters + text.charAt(i);
            } else {
                continue;
            }
        }

        return extractedLetters;
    }

    isLetter(myChar) {
        myChar = myChar.toUpperCase();
        let result = false;

        if (myChar.charCodeAt(0) >= 65 && myChar.charCodeAt(0) <= 90) {
            result = true;
        }

        return result;
    }

    extractDigitsFrom(text) {
        let extractedDigits = "";

        for (let i = 0; i < text.length; i++) {

            if (this.isDigit(text.charAt(i))) {
                extractedDigits = extractedDigits + text.charAt(i);
            } else {
                continue;
            }
        }

        return extractedDigits;
    }

    isDigit(myChar) {
        let result = false;
        if (myChar.charCodeAt(0) >= 48 && myChar.charCodeAt(0) <= 57) {

            result = true;
        }
        return result;
    }

}// class



