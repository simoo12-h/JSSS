let mood = "create";
let tmp;
function Clock() {
    const now = new Date();
    const hours = now.getHours().toString().padStart(2, 0);
    const minutes = now.getMinutes().toString().padStart(2, 0);
    const seconds = now.getSeconds().toString().padStart(2, 0);
    const timeset = `${hours}:${minutes}:${seconds}`;
    document.getElementById("clock").textContent = timeset;
}
Clock();
setInterval(Clock, 100)

// event for input
sitelink.addEventListener("keydown", (event) => {
    if(event.key === "Enter"){
        add();
    }
});

window.addEventListener("keydown", function(even) {
    if (even.key === "Escape") {
        hideform();
    }
});
window.addEventListener("keydown", function(even) {
    if (even.key === "ArrowUp") {
        showform();
    }
});

// function showForm and hideForm
function showform() {
    document.getElementById("formulaire").style.display = "block"
}
function hideform() {
    document.getElementById("formulaire").style.display = "none"
}


// Showing Icons
function showicons() {
    data = JSON.parse(localStorage.getItem("data")) || [];
    let txt = ""
    data.forEach(icon => {
        let domain = new URL(icon.Link).hostname;
        icon.icon = `https://www.google.com/s2/favicons?domain=${domain}&sz=64`;
        txt += `
    <a onmouseenter="playSound()" href="${icon.Link}">
    <button  id="supprimer" onclick="event.preventDefault(); event.stopPropagation(); Delete(${data.indexOf(icon)})">x</button>

     <button id="modifier"
    onclick="event.preventDefault(); event.stopPropagation(); Edit(${data.indexOf(icon)})">
    edit
    </button>

        <img src="${icon.icon}">
        <h4>${icon.Title}</h4>
        </a>`
    });
    document.getElementById("liens").innerHTML = txt;
};
showicons();


// Adding icons
function add() {
    data = JSON.parse(localStorage.getItem("data")) || [];

    let sitelink = document.getElementById('sitelink').value;

    if (!sitelink.startsWith("https://") && !sitelink.startsWith("http://")) {
        sitelink = "https://" + sitelink;
    }
    let domain = new URL(sitelink).hostname;
    let item = {
        "Title": domain,
        "Link": sitelink,
        "icon": ""
    };

    if (mood == 'create') {
        data.push(item);
    } else {
        data[tmp] = item;
        mood = "create";
    }

    localStorage.setItem("data", JSON.stringify(data));
    hideform()
    showicons();
    clearInput()

};
// delete icons

let Delete = i => {
    data = JSON.parse(localStorage.getItem("data")) || [];
    data.splice(i, 1);
    localStorage.setItem("data", JSON.stringify(data));
    showicons();

}

// clearInput

function clearInput() {
    sitelink.value = "";
}

// funtion update

function Edit(i) {

    data = JSON.parse(localStorage.getItem("data")) || [];

    document.getElementById("sitelink").value = data[i].Link;

    tmp = i;
    mood = "update";

    showform();

}

// function search
let Search = document.getElementById("Search");
Search.onkeyup = function () {
    let value = Search.value.toLowerCase();
    let txt = ""
    data.forEach(icon => {
        let domain = new URL(icon.Link).hostname;
        if (icon.Title.toLowerCase().includes(value)){
        icon.icon = `https://www.google.com/s2/favicons?domain=${domain}&sz=64`;
        txt += `
    <a onmouseenter="playSound()" href="${icon.Link}">
    <button  id="supprimer" onclick="event.preventDefault(); event.stopPropagation(); Delete(${data.indexOf(icon)})">x</button>

     <button id="modifier"
    onclick="event.preventDefault(); event.stopPropagation();Edit(${data.indexOf(icon)})">
    edit
    </button>

        <img src="${icon.icon}">
        <h4>${icon.Title}</h4>
        </a>`
        }
    });
    document.getElementById("liens").innerHTML = txt;
    
}