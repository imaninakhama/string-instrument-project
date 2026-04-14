function getInstrument(name){
    let output = document.getElementById("output");

    output.innerHTML = "<p> Loading...<p>";

    fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${name}`)
    .then(respnse => respnse.json())
    .then(data => {
        let image = data.thumbnail ? data.thumbnail.source : "";

        output.innerHTML = `
        <h2>${data.title}<h2>
        <p>${data.extract}<p>
        ${image ? `<img src="${image}" width="250">` : ""}
        `;
    } )

    .catch(error =>{
        output.innerHTML = "<p> loading failed<p>"
    });

}
