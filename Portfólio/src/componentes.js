
export function header(){
    return `
     <p>Rian</p>

        <button class="menu-toggle"><svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 32 32"><title>hamburger</title><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 8h22M5 16h22M5 24h22"/></svg></button>

        <nav class="menu-nav">
            <ul>
                <li><a href="#sobre">Sobre</a></li>
                <li><a href="#habilidade">Habilidade</a></li>
                <li><a href="#estudo">Estudo</a></li>
                <li><a href="#contato">Contato</a></li>
            </ul>
        </nav>
    `
}

export function hero() {
    return `
    <div>
   
     <p class="textHeroSuperior">Olá, seja bem-vindo!</p>
     <h1>Rian da silva menezes</h1>
                <h3>Desenvolvedor Front-end</h3>
                <p>Desenvolvedor Front-end em constante evolução, com conhecimentos em HTML, CSS e JavaScript. Tenho interesse na criação de interfaces modernas, responsivas e funcionais, buscando unir uma boa experiência visual à organização e eficiência do código.</p>
                <p>Venho desenvolvendo meus conhecimentos por meio de estudos e projetos práticos, explorando diferentes possibilidades do desenvolvimento web e aprimorando minhas habilidades a cada novo desafio.</p>
                <ul>
                    <li><a href="https://zotrum.netlify.app" target="_blank">Ver projeto</a></li>
                    <li><a class="a-hero2" href="https://wa.me/5573981459793?text" target="_blank">Entrar em contato</a></li>
                </ul>
                </div>
                 <div class="heroImg"><img src="Portfólio/src/img/hero.png" alt="img"></div>
    `
}

export function sobre() {
    return `
    <div class="imgSobre"><img src="Portfólio/src/img/sobre.png" alt="img"></div>
    <div>
      <h2>Sobre mim</h2>
                <p>Sou uma pessoa interessada em tecnologia e desenvolvimento web, com foco na área Front-end. Minha jornada começou pela curiosidade em entender como sites e aplicações funcionam. Desde então, venho desenvolvendo meus conhecimentos em HTML, CSS e JavaScript por meio de estudos e projetos práticos.</p>
                <p>Atualmente, exploro recursos como manipulação do DOM, eventos, consumo assíncrono de APIs e organização do código com módulos e componentes em JavaScript puro. Busco evoluir constantemente, criando interfaces responsivas e estruturas organizadas, reutilizáveis e fáceis de manter.</p>
    `

}
export function habilidade() {
    return `
                 <div class="TextHabilidade">
                 
                <h2>Competências técnicas</h2>
                <p>Tenho conhecimentos nas principais tecnologias utilizadas no desenvolvimento Front-end. Ao longo dos meus estudos, venho aplicando esses recursos em projetos práticos, buscando desenvolver interfaces bem estruturadas, responsivas e com código organizado.</p>
                </div>

                <div class="cardsHabilidade"></div>
    
    `
}
export function projeto() {
    return `
    <div class="img-projeto"><img src="Portfólio/src/img/projeto.png" alt="img"></div>
    <div>
                <h2>Projetos</h2>
                <p>Nesta seção, apresento projetos desenvolvidos durante meus estudos e práticas de programação. Cada trabalho representa uma oportunidade de aplicar meus conhecimentos, experimentar soluções e aprimorar minha capacidade de construir interfaces para diferentes necessidades.</p>
                <p>Busco desenvolver projetos que vão além da aparência visual, considerando também a organização do código, a responsividade, a navegação e a experiência de quem utiliza cada página.</p>
                <a href="Portfólio/pages/zotrum/index.html">Ver projetos</a>
                </div>
    `
}
export function estudo() {
    return `
   
    <div>
    <h2>Estudos e desenvolvimento</h2>
                <p>Minha formação em desenvolvimento Front-end acontece por meio de estudos contínuos e aplicação prática dos conhecimentos adquiridos.</p>
                <p>Atualmente, concentro meus esforços no aprimoramento de JavaScript, na organização de projetos com módulos e componentes e no desenvolvimento de interfaces cada vez mais consistentes.</p>
                <p>Também utilizo ferramentas como GitHub para publicar e acompanhar meus projetos e Netlify para disponibilizar aplicações web. Tenho como objetivo ampliar gradualmente meus conhecimentos e avançar para o estudo de frameworks e outras tecnologias do ecossistema Front-end.</p>
                </div>
                 <div class="imgEstudo"><img src="Portfólio/src/img/estudo.png" alt="img"></div>
    `
}
export function objetivo() {
    return `
    <div class="imgObjetivo"><img src="Portfólio/src/img/objetivo.png" alt="img"></div>
    <div>
    
      <h2>Objetivo profissional</h2>
                <p>Busco uma oportunidade na área de desenvolvimento Front-end, na qual eu possa aplicar os conhecimentos que venho construindo, participar de projetos reais e adquirir experiência profissional.</p>
                <p>Tenho interesse em integrar uma equipe que valorize a colaboração, a troca de conhecimentos e o desenvolvimento contínuo. Quero contribuir com dedicação, responsabilidade e disposição para aprender, enquanto evoluo tecnicamente e construo minha trajetória profissional na área.</p>
                </div>
    
                
    `
}

export function footer() {
    return `
    <div class="col-footer1">
                <h3>Vamos conversar?</h3>
                <p>Estou em busca de novas oportunidades para iniciar minha trajetória profissional no desenvolvimento
                    Front-end.</p>
                <p>Se você procura alguém comprometido com o aprendizado, interessado em tecnologia e disposto a
                    enfrentar novos desafios, será um prazer conversar.</p>
                <p>Entre em contato e vamos conversar.</p>
            </div>

            <div class="col-footer2">
            <h3>Rede</h3>
            <ul class="rede-ul"></ul>

            <h3>Navegação</h3>
            <ul class="rede-ul2"></ul>
            
            </div>

             <div class="col-footer3">
             <h3>Contato</h3>
             <ul class="rede-ul3"></ul>
             </div>

            
    `
}

export function footerText(){
    return `
    <p>© Portfólio desenvolvido por Rian 2026 - todos os direito reservados.</p>
    `
}
