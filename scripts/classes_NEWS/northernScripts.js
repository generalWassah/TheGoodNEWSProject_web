/* combined classes */

// CLASS CLASS CLASS CLASS CLASS
class NorthHLDE {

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

    // gets Palestine sum of coefficients
    getNorthReconstructionSum() {

        let plusSign = "";
        let signAOpen = "", signAClose = "";
        let sum = "";
        let sum2 = "";
        let _NDSum = 0;
        let _NorthReconstructionSum = 0;
        for (let i = 0; i < this.len; i++) {
            if (this.myModulo > 1) {
                _NorthReconstructionSum = ((_NorthReconstructionSum + this.varCoefficientsArray[i]) % this.myModulo + this.myModulo) % this.myModulo;
                _NDSum = _NDSum + this.varCoefficientsArray[i];

            } else {
                _NorthReconstructionSum = _NorthReconstructionSum + this.varCoefficientsArray[i];
            }

            if (i > 0) {
                plusSign = " + ";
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
                    modSymbol = "Mod " + this.myModulo + " = ";
                    closeBrac = ")";
                    sum2 = "(" + _NDSum + ") Mod " + this.myModulo;
                }

                sum = " = " + _NorthReconstructionSum;

            }// parent if

            this.z0.push(openBrac + plusSign + signAOpen + this.varCoefficientsArray[i] + signAClose + closeBrac + " " + modSymbol + " " + sum2 + sum);

        } // for loop
        return _NorthReconstructionSum;
    } // getNorthReconstructionSum()

    // get the solution of the HLDE using the North algorithm
    getNorthSolution() {
        // array to store the solution of xi's
        let _NorthSolutionArray = new Array();
        let a1 = 0, z1 = this.getNorthReconstructionSum();
        let a2 = 0, z2 = 0;
        let val = "";
        // function
        for (let i = 0; i < this.len; i++) {

            if (this.myModulo > 1) {
                a2 = this.varCoefficientsArray[i];
                z2 = ((-a2 + z1 - a1) % this.myModulo + this.myModulo) % this.myModulo;
                val = z2.toString().padStart(this.myModulo.toString().length - 1, '0');
            } else {
                a2 = this.varCoefficientsArray[i];
                z2 = -a2 + z1 - a1;
                val = z2;
            }

            _NorthSolutionArray.push(val);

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
            p.textContent = "$" + "z_{" + (i + 1) + "} = " + openBrac + "-" + signA2Open + a2 + signA2Close + " + " + signXOpen + z1 + signXClose + "-" + signA1Open + a1 + signA1Close + closeBrac + " " + modSymbol + " = " + val + "$";
            this.numAlgoArray.push(p);
            a1 = a2;
            z1 = z2;
        } // for loop
        return _NorthSolutionArray;
    } // getNorthSolution()

    getFirstOrbit() {

        return this.getNorthSolution();
    } // getFirstOrbit()

    getOrbitAtIndex(index) {
        this.varCoefficientsArray = this.coefficientsArray;
        let orbitAtIndex;
        let t = 1;
        while (true) {
            orbitAtIndex = this.getNorthSolution();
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
            orbitsInRange = this.getNorthSolution();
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

        let firstOrbit = this.getNorthSolution();
        document.getElementById("printOrbits").value = 1 + ". " + firstOrbit.join(" ") + String.fromCharCode(10);

        this.varCoefficientsArray = null;

        this.varCoefficientsArray = firstOrbit;
        let orbitGen;
        let t = 2;
        while (true) {
            orbitGen = this.getNorthSolution();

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
            pformula.textContent = "$z_{" + (i + 1) + "} = " + openBrac + "- A_{" + (i + 1) + "} + z_{" + i + "} - A_{" + i + "} " + closeBrac + " " + modSymbol + "$";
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

}// CLASS CLASS CLASS CLASS CLASS



// CLASS CLASS CLASS CLASS CLASS
class InverseNorth {

    setMessage(message) {
        this.originalText = message;
    }

    constructor(text) {

        this.text = text.toUpperCase();

        this.initText = this.text;

        this.modulo;
        this.strtIndex;
    }

    getNorthInverseDiffusion(_RIndex) {

        if (this.isLetter(this.initText.charAt(0))) {

            this.modulo = 26;
            this.strtIndex = 65;

        } else if (this.isDigit(this.initText.charAt(0))) {

            this.modulo = 10;
            this.strtIndex = 48;

        }

        let text1Sum = 0, text2Sum = 0;
        let textTsum = 0;

        let msgLen = this.initText.length;
        let oddCheck = msgLen % 2;

        let mySign = 1;
        if (oddCheck == 1) {
            if (_RIndex % 2 == 0) {
                mySign = -1;
            } else {
                mySign = 1;
            }
        }
        // left sum

        let aski = 0;
        if (oddCheck == 1) {
            // revover missing value
            for (let i = 0; i < this.initText.length; i++) {
                if (i != _RIndex) {
                    aski = this.initText.charCodeAt(i) - this.strtIndex;
                    if (i % 2 == 0) {
                        text1Sum = ((text1Sum + (mySign) * aski) % this.modulo + this.modulo) % this.modulo;
                    } else {
                        text2Sum = ((text2Sum - (mySign) * aski) % this.modulo + this.modulo) % this.modulo;
                    }
                    /*if*/
                } else {
                    continue;
                } // else for if

            }// for loop
        } else { //Even check
            //recover Palestine sum
            for (let i = 0; i < this.initText.length; i++) {

                aski = this.initText.charCodeAt(i) - this.strtIndex;
                if (i % 2 == 0) {
                    text1Sum = ((text1Sum + (mySign) * aski) % this.modulo + this.modulo) % this.modulo;
                } else {
                    text2Sum = ((text2Sum - (mySign) * aski) % this.modulo + this.modulo) % this.modulo;
                }

            }// for loop
        } //else oddCheck
        let reconstructionSum;
        let discardedVal;
        if (oddCheck == 1) {
            discardedVal = (text1Sum + text2Sum) % this.modulo;
        } else {
            reconstructionSum = (text1Sum + text2Sum) % this.modulo;
        }

        let discardedCharAski = String.fromCharCode(discardedVal + this.strtIndex);

        let dChar = this.initText.split("");
        if (oddCheck == 1) {
            reconstructionSum = this.initText.charCodeAt(_RIndex) - this.strtIndex;
            dChar[_RIndex] = discardedCharAski;
        }

        let myStr = dChar.join("");
        //clear array
        dChar.splice(0, dChar.length);
        // InverseNorth diffusion function definition
        let a1 = 0, z1 = reconstructionSum;
        let a2 = 0, z2 = 0;
        //let myStr = dChar.join("");
        // diffusion function
        for (let j = 0; j < myStr.length; j++) {
            z2 = myStr.charCodeAt(j) - this.strtIndex;
            a2 = ((-z2 + z1 - a1) % this.modulo + this.modulo) % this.modulo;
            dChar.push(String.fromCharCode(a2 + this.strtIndex));
            a1 = a2;
            z1 = z2;
        } // for loop for diffusion function

        return dChar.join("");
    }// getDiffusedText

    // get the first orbit of the iterated sequence
    getFirstOrbit(_RIndex) {
        this.initText = this.text;
        return this.getNorthInverseDiffusion(_RIndex);
    }// first orbit

    // get orbit at specified index
    getOrbitAt(noOfIters, _RIndex) {
        this.initText = this.text;
        let i = 1;
        while (true) {
            let orbitAt = this.getNorthInverseDiffusion(_RIndex);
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
            orbitsInRange = this.getNorthInverseDiffusion(_RIndex);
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
        let firstOrbit = this.getNorthInverseDiffusion(_RIndex);
        let firstOrbitOdd = firstOrbit;
        document.getElementById("printText").value += 1 + ". " + firstOrbit + String.fromCharCode(10);
        this.initText = firstOrbit;
        let t = 2;
        while (true) {
            let orbitGen = this.getNorthInverseDiffusion(_RIndex);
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

}// CLASS CLASS CLASS CLASS CLASS


// CLASS CLASS CLASS CLASS CLASS
class North {

    setMessage(message) {
        this.originalText = message;
    }

    constructor(text) {

        this.text = text.toUpperCase();

        this.initText = this.text;

        this.modulo;
        this.strtIndex;
    }

    getNorthSum() {

        let textPsum = 0;
        for (let i = 0; i < this.initText.length; i++) {
            let aski = this.initText.charCodeAt(i) - this.strtIndex;
            textPsum = ((textPsum + aski) % this.modulo + this.modulo) % this.modulo;
        }// for loop for textNsum
        return textPsum;
    }// getNorthSum

    // North diffusion function definition
    getNorthDiffusion(_RIndex) {

        if (this.isLetter(this.initText.charAt(0))) {

            this.modulo = 26;
            this.strtIndex = 65;

        } else if (this.isDigit(this.initText.charAt(0))) {

            this.modulo = 10;
            this.strtIndex = 48;

        }

        let textPsum = this.getNorthSum();
        let a1 = 0, z1 = textPsum;
        let a2, z2;
        let dChar = new Array();
        // diffusion function
        for (let j = 0; j < this.initText.length; j++) {
            let a2 = this.initText.charCodeAt(j) - this.strtIndex;
            let z2 = ((-a2 + z1 - a1) % this.modulo + this.modulo) % this.modulo;
            dChar.push(String.fromCharCode(z2 + this.strtIndex));
            z1 = z2;
            a1 = a2;
        } // for loop for diffusion function

        if (((_RIndex > -1) && (_RIndex < this.initText.length)) && (this.initText.length % 2 == 1)) {

            dChar[_RIndex] = String.fromCharCode(textPsum + this.strtIndex);

        }
        let northDiffusedText = dChar.join("");
        return northDiffusedText;
    }// getDiffusedText

    // get the first orbit of the iterated sequence
    getFirstOrbit(_RIndex) {
        this.initText = this.text;
        return this.getNorthDiffusion(_RIndex);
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
            orbitAt = this.getNorthDiffusion(_RIndex);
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
        let orbitsInRange;
        let i = 1;
        while (range > 0) {
            orbitsInRange = this.getNorthDiffusion(_RIndex);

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
        firstOrbit = this.getNorthDiffusion(_RIndex);
        firstOrbitOdd = firstOrbit;
        document.getElementById("printText").value += 1 + ". " + firstOrbit + String.fromCharCode(10);
        this.initText = firstOrbit;
        let orbitGen = "";
        let t = 2;
        while (true) {
            orbitGen = this.getNorthDiffusion(_RIndex);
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


        if (this.initText.length % 2 == 1 && this.initText !== "") {

            let firstOrbit = this.getNorthDiffusion();
            let sz = 0;
            if (this.isLetter(this.initText.charAt(0))) {

                this.modulo = 26;
                this.strtIndex = 65;
                //  sz = this.modulo - 1;

            } else if (this.isDigit(this.initText.charAt(0))) {

                this.modulo = 10;
                this.strtIndex = 48;
                //  sz = this.modulo - 1;

            }
            let collisions = new Array();
            let textChars = new Array();

            // initializing the number of collision which equals the modulo
            while (sz < this.modulo) {
                let a1 = 0, z1 = sz;
                let a2 = 0, z2 = 0;

                // method to compute collisions
                for (let j = 0; j < firstOrbit.length; j++) {
                    z2 = firstOrbit.charCodeAt(j) - this.strtIndex;
                    a2 = ((-z2 + z1 - a1) % this.modulo + this.modulo) % this.modulo;
                    textChars.push(String.fromCharCode(a2 + this.strtIndex));
                    a1 = a2;
                    z1 = z2;
                } //  loop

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

} // CLASS


