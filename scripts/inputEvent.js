
    // --- Cache all elements so we don’t keep writing document.getElementById ---
const inputEl     = document.getElementById("input");
const outputEl    = document.getElementById("output");
const printTextEl = document.getElementById("printText");

const ltrsLenEl   = document.getElementById("ltrsLen");
const dgtsLenEl   = document.getElementById("dgtsLen");
const ltrsInvEl   = document.getElementById("ltrsInverse");
const dgtsInvEl   = document.getElementById("dgtsInverse");
const syncEl      = document.getElementById("sync");

// Labels
const indexLabelL = document.getElementById("indexLabelL");
const rangeLabelL = document.getElementById("rangeLabelL");
const _PLabelL    = document.getElementById("_PLabelL");

const indexLabelD = document.getElementById("indexLabelD");
const rangeLabelD = document.getElementById("rangeLabelD");
const _PLabelD    = document.getElementById("_PLabelD");

// --- Main listener ---
inputEl.addEventListener("input", () => {
  const currentInput = inputEl.value.trim();

  // Always update these first
  outputEl.value = currentInput;
  printTextEl.value = "";

  // Count letters and digits
  const lettersLen = extractLettersFrom(currentInput).length;
  const digitsLen  = extractDigitsFrom(currentInput).length;

  // Show lengths
  ltrsLenEl.textContent = "letters length: " + lettersLen;
  dgtsLenEl.textContent = "digits length: " + digitsLen;

  // Reset some things before applying rules
  syncEl.textContent = "";
  syncEl.style.color = "";
  ltrsInvEl.textContent = "";
  dgtsInvEl.textContent = "";

  // --- CASE 1: Both odd ---
  if (lettersLen % 2 === 1 && digitsLen % 2 === 1) {
    // Both lengths are odd → fully synchronized → GREEN
    ltrsLenEl.style.color = "green";
    dgtsLenEl.style.color = "green";
    syncEl.style.color = "green";
    syncEl.innerHTML = 'Inverse SYNCHRONIZED: <a class="syncInvLink" href="../NEWS_diffusion/northOdd_diffusion.html">NorthOdd</a>';

  // --- CASE 2: Both even (non-zero) ---
  } else if (lettersLen > 0 && lettersLen % 2 === 0 && digitsLen > 0 && digitsLen % 2 === 0) {
    // Both lengths are even and not zero → synchronized → GREEN
    ltrsLenEl.style.color = "green";
    dgtsLenEl.style.color = "green";
    syncEl.style.color = "green";
    syncEl.innerHTML = 'Inverse SYNCHRONIZED: <a class="syncInvLink" href="../NEWS_diffusion/south_diffusion.html">South</a>';

  // --- CASE 3: One odd, one even ---
  } else if (
    (lettersLen % 2 === 1 && digitsLen % 2 === 0 && digitsLen !== 0) ||
    (lettersLen % 2 === 0 && lettersLen !== 0 && digitsLen % 2 === 1)
  ) {
    // Mismatch → NOT synchronized → RED warning
    ltrsLenEl.style.color = "red";
    dgtsLenEl.style.color = "red";
    syncEl.style.color = "red";
    syncEl.textContent = "Inverse Not SYNCHRONIZED: add a letter or digit";

  // --- CASE 4: Handle letters/digits separately ---
  } else {
    // ---- Letters ----
    if (lettersLen % 2 === 1) {
      // Odd number of letters → NorthOdd
      ltrsLenEl.style.color = "green";
      ltrsInvEl.innerHTML = 'Letters Inverse: <a class="onlyOdd" href="../NEWS_diffusion/northOdd_diffusion.html">NorthOdd</a>';
      ltrsInvEl.style.color = "green";
    } else if (lettersLen % 2 === 0 && lettersLen !== 0) {
      // Even number of letters (not zero) → South
      ltrsLenEl.style.color = "green";
      ltrsInvEl.innerHTML = 'Letters Inverse: <a class="syncInvLink" href="../NEWS_diffusion/south_diffusion.html">South</a>';
      ltrsInvEl.style.color = "green";
    } else {
      // No letters
      ltrsLenEl.style.color = "";
    }

    // ---- Digits ----
    if (digitsLen % 2 === 1) {
      // Odd number of digits → NorthOdd
      dgtsLenEl.style.color = "green";
      dgtsInvEl.innerHTML = 'Digits Inverse: <a class="onlyOdd" href="../NEWS_diffusion/northOdd_diffusion.html">NorthOdd</a>';
      dgtsInvEl.style.color = "green";
    } else if (digitsLen % 2 === 0 && digitsLen !== 0) {
      // Even number of digits (not zero) → South
      dgtsLenEl.style.color = "green";
      dgtsInvEl.innerHTML = 'Digits Inverse: <a class="syncInvLink" href="../NEWS_diffusion/south_diffusion.html">South</a>';
      dgtsInvEl.style.color = "green";
    } else {
      // No digits
      dgtsLenEl.style.color = "";
    }
  }

  // --- Show/hide labels ---
  indexLabelL.style.display = lettersLen > 0 ? "inline-block" : "none";
  rangeLabelL.style.display = lettersLen > 0 ? "inline-block" : "none";
  _PLabelL.style.display    = lettersLen % 2 === 1 ? "inline-block" : "none";

  indexLabelD.style.display = digitsLen > 0 ? "inline-block" : "none";
  rangeLabelD.style.display = digitsLen > 0 ? "inline-block" : "none";
  _PLabelD.style.display    = digitsLen % 2 === 1 ? "inline-block" : "none";

  // --- Stop any existing interval (cleanup) ---
  if (typeof myInterval !== "undefined") {
    clearInterval(myInterval);
  }
});
