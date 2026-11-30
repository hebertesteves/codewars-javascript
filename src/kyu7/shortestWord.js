function findShort(s){
    const words = s.split(" ");
    words.sort((a, b) => a.length - b.length);
    return words[0].length;
}

console.log(findShort("bitcoin take over the world maybe who knows perhaps"));
