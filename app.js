const form = document.querySelector('form');
const result = document.querySelector('.result');
form.addEventListener('submit', (e) => {
    e.preventDefault();
    getWordInfo(form.elements[0].value) //input value
})
const getWordInfo = async (word) => {
    // alert('Fetching info for: ' + word);
    const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`)
    const data = await response.json()
    let definitions = data[0].meanings[0].definitions[0]
    result.innerHTML = `
    <h2><strong>Word:</strong>${data[0].word}</h2>
    <p><strong>Part of Speech:</strong>${data[0].meanings[0].partOfSpeech}</p>
    <p><strong>Meaning:</strong>${definitions.definition === undefined ? 'No definition available' : definitions.definition}</p>
    <p><strong>Example:</strong>${definitions.example === undefined ? 'NO Example Available ' : definitions.example}</p>
    <p><strong>Antonyms:</strong></p>
    `
    //fething Antonyms
    if (definitions.antonyms.length === 0) {
        result.innerHTML += `<span>No Antonyms Available</span>`
    }
    else {
        for (let i = 0; i < definitions.antonyms.length; i++) {
            result.innerHTML += `<li>${definitions.antonyms[i]}</li>`
        }
    }

    console.log(data);
}