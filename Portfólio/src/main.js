
// Seções importadas

import {header} from "./componentes.js"
import {hero} from "./componentes.js"
import {sobre} from "./componentes.js"
import {habilidade} from "./componentes.js"
import {projeto} from "./componentes.js"
import {estudo} from "./componentes.js"
import {objetivo} from "./componentes.js"
import {footer} from "./componentes.js"
import {footerText} from "./componentes.js"


// Cards importadas
import { cardHabilidade } from "./cards.js"
import { criarUl } from "./cards.js"
import { criarUl2 } from "./cards.js"
import { criarUl3 } from "./cards.js"

// Exibição das seções
document.querySelector(".container-header").innerHTML = header()
document.querySelector(".container-hero").innerHTML = hero()
document.querySelector(".container-sobre").innerHTML = sobre()
document.querySelector(".container-habilidade").innerHTML = habilidade()
document.querySelector(".container-projeto").innerHTML = projeto()
document.querySelector(".container-estudo").innerHTML = estudo()
document.querySelector(".container-objetivo").innerHTML = objetivo()
document.querySelector(".container-footer").innerHTML = footer()
document.querySelector(".textRodape").innerHTML = footerText()

// Menu hambúrguer

const botao = document.querySelector(".menu-toggle")
const menu = document.querySelector(".menu-nav")

botao.addEventListener("click", () => {

    menu.classList.toggle('ativo')
    if(menu.classList.contains('ativo')){
        botao.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 32 32"><title>hamburger-sidebar</title><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8h15M5 16h22M5 24h22M5 11l3-3l-3-3"/></svg>
        <style>
          .menu-toggle{
             z-index:10;
             position:absolute;
             top:1rem;
             right:11.5rem;
             animation-name:nav;
    animation-duration:1s;
    transition: transform 0.3s;
          }


          .menu-nav{
             z-index:1;
          }

             
        </style>
        `
    } else{
        botao.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 32 32"><title>hamburger</title><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 8h22M5 16h22M5 24h22"/></svg>`
        
    }


})

// Cards

const meuCardHabilidade = [
    {
        icone:`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><title>code</title><path fill="currentColor" d="m12.89 3l1.96.4L11.11 21l-1.96-.4zm6.7 9L16 8.41V5.58L22.42 12L16 18.41v-2.83zM1.58 12L8 5.58v2.83L4.41 12L8 15.58v2.83z"/></svg>`,
        nome:"HTML5"
    },
    {
        icone:`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 16 16"><title>color-palette</title><path fill="currentColor" d="M8 .5C3.58.5 0 3.86 0 8s3.58 7.5 8 7.5c4.69 0 1.04-2.83 2.79-4.55c.76-.75 1.63-.87 2.44-.87c.37 0 .73.03 1.06.03c.99 0 1.72-.23 1.72-2.1C16 3.86 12.42.5 8 .5m6.65 8.32c-.05.01-.16.02-.37.02c-.14 0-.29 0-.45-.01c-.19 0-.39-.01-.61-.01c-.89 0-2.19.13-3.32 1.23c-1.17 1.16-.9 2.6-.74 3.47c.03.18.08.44.09.6c-.16.05-.52.13-1.26.13c-3.72 0-6.75-2.8-6.75-6.25S4.28 1.75 8 1.75s6.75 2.8 6.75 6.25c0 .5-.06.74-.1.82"/><path fill="currentColor" d="M5.9 9.47c-1.03 0-1.86.8-1.86 1.79s.84 1.79 1.86 1.79s1.86-.8 1.86-1.79s-.84-1.79-1.86-1.79m0 2.35c-.35 0-.64-.25-.64-.56s.29-.56.64-.56s.64.25.64.56s-.29.56-.64.56m-.2-4.59c0-.99-.84-1.79-1.86-1.79s-1.86.8-1.86 1.79s.84 1.79 1.86 1.79s1.86-.8 1.86-1.79m-1.86.56c-.35 0-.64-.25-.64-.56s.29-.56.64-.56s.64.25.64.56s-.29.56-.64.56M7.37 2.5c-1.03 0-1.86.8-1.86 1.79s.84 1.79 1.86 1.79s1.86-.8 1.86-1.79S8.39 2.5 7.37 2.5m0 2.35c-.35 0-.64-.25-.64-.56s.29-.56.64-.56s.64.25.64.56s-.29.56-.64.56m2.47 1.31c0 .99.84 1.79 1.86 1.79s1.86-.8 1.86-1.79s-.84-1.79-1.86-1.79s-1.86.8-1.86 1.79m2.5 0c0 .31-.29.56-.64.56s-.64-.25-.64-.56s.29-.56.64-.56s.64.25.64.56"/></svg>`,
        nome:"CSS3"
    },
    {
        icone:`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><title>code</title><path fill="currentColor" d="m12.89 3l1.96.4L11.11 21l-1.96-.4zm6.7 9L16 8.41V5.58L22.42 12L16 18.41v-2.83zM1.58 12L8 5.58v2.83L4.41 12L8 15.58v2.83z"/></svg>`,
        nome:"JavaScript"
    },
    {
        icone:`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><title>git</title><g fill="none" stroke="currentColor" stroke-linecap="square" stroke-miterlimit="3.5" stroke-width="1.5"><path d="M4.25 5a2.25 2.25 0 1 0 4.5 0a2.25 2.25 0 1 0-4.5 0Zm0 14a2.25 2.25 0 1 0 4.5 0a2.25 2.25 0 1 0-4.5 0Zm11 0a2.25 2.25 0 1 0 4.5 0a2.25 2.25 0 1 0-4.5 0ZM6.5 7.25v9.5"/><path d="M6.5 7.25c0 5.75 11 3.75 11 9.5"/></g></svg>`,
        nome:"Git"
    },
]

