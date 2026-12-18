export function cardHabilidade(icone, nome) {
    return `
    <div>
    <div>${icone}</div>
    <div> 
    <h3>${nome}</h3>

    </div>
    </div>
    `
}

export function criarUl(link, icone) {
    return `
    <li><a href="${link}" target="_blank">${icone}</a></li>
    `
}

export function criarUl2(link, nome) {
    return `
    <li><a href="#${link}">${nome}</a></li>
    `
}

export function criarUl3(icone, link, nome){
    return `
    <li><a href="${link}">${icone} ${nome}</a></li>
    `
}