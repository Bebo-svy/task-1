function bomb(str) {
  if (str.toLowerCase().includes("bomb")) {
    return "Duck!!!";
  } else {
    return "There is no bomb, relax.";
  }
}




















function isPrefix(word, prefix) {
  return word.startsWith(prefix.slice(0, -1));
}

function isSuffix(word, suffix) {
  return word.endsWith(suffix.slice(1));
}


















function findNemo(sentence) {
  const words = sentence.split(" ");
  const index = words.indexOf("Nemo");

  if (index === -1) {
    return "I can't find Nemo :(";
  }
  return `I found Nemo at ${index + 1}!`;
}








function capMe(arr) {
  return arr.map(name => name.charAt(0).toUpperCase() + name.slice(1).toLowerCase());
}