const containerHabilidade = document.querySelector(".cardsHabilidade")

const htmlGeradoHabilidade = meuCardHabilidade.map(card => {
    return cardHabilidade(card.icone, card.nome)
})

containerHabilidade.innerHTML = htmlGeradoHabilidade.join("")

// 1º Coluna do col-footer

const meusLink = [
    {
        link:"https://www.google.com/url?opi=89978449&q=https://www.instagram.com/&sa=U&sqi=2&ved=2ahUKEwij_8TeitaYAxVLH7kGHdEGAbYQFnoECCcQAQ&usg=AOvVaw2vFsSCb99nC2Nlm8qxGodO",
        icone:`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><title>instagram</title><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path stroke-dasharray="66" d="M16 3c2.76 0 5 2.24 5 5v8c0 2.76 -2.24 5 -5 5h-8c-2.76 0 -5 -2.24 -5 -5v-8c0 -2.76 2.24 -5 5 -5h4Z"><animate fill="freeze" attributeName="stroke-dashoffset" dur="0.6s" values="66;0"/></path><path stroke-dasharray="28" stroke-dashoffset="28" d="M12 8c2.21 0 4 1.79 4 4c0 2.21 -1.79 4 -4 4c-2.21 0 -4 -1.79 -4 -4c0 -2.21 1.79 -4 4 -4"><animate fill="freeze" attributeName="stroke-dashoffset" begin="0.7s" dur="0.6s" to="0"/></path></g><circle cx="17" cy="7" r="1.5" fill="currentColor" opacity="0"><animate fill="freeze" attributeName="opacity" begin="1.3s" dur="0.2s" to="1"/></circle></svg>`

    },
    {
        link:"https://wa.me/5573981459793?text=Ol%C3%A1%21%20%C3%89%20sobre%20o%20meu%20portf%C3%B3lio.",
        icone:`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><title>whatsapp</title><path fill="currentColor" d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91c0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.23 8.23 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23c-1.48 0-2.93-.39-4.19-1.15l-.3-.17l-3.12.82l.83-3.04l-.2-.32a8.2 8.2 0 0 1-1.26-4.38c.01-4.54 3.7-8.24 8.25-8.24M8.53 7.33c-.16 0-.43.06-.66.31c-.22.25-.87.86-.87 2.07c0 1.22.89 2.39 1 2.56c.14.17 1.76 2.67 4.25 3.73c.59.27 1.05.42 1.41.53c.59.19 1.13.16 1.56.1c.48-.07 1.46-.6 1.67-1.18s.21-1.07.15-1.18c-.07-.1-.23-.16-.48-.27c-.25-.14-1.47-.74-1.69-.82c-.23-.08-.37-.12-.56.12c-.16.25-.64.81-.78.97c-.15.17-.29.19-.53.07c-.26-.13-1.06-.39-2-1.23c-.74-.66-1.23-1.47-1.38-1.72c-.12-.24-.01-.39.11-.5c.11-.11.27-.29.37-.44c.13-.14.17-.25.25-.41c.08-.17.04-.31-.02-.43c-.06-.11-.56-1.35-.77-1.84c-.2-.48-.4-.42-.56-.43c-.14 0-.3-.01-.47-.01"/></svg>`

    },
    {
        link:"https://www.google.com/url?sa=t&source=web&rct=j&opi=89978449&url=https://m.facebook.com/&ved=2ahUKEwj63t2jjNaYAxU1EbkGHW0wMBcQFnoECCIQAQ&sqi=2&usg=AOvVaw34tVpM9makLRzsFbubYQeh",
        icone:`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><title>baseline-facebook</title><path fill="currentColor" d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95"/></svg>`

    },
]

