let currentState = welcoming;

export function handleInput(sInput) {
  return currentState(sInput);
}

export function clearInput(){
  currentState = welcoming;  
}

function welcoming() {
  let aReturn = [];
  currentState = choosingService;
  aReturn.push("Welcome to Glow Studio ✨");
  aReturn.push("Would you like a buzz cut or a regular cut?");
  return aReturn;
}

function choosingService(sInput) {
  let aReturn = [];
  sInput = sInput.toLowerCase();

  if (sInput.includes("buzz")) {
    currentState = choosingBuzz;
    aReturn.push("Great choice ✂️");
    aReturn.push("Would you like a 1 blade or 2 blade?");
  } else if (sInput.includes("regular")) {
    currentState = choosingRegular;
    aReturn.push("Nice 👍");
    aReturn.push("Do you want short or medium length?");
  } else {
    aReturn.push("Please choose buzz cut or regular cut.");
  }

  return aReturn;
}

function choosingBuzz(sInput) {
  let aReturn = [];
  currentState = upsell;
  aReturn.push(`Buzz cut with ${sInput} selected.`);
  aReturn.push("Would you like to add shampoo 🧴?");
  return aReturn;
}

function choosingRegular(sInput) {
  let aReturn = [];
  currentState = upsell;
  aReturn.push(`Regular cut (${sInput}) selected.`);
  aReturn.push("Would you like to add shampoo 🧴?");
  return aReturn;
}

function upsell(sInput) {
  let aReturn = [];
  currentState = welcoming;

  if (sInput.toLowerCase().startsWith('y')) {
    aReturn.push("Shampoo added 🧴");
    aReturn.push("Your appointment is booked!");
  } else {
    aReturn.push("No problem!");
    aReturn.push("Your appointment is booked!");
  }

  return aReturn;
}