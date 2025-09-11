const url = "https://raw.githubusercontent.com/guilhermeonrails/api/main/dados-globais.json"

async function vizualizarInformacaoGlobais() {
    const res = await fetch(url)
    const dados = await res.json()
    console.log(dados);

    const pessoasConectadas = (dados.total_pessoas_mundo / 1e9).toFixed(2)
    const totalPessoas = (dados.total_pessoas_conectadas / 1e9).toFixed(2)
    const horas = parseInt(dados.tempo_medio)
    const minutos = Math.round((dados.tempo_medio - horas) * 60)

    // --- dado fictício sobre JoJo ---
    const pessoasPesquisandoJojo = (Math.random() * 100).toFixed(1) // % aleatória
     
    const paragrafo = document.createElement('p')
    paragrafo.classList.add('graficos-container__texto')

    paragrafo.innerHTML = `
        Você sabia que o mundo tem <span>${pessoasConectadas} bilhões</span> de pessoas?<br>
        Aproximadamente <span>${totalPessoas} bilhões</span> estão conectadas em alguma rede social.<br>
        Em média, ficam <span>${horas}h ${minutos}min</span> por dia online.<br><br>
        Além disso, cerca de <span>${pessoasPesquisandoJojo}%</span> das pesquisas de anime 
        envolvem <strong>JoJo's Bizarre Adventure</strong>!
    `

    const container = document.getElementById("graficos-container")
    container.appendChild(paragrafo)
}

vizualizarInformacaoGlobais()
