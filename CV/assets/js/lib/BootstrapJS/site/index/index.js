const inputName = document.getElementById("nombre");
const inputTitulo = document.getElementById("Titulo");
const inputemail = document.getElementById("email");
const inputtelefono = document.getElementById("telefono");
const inputNacimiento = document.getElementById("Nacimiento");
const inputLinkedIn = document.getElementById("LinkedIn");
const inputSelect = document.getElementById("Skill");
const inputHabilidad = document.getElementById("habilidad");
const inputSoftware = document.getElementById("Software");
const inputFramework = document.getElementById("Framework");
const inputIdioma = document.getElementById("Idioma");
const inputSelect2 = document.getElementById("idioma2");
const inputresumen = document.getElementById("resumen");
const inputEvento = document.getElementById("Evento");
const inputDATE1 = document.getElementById("DATE1");
const inputDATE2 = document.getElementById("DATE2");
const inputeducacion = document.getElementById("educacion");
const inputDATEEducacion = document.getElementById("DATEEducacion");
const inputDATEEducacion2 = document.getElementById("DATEEducacion2");
const inputCertificacion = document.getElementById("Certificacion");
const inputCertificacion1 = document.getElementById("Certificacion1");
const inputCertificacion2 = document.getElementById("Certificacion2");

function clearInput() {
  clear(inputName, true);
  clear(inputTitulo);
  clear(inputemail);
  clear(inputtelefono);
  clear(inputNacimiento);
  clear(inputLinkedIn);
  clear(inputSelect);
  clear(inputHabilidad);
  clear(inputSoftware);
  clear(inputFramework);
  clear(inputIdioma);
  clear(inputSelect2);
  clear(inputresumen);
  clear(inputEvento);
  clear(inputDATE1);
  clear(inputDATE2);
  clear(inputeducacion);
  clear(inputDATEEducacion);
  clear(inputDATEEducacion2);
  clear(inputCertificacion);
  clear(inputCertificacion1);
  clear(inputCertificacion2);
}

function CreateConct(){
    if (validate()) {

        const ValueName = inputName.value;
        const ValueTitulo = inputTitulo.value;
        const Valueemail = inputemail.value;
        const Valuetelefono = inputtelefono.value;
        const ValueNacimiento = inputNacimiento.value;
        const ValueLinkedIn = inputLinkedIn.value;
        const ValueSelect = inputSelect.value;
        const ValueHabilidad = inputHabilidad.value;
        const ValueSoftware = inputSoftware.value;
        const ValueFramework = inputFramework.value;
        const ValueIdioma = inputIdioma.value;
        const ValueSelect2 = inputSelect2.value;
        const Valueresumen = inputresumen.value;
        const ValueEvento = inputEvento.value;
        const ValueDATE1 = inputDATE1.value;
        const ValueDATE2 = inputDATE2.value;
        const Valueeducacion = inputeducacion.value;
        const ValueDATEEducacion = inputDATEEducacion.value;
        const ValueDATEEducacion2 = inputDATEEducacion2.value;
        const ValueCertificacion = inputCertificacion.value;
        const ValueCertificacion1 = inputCertificacion1.value;
        const ValueCertificacion2 = inputCertificacion2.value;
        const container = document.getElementById("container");

        const Divcol = document.createElement("div");
        Divcol.setAttribute("class","col-12 col-md-4");

        const Divcard = document.createElement("div");
        Divcard.setAttribute("class","card");

        const divCardHeader = document.createElement("div");
        divCardHeader.setAttribute("class","card-header bg-primary text-white text-center");


        const h5Header = document.createElement("h5");
        h5Header.setAttribute("class","text-center");
        h5Header.innerText = `CV de - ${ValueName} - ${ValueTitulo}`;

        const divCardBody = document.createElement("div");
        divCardBody.setAttribute("class","card-body");

        const UL = document.createElement("ul");
        UL.setAttribute("class","list-group");

        const Email = document.createElement("li");
        Email.setAttribute("class","list-group-item");
        Email.innerText = `Email: ${Valueemail}`;

        const Telefono = document.createElement("li");
        Telefono.setAttribute("class","list-group-item");
        Telefono.innerText = `Telefono: ${Valuetelefono}`;

        const Nacimiento = document.createElement("li");
        Nacimiento.setAttribute("class","list-group-item");
        Nacimiento.innerText = `Nacimiento: ${ValueNacimiento}`;

        const LinkedIn = document.createElement("li");
        LinkedIn.setAttribute("class","list-group-item");
        LinkedIn.innerText = `LinkedIn: ${ValueLinkedIn}`;

        const Skill = document.createElement("li");
        Skill.setAttribute("class","list-group-item");
        Skill.innerText = `Skill: ${ValueSelect}`;

        const Habilidad = document.createElement("li");
        Habilidad.setAttribute("class","list-group-item");
        Habilidad.innerText = `Habilidad: ${ValueHabilidad}`;

        const Software = document.createElement("li");
        Software.setAttribute("class","list-group-item");
        Software.innerText = `Software: ${ValueSoftware}`;

        const Framework = document.createElement("li");
        Framework.setAttribute("class","list-group-item");
        Framework.innerText = `Framework: ${ValueFramework}`;

        const Idioma = document.createElement("li");
        Idioma.setAttribute("class","list-group-item");
        Idioma.innerText = `Idioma: ${ValueIdioma}`;

        const Select2 = document.createElement("li");
        Select2.setAttribute("class","list-group-item");
        Select2.innerText = `Select2: ${ValueSelect2}`;

        const Resumen = document.createElement("li");
        Resumen.setAttribute("class","list-group-item");
        Resumen.innerText = `Resumen: ${Valueresumen}`;

        const Evento = document.createElement("li");
        Evento.setAttribute("class","list-group-item");
        Evento.innerText = `Evento: ${ValueEvento}`;

        const DATE1 = document.createElement("li");
        DATE1.setAttribute("class","list-group-item");
        DATE1.innerText = `DATE1: ${ValueDATE1}`;

        const DATE2 = document.createElement("li");
        DATE2.setAttribute("class","list-group-item");
        DATE2.innerText = `DATE2: ${ValueDATE2}`;

        const Educacion = document.createElement("li");
        Educacion.setAttribute("class","list-group-item");
        Educacion.innerText = `Educacion: ${Valueeducacion}`;

        const DATEEducacion = document.createElement("li");
        DATEEducacion.setAttribute("class","list-group-item");
        DATEEducacion.innerText = `DATEEducacion: ${ValueDATEEducacion}`;

        const DATEEducacion2 = document.createElement("li");
        DATEEducacion2.setAttribute("class","list-group-item");
        DATEEducacion2.innerText = `DATEEducacion2: ${ValueDATEEducacion2}`;

        const Certificacion = document.createElement("li");
        Certificacion.setAttribute("class","list-group-item");
        Certificacion.innerText = `Certificacion: ${ValueCertificacion}`;

        const Certificacion1 = document.createElement("li");
        Certificacion1.setAttribute("class","list-group-item");
        Certificacion1.innerText = `Certificacion1: ${ValueCertificacion1}`;

        const Certificacion2 = document.createElement("li");
        Certificacion2.setAttribute("class","list-group-item");
        Certificacion2.innerText = `Certificacion2: ${ValueCertificacion2}`;


            UL.appendChild(Email);
            UL.appendChild(Telefono);
            UL.appendChild(Nacimiento);
            UL.appendChild(LinkedIn);
            UL.appendChild(Skill);
            UL.appendChild(Habilidad);
            UL.appendChild(Software);
            UL.appendChild(Framework);
            UL.appendChild(Idioma);
            UL.appendChild(Select2);
            UL.appendChild(Resumen);
            UL.appendChild(Evento);
            UL.appendChild(DATE1);
            UL.appendChild(DATE2);
            UL.appendChild(Educacion);
            UL.appendChild(DATEEducacion);
            UL.appendChild(DATEEducacion2);
            UL.appendChild(Certificacion);
            UL.appendChild(Certificacion1);
            UL.appendChild(Certificacion2);

            divCardBody.appendChild(UL);
            divCardHeader.appendChild(h5Header);
            Divcard.appendChild(divCardHeader);
            Divcard.appendChild(divCardBody);
            Divcol.appendChild(Divcard);
            
            container.appendChild(Divcol);
            clearInput();
    }
    else{
        alert("Por favor completa todos los campos");
    }
}
 

