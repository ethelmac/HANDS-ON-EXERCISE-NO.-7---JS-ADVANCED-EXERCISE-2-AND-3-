const btnInsertUpdate = document.getElementById("btnInsertUpdate");
const btnClearItems = document.getElementById("btnClearItems");
const btnClear = document.getElementById("btnClear");
const tblRecords = document.getElementById("tblRecords");
const sortSelect = document.getElementById("sortSelect");
const btnSaveLocal = document.getElementById("btnSaveLocal");

let arrRecords = [];
const tblTHsLabels = ["First Name", "Middle Name", "Last Name", "Age", "Action"];

// ON REFRESH: Load only what was explicitly saved
window.onload = () => {
    const savedData = localStorage.getItem("mySavedRecords");
    if (savedData) {
        arrRecords = JSON.parse(savedData);
        iterateRecords();
    }
    checkStatus();
};

// SAVE TO LOCAL STORAGE: Only persists when this is clicked
btnSaveLocal.addEventListener("click", () => {
    localStorage.setItem("mySavedRecords", JSON.stringify(arrRecords));
    alert("Records saved! They will now persist after a refresh.");
});

// SORTING LOGIC
sortSelect.addEventListener("change", () => {
    const val = sortSelect.value;
    if (val === "name") {
        arrRecords.sort((a, b) => a.lname.localeCompare(b.lname));
    } else if (val === "age") {
        arrRecords.sort((a, b) => a.age - b.age);
    }
    iterateRecords();
});

function checkStatus() {
    const status = document.getElementById("status");
    if (arrRecords.length == 0) {
        status.style.display = "inline";
        status.innerHTML = "No Records...";
    } else {
        status.style.display = "none";
    }
}

btnInsertUpdate.addEventListener("click", () => {
    const inputTxt = document.getElementsByTagName("input");

    for (const txt of inputTxt) {
        if (txt.value.trim() == "") {
            alert("Please complete all the text inputs!");
            return;
        }
    }

    if (btnInsertUpdate.value == "insert") {
        let infoRecord = {
            fname: inputTxt[0].value,
            mname: inputTxt[1].value,
            lname: inputTxt[2].value,
            age: parseInt(inputTxt[3].value)
        };
        arrRecords.push(infoRecord);
    } else {
        let idx = parseInt(btnInsertUpdate.value);
        arrRecords[idx].fname = inputTxt[0].value;
        arrRecords[idx].mname = inputTxt[1].value;
        arrRecords[idx].lname = inputTxt[2].value;
        arrRecords[idx].age = parseInt(inputTxt[3].value);

        btnInsertUpdate.innerHTML = "Insert";
        btnInsertUpdate.value = "insert";
    }

    for (const txt of inputTxt) { txt.value = ""; }
    iterateRecords();
});

btnClear.addEventListener("click", () => {
    const inputTxt = document.getElementsByTagName("input");
    for (const txt of inputTxt) { txt.value = ""; }
    btnInsertUpdate.innerHTML = "Insert";
    btnInsertUpdate.value = "insert";
});

btnClearItems.addEventListener("click", () => {
    arrRecords = [];
    localStorage.removeItem("mySavedRecords"); // Clears storage too
    iterateRecords();
});

function iterateRecords() {
    while (tblRecords.hasChildNodes()) {
        tblRecords.removeChild(tblRecords.firstChild);
    }

    checkStatus();

    if (arrRecords.length > 0) {
        const tblHeader = document.createElement("thead");
        const tblHeaderRow = document.createElement("tr");
        tblHeaderRow.style.borderTop = "1px solid black";
        tblHeaderRow.style.borderBottom = "1px solid black";

        tblTHsLabels.forEach((label, i) => {
            const th = document.createElement("th");
            th.style.padding = "5px";
            if (i < 4) th.style.borderRight = "1px solid black";
            th.innerHTML = label;
            tblHeaderRow.appendChild(th);
        });

        tblHeader.appendChild(tblHeaderRow);
        tblRecords.appendChild(tblHeader);

        const tblBody = document.createElement("tbody");
        arrRecords.forEach((rec, i) => {
            const tr = document.createElement("tr");
            tr.style.borderBottom = "1px solid black";

            tr.innerHTML = `
                <td style="border-right:1px solid black; padding:10px;">${rec.fname}</td>
                <td style="border-right:1px solid black; padding:10px;">${rec.mname}</td>
                <td style="border-right:1px solid black; padding:10px;">${rec.lname}</td>
                <td style="border-right:1px solid black; padding:10px;">${rec.age}</td>
                <td style="padding:10px;">
                    <button onclick="deleteData(${i})">Delete</button>
                    <button onclick="updateData(${i})">Edit</button>
                </td>
            `;
            tblBody.appendChild(tr);
        });
        tblRecords.appendChild(tblBody);
    }
}

// Global scope functions for button clicks
window.deleteData = (i) => {
    arrRecords.splice(i, 1);
    iterateRecords();
};

window.updateData = (i) => {
    const inputTxt = document.getElementsByTagName("input");
    inputTxt[0].value = arrRecords[i].fname;
    inputTxt[1].value = arrRecords[i].mname;
    inputTxt[2].value = arrRecords[i].lname;
    inputTxt[3].value = arrRecords[i].age;

    btnInsertUpdate.innerHTML = "Update";
    btnInsertUpdate.value = `${i}`;
};