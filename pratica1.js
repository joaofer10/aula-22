// converter metro em cm

let metro = Number(prompt('converta em metros em cm'))
let cond = prompt('deseja converter CM em MM (s/n)')
let cm = convertaCM(metro)

if (cond === 's') {
    let mm = convertaMM(convertaCM(cm))
    console.log(mm)
} else{
    console.log('OK!')
}

function convertaCM(metro) {
    let cmConvertido = metro * 100
    alert(metro+' em cm  é = '+ cmConvertido)
    return cmConvertido
}

function convertaMM(cm) {
    let mmConvertido = cm * 10
    alert(cm + ' em mm é =' + mmConvertido)
    return mmConvertido
}