export function handleMessage(input) {
  input = input.toLowerCase();

  if (input.includes("buzz")) {
    return "Buzz cut ✂️ Nice! 1 blade or 2 blade?";
  }

  if (input.includes("regular")) {
    return "Regular cut 💇‍♂️ short or medium?";
  }

  if (input.includes("1 blade") || input.includes("2 blade")) {
    return "Would you like shampoo 🧴 as well?";
  }

  if (input.includes("shampoo")) {
    return "Added shampoo! Your booking is complete ✅";
  }

  return "Welcome! Choose buzz cut or regular cut.";
}