function validate(){
    let isvalid = true;
    isvalid = inputvalidator(inputName,isvalid);
    isvalid = inputvalidator(inputTitulo,isvalid);
    isvalid = inputvalidator(inputemail,isvalid);

     isvalid = inputvalidator(inputtelefono,isvalid);
    isvalid = inputvalidator(inputNacimiento,isvalid);
    isvalid = inputvalidator(inputLinkedIn,isvalid);

     isvalid = inputvalidator(inputSelect,isvalid);
    isvalid = inputvalidator(inputSoftware,isvalid);
    isvalid = inputvalidator(inputHabilidad,isvalid);

     isvalid = inputvalidator(inputIdioma,isvalid);
    isvalid = inputvalidator(inputFramework,isvalid);
    isvalid = inputvalidator(inputSelect2,isvalid);

     isvalid = inputvalidator(inputresumen,isvalid);
    isvalid = inputvalidator(inputEvento,isvalid);
    isvalid = inputvalidator(inputDATE1,isvalid);

     isvalid = inputvalidator(inputDATE2,isvalid);
    isvalid = inputvalidator(inputeducacion,isvalid);
    isvalid = inputvalidator(inputDATEEducacion,isvalid);

     isvalid = inputvalidator(inputDATEEducacion2,isvalid);
    isvalid = inputvalidator(inputCertificacion,isvalid);
    isvalid = inputvalidator(inputCertificacion1,isvalid);
    isvalid = inputvalidator(inputCertificacion2,isvalid);




   return isvalid;
}

function clear(input,isFocus = false){
    input.value = "";
    input.classList.remove("input-success");
    input.classList.remove("inputerror");

    if(isFocus){
        input.focus();
    }

}

function inputvalidator(input,isvalid){
    const value = input.value;
    

    if (value == "" || value == null || value == undefined) {
        input.classList.add("inputerror");
        input.classList.remove("input-success");

        return false;
        
    }else{
        input.classList.add("input-success");
        input.classList.remove("inputerror");
        if (!isvalid) {
            return false;
        }


        return true;
    }  

}
