    const GeneratePassword = () => {
        const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const lower = "abcdefghijklmnopqrstuvwxyz";
  const nums = "0123456789";
  const sym = "!@#$%^&*()_+-={}[]<>?";
  
  let characters = "";

  
  if (includeUppercase) {
    characters += upper;
  }

  if (includeLowercase) {
    characters += lower;
  }

  if (includeNumbers) {
    characters += nums;
  }

  if (includeSymbols) {
    characters += sym;
  }

  
  if (characters === "") {
    alert("Please select at least one option!");
    return;
  }

  
  let generatedPassword = "";

  
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * characters.length);
    generatedPassword += characters[randomIndex];
  }

  
  setPassword(generatedPassword);
};
export default GeneratePassword;
    