const containerLink = document.querySelector(".rede-ul")

const htmlGeradoLink = meusLink.map(link => {
    return criarUl(link.link, link.icone)
})

containerLink.innerHTML = htmlGeradoLink.join('')

// 2º Coluna do col-footer

const meuLink2 = [
    {
        link:"inicio",
        nome:"Início"

    },
    {
        link:"sobre",
        nome:"Sobre"

    },
    {
        link:"habilidade",
        nome:"Habilidade"

    },
    {
        link:"projeto",
        nome:"Projeto"

    }
    ,
    {
        link:"estudo",
        nome:"Estudo"

    }
]

const linkUls2 = document.querySelector(".rede-ul2")

const htmlGeraUl2 = meuLink2.map(link => {
    return criarUl2(link.link, link.nome)
})

linkUls2.innerHTML = htmlGeraUl2.join("")

// 3º Coluna do col-footer

const meuUl3 = [
    {
        icone:`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 100 100"><title>telephone</title><path fill="currentColor" d="M84.96 70.237c-.167-1.032-.814-1.914-1.783-2.438l-14.335-8.446l-.118-.066a4.26 4.26 0 0 0-1.937-.45c-1.201 0-2.348.455-3.144 1.253l-4.231 4.233c-.181.172-.771.421-.95.43c-.049-.004-4.923-.355-13.896-9.329c-8.957-8.955-9.337-13.844-9.34-13.844c.005-.25.251-.838.426-1.02l3.608-3.607c1.271-1.274 1.652-3.386.898-5.022L32.19 16.938c-.579-1.192-1.704-1.928-2.952-1.928c-.883 0-1.735.366-2.401 1.031l-9.835 9.813c-.943.938-1.755 2.578-1.932 3.898c-.086.631-1.831 15.693 18.819 36.346C51.42 83.627 65.09 84.989 68.865 84.989a11 11 0 0 0 1.376-.071c1.316-.176 2.954-.986 3.891-1.925l9.827-9.826c.802-.806 1.168-1.871 1.001-2.93"/></svg>`,
        link:"https://wa.me/5573981459793?text",
        nome:"(73) 98145-9793"
    },
    {
        icone:`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><title>gmail</title><path fill="currentColor" d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64L12 9.548l6.545-4.91l1.528-1.145C21.69 2.28 24 3.434 24 5.457"/></svg>`,
        link:"mailto:riansilvamenezes394@gmail.com",
        nome:"riansilvamenezes394@gmail.com"
    }
]

const linkUl3 = document.querySelector(".rede-ul3")

const htmlGeradoUl3 = meuUl3.map(botao => {
    return criarUl3(botao.icone, botao.link, botao.nome)
})

linkUl3.innerHTML = htmlGeradoUl3.join('')