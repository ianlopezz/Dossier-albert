const url = "https://opendata-ajuntament.barcelona.cat/resources/bcn/EstadisticaPadro/pad/2024/2024_pad_m_cognom.json"; //DATASET UTILITZAT AJUNTAMENT DE BARCEONA//

fetch(url) //API UTILITZADA//
    .then(response => {
        if (!response.ok) {
            throw new Error("Error al descarregar les dades: " + response.status);
        }
        return response.json();
    })
    .then(data => {
        mostrarTaula(data);
    })
    .catch(error => {
        document.getElementById("content").textContent = error;
    });

function mostrarTaula(data) {
    const content = document.getElementById("content");

    let table = document.createElement("table");

    let thead = document.createElement("thead");
    let headerRow = document.createElement("tr");

    
    let keys = Object.keys(data[0] || {});
    keys.forEach(key => {
        let th = document.createElement("th");
        th.textContent = key;
        headerRow.appendChild(th);
    });
    thead.appendChild(headerRow);
    table.appendChild(thead);

    let tbody = document.createElement("tbody");
    data.forEach(item => {
        let row = document.createElement("tr");
        keys.forEach(key => {
            let td = document.createElement("td");
            td.textContent = item[key];
            row.appendChild(td);
        });
        tbody.appendChild(row);
    });
    table.appendChild(tbody);

    content.appendChild(table);
}

// Fonts consultades:


//   https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API
  // https://opendata-ajuntament.barcelona.cat //