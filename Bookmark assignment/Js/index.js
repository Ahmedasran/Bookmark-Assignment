// Global variables
var siteName = document.getElementById("bookmarkName")
var siteUrl = document.getElementById("bookmarkUrl")
var message = document.getElementById("boxInfo")
var submitBtn = document.getElementById("submitBtn")
var closesBtn = document.getElementById("closeBtn")
var validateName = document.getElementById("bookmarkName")

var sitesList = [];

if (localStorage.getItem("sitesList") != null) {
    sitesList = JSON.parse(localStorage.getItem("sitesList"))
    displaySite(sitesList)
}

// 1-Add func.
submitBtn.addEventListener("click", function () {
    addSite()
})
function addSite() {

    if (validationName() == true && validationUrl() == true) {
        var site = {
            name: siteName.value,
            url: siteUrl.value,
        };

        sitesList.push(site);
        localStorage.setItem("sitesList", JSON.stringify(sitesList));
        displaySite(sitesList);
        clearForm();

    }
    else {
        message.classList.remove("d-none")
    }
}

// 2-display func
function displaySite(list) {
    var cartona = ''
    for (var i = 0; i < list.length; i++) {
        cartona += ` <tr>
                    <td>${i + 1}</td>
                    <td>${list[i].name}</td>
                    <td>
                     <button class="btn btn-visit "><a href="${list[i].url}" target="_blank" data-index=""> <i
                class="fa-solid fa-eye pe-3"></i>Visit</a></button>
                    </td>
                    <td>
                        <button onclick="deleteSite(${i})" class="btn btn-delete pe-2" data-index=""><i class="fa-solid fa-trash-can"></i> Delete
                        </button>
                    </td>
                </tr>`

        // console.log(list[i].url);

    }
    document.getElementById("tableContent").innerHTML = cartona

}

// 3-clear func
function clearForm() {
    siteName.value = null;
    siteUrl.value = null;
    siteName.classList.remove("is-invalid")
    siteName.classList.remove("is-valid")
    siteUrl.classList.remove("is-invalid")
    siteUrl.classList.remove("is-valid")
}

// 4-delete site func
function deleteSite(index) {
    sitesList.splice(index, 1);
    localStorage.setItem("sitesList", JSON.stringify(sitesList));
    displaySite(sitesList);
}

// 5-search sites func
function searchSites(searchValue) {
    var searchedSites = [];
    for (var i = 0; i < sitesList.length; i++) {
        var item = sitesList[i];

        if (item.name.toLowerCase().includes(searchValue.toLowerCase())) {
            searchedSites.push(item)
        }
        displaySite(searchedSites)
    }

}

// 6-Validation Func
function validationName() {
    var text = siteName.value;
    var regex = /^[A-Z][a-zA-Z ]*$/;

    if (regex.test(text)) {
        siteName.classList.add("is-valid")
        siteName.classList.remove("is-invalid")
        return true;
    }
    else {
        siteName.classList.add("is-invalid")
        siteName.classList.remove("is-valid")
        return false
    }
}

function validationUrl() {
    var regexUrl = /^(www\.|http:\/\/|https:\/\/)[^\s]{2,}[\w]$/;
    var textUrl = siteUrl.value;

    if (regexUrl.test(textUrl)) {
        siteUrl.classList.add("is-valid")
        siteUrl.classList.remove("is-invalid")
        return true;
    }
    else {
        siteUrl.classList.add("is-invalid")
        siteUrl.classList.remove("is-valid")
        return false;
    }
}

// Close btn func
closesBtn.addEventListener("click", function () {
    closeBtn()
});
function closeBtn() {
    message.classList.add("d-none");
    message.classList.remove("d-block");

}





