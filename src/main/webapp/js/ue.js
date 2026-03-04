const API = "http://localhost:8081/Gestion_UE_VF_war_exploded/rest/UE";

function getUE(){
    return {
        code: parseInt(code.value),
        domaine: domaine.value,
        responsable: responsable.value,
        credits: parseInt(credits.value),
        semestre: parseInt(semestre.value)
    };
}

function ajouterUE(){
    fetch(API,{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify(getUE())
    }).then(()=>chargerUE());
}

function modifierUE(){
    const ue = getUE();
    fetch(API+"/"+ue.code,{
        method:"PUT",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify(ue)
    }).then(()=>chargerUE());
}

function deleteUE(code){
    fetch(API+"/"+code,{
        method:"DELETE"
    }).then(()=>chargerUE());
}

function chargerUE(){
    fetch(API)
        .then(res=>res.json())
        .then(data=>{
            const table=document.getElementById("ueTable");
            table.innerHTML="";
            data.forEach(ue=>{
                table.innerHTML+=`
            <tr>
                <td>${ue.code}</td>
                <td>${ue.domaine}</td>
                <td>${ue.responsable}</td>
                <td>${ue.credits}</td>
                <td>${ue.semestre}</td>
                <td>
                    <button class="btn-delete" onclick="deleteUE(${ue.code})">
                        Supprimer
                    </button>
                </td>
            </tr>`;
            });
        });
}

chargerUE();