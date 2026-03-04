const API = "http://localhost:8081/Gestion_UE_VF_war_exploded/rest/modules";

function getModule(){
    return {
        matricule: matricule.value,
        nom: nom.value,
        coefficient: parseInt(coefficient.value),
        volumeHoraire: parseInt(volumeHoraire.value),
        type: type.value,
        uniteEnseignement:{
            code: parseInt(ueCode.value)
        }
    };
}

function ajouterModule(){
    fetch(API,{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify(getModule())
    }).then(()=>chargerModules());
}

function modifierModule(){
    const m = getModule();
    fetch(API+"/"+m.matricule,{
        method:"PUT",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify(m)
    }).then(()=>chargerModules());
}

function deleteModule(matricule){
    fetch(API+"/"+matricule,{
        method:"DELETE"
    }).then(()=>chargerModules());
}

function chargerModules(){
    fetch(API)
        .then(res=>res.json())
        .then(data=>{
            const table=document.getElementById("moduleTable");
            table.innerHTML="";
            data.forEach(m=>{
                table.innerHTML+=`
            <tr>
                <td>${m.matricule}</td>
                <td>${m.nom}</td>
                <td>${m.coefficient}</td>
                <td>${m.volumeHoraire}</td>
                <td>${m.type}</td>
                <td>${m.uniteEnseignement ? m.uniteEnseignement.code : ""}</td>
                <td>
                    <button class="btn-delete" onclick="deleteModule('${m.matricule}')">
                        Supprimer
                    </button>
                </td>
            </tr>`;
            });
        });
}

chargerModules();