var Bname = document.getElementById("name");
var Burl =document.getElementById("Burl");


var allproduct =[];

if(localStorage.getItem("products")){
    
    allproduct =JSON.parse(localStorage.getItem("products"))
    playdata()
}

function addproduct(){
    if(!validate()) {
        return;
    }
    var product={
        name : Bname.value ,
        url : Burl.value,
    }

    allproduct.push(product);
    
    playdata()


    localStorage.setItem("products" , JSON.stringify(allproduct));
}



function playdata(){

    var cartona ="" ;
    for(var i = 0 ; i< allproduct.length ; i++){

        cartona += `
               <tr>
      <th scope="row">${i}</th>
      <td>${allproduct[i].name}</td>
      <td><a class="col-md-3" href="${allproduct[i].url}" target="_blank">
                <button class="btn btn-success">visit</button>
            </a></td>
      <td>  <button class=" btn btn-danger" onclick=" datadelete(${i})">delete</button></td>
    </tr>


        `
    }
    document.getElementById("data").innerHTML =cartona;
}


function datadelete(index){

    allproduct.splice(index , 1 )
    localStorage.setItem("products" , JSON.stringify(allproduct));
    playdata()
}

function validate() {
    var isValid = true;
    var errors = [];

    
    Bname.classList.remove("is-invalid");
    Burl.classList.remove("is-invalid");

    
    if (Bname.value.trim().length < 3) {
        isValid = false;
        errors.push("Site name must contain at least 3 characters");
        Bname.classList.add("is-invalid"); // highlight red border
    }

    
    const urlpattern = /^(https?:\/\/)([\w.-]+)\.([a-z]{2,})(\/.*)?$/i;

    if (!urlpattern.test(Burl.value.trim())) {
        isValid = false;
        errors.push("Site URL must be a valid one");
        Burl.classList.add("is-invalid");
    }

    if (!isValid) {
        document.getElementById("teta").innerHTML = `
            <h5 class="modal-titel mb-3">Site Name or URL is not valid. Please follow the rules below:</h5>
            <ul>
                ${errors.map(err => `<li><i class="fa-solid fa-circle-arrow-right me-3"></i>${err}</li>`).join("")}
            </ul>
        `;
        var errormodal = new bootstrap.Modal(document.getElementById("Bmodal"));
        errormodal.show();
    }

    return isValid;
}