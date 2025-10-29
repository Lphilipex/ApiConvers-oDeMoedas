const key = 'fea54d6ecc16cf9888da83a1'

const MapeamentoMoedaPais = {
    // Américas
    'USD': 'US',  // Dólar Americano -> Estados Unidos
    'BRL': 'BR',  // Real Brasileiro -> Brasil
    'CAD': 'CA',  // Dólar Canadense -> Canadá
    'MXN': 'MX',  // Peso Mexicano -> México
    'ARS': 'AR',  // Peso Argentino -> Argentina
    'CLP': 'CL',  // Peso Chileno -> Chile
    'COP': 'CO',  // Peso Colombiano -> Colômbia
    'PEN': 'PE',  // Sol Peruano -> Peru
    'UYU': 'UY',  // Peso Uruguaio -> Uruguai
    'CRC': 'CR',  // Colón Costa-Riquenho -> Costa Rica
    'DOP': 'DO',  // Peso Dominicano -> República Dominicana
    'JMD': 'JM',  // Dólar Jamaicano -> Jamaica
    'XCD': 'AG',  // Dólar do Caribe Oriental -> Antígua e Barbuda

    // Europa e Ásia/Outros
    'EUR': 'DE',  // Euro -> Alemanha (principal da Zona Euro)
    'GBP': 'GB',  // Libra Esterlina -> Reino Unido
    'CHF': 'CH',  // Franco Suíço -> Suíça
    'JPY': 'JP',  // Iene Japonês -> Japão
    'CNY': 'CN',  // Yuan Renminbi -> China
    'INR': 'IN',  // Rupia Indiana -> Índia
    'RUB': 'RU',  // Rublo Russo -> Rússia
    'AUD': 'AU',  // Dólar Australiano -> Austrália
    'SGD': 'SG',  // Dólar de Singapura -> Singapura
    'NZD': 'NZ',  // Dólar da Nova Zelândia -> Nova Zelândia
    'ZAR': 'ZA',  // Rand Sul-Africano -> África do Sul
    'EGP': 'EG',  // Libra Egípcia -> Egito
    'AED': 'AE',  // Dirham dos Emirados Árabes Unidos -> EAU
    'SAR': 'SA',  // Rial Saudita -> Arábia Saudita
    'KWD': 'KW',  // Dinar do Kuwait -> Kuwait
    'ILS': 'IL',  // Shekel Israelense -> Israel
    'KRW': 'KR',  // Won Sul-Coreano -> Coreia do Sul
    'THB': 'TH',  // Baht Tailandês -> Tailândia
    'IDR': 'ID',  // Rupia Indonésia -> Indonésia
    'PLN': 'PL',  // Złoty Polaco -> Polônia
    'CZK': 'CZ',  // Coroa Tcheca -> República Tcheca
    'DKK': 'DK',  // Coroa Dinamarquesa -> Dinamarca
    'NOK': 'NO',  // Coroa Norueguesa -> Noruega
    'SEK': 'SE',  // Coroa Sueca -> Suécia
    'HUF': 'HU',  // Forint Húngaro -> Hungria
    'TRY': 'TR',  // Nova Lira Turca -> Turquia
    'XOF': 'SN',  // Franco CFA BCEAO -> Senegal
    'XAF': 'CM',  // Franco CFA BEAC -> Camarões
};
const apiUrlAll = `https://v6.exchangerate-api.com/v6/${key}/latest/all`

const deMoedaSelect = document.getElementById('deMoeda')
const paraMoedaSelect = document.getElementById('paraMoeda')
const valorInput = document.getElementById('valor')
const resultadoDiv = document.getElementById('resultado')

function preencherMoedas() {
  fetch(apiUrlAll)
    .then((response) => {
      if (!response.ok) {
        throw Error('Falha a o carregar lita de moedas ')
      }
      return response.json()
    })
    .then((data) => {
      const taxasDeConversao = data.conversion_rates;

      const listaDeMoedas = Object.keys(taxasDeConversao)
        .filter(moeda => MapeamentoMoedaPais[moeda])
        .sort()

      listaDeMoedas.forEach((moeda) => {
        const optionDe = document.createElement('option')
        optionDe.value = moeda
        optionDe.textContent = moeda
        deMoedaSelect.appendChild(optionDe)

        const optionPara = document.createElement('option')
        optionPara.value = moeda
        optionPara.textContent = moeda
        paraMoedaSelect.appendChild(optionPara)
      });
      

      resultadoDiv.textContent = 'moedas';

      deMoedaSelect.addEventListener('change', ()=>{
        bandeira(deMoedaSelect.value, paraMoedaSelect.value)
      })
      
      paraMoedaSelect.addEventListener('change', () =>{
        bandeira(deMoedaSelect.value, paraMoedaSelect.value)
      })
      bandeira(deMoedaSelect.value, paraMoedaSelect.value)
    })
    .catch(error => {
        console.error("Erro ao preencher moedas:", error);
        resultadoDiv.textContent = 'Erro ao carregar moedas.'
    })
     
}

async function bandeira(deMoedaSelect, paraMoedaSelect){
    const codigoPaisDe = MapeamentoMoedaPais[deMoedaSelect]
    const codigoPaisPara = MapeamentoMoedaPais[paraMoedaSelect]

    if(!codigoPaisDe || !codigoPaisPara){
        console.warn(`moeda não mapeada para um pais :  ${!codigoPaisDe ? deMoedaSelect : paraMoedaSelect}`)
      
        document.getElementById('img1').src = ""
        document.getElementById('img2').src = ""
        return
    }
    try{
        const responseDe = await fetch(`https://restcountries.com/v3.1/alpha/${codigoPaisDe}`)
        if (!responseDe.ok) throw new Error('erro de busca ')
        const dadosDe = await responseDe.json()

        const responsePara = await fetch(`https://restcountries.com/v3.1/alpha/${codigoPaisPara}`)
        if(!responsePara.ok) throw new Error('erro de busca')
        const dadosPara = await responsePara.json()
        
       
        document.getElementById('img1').src = dadosDe[0].flags.png
        document.getElementById('img2').src = dadosPara[0].flags.png
    }
    catch (error){
        console.error("erros ao buscar bandeiras", error)
        document.getElementById('nome').innerHTML = "erro de api"
    }

    
    

}
 
async function inverter(){
    const optionDe = document.getElementById("deMoeda")
    const optionPara = document.getElementById("paraMoeda")

    const temp = optionDe.value
    optionDe.value = optionPara.value
    optionPara.value = temp
    
    await bandeira(optionDe.value, optionPara.value)
    converterMoeda()    
}

window.converterMoeda = async function converterMoeda() {
  const de = deMoedaSelect.value;
  const para = paraMoedaSelect.value;
  const valor = parseFloat(valorInput.value);

  if (isNaN(valor)) {
    resultadoDiv.value = 'Digite um valor válido.'
    return
  }

  try {
    const apiUrlPair = `https://v6.exchangerate-api.com/v6/${key}/pair/${de}/${para}/${valor}`
    const response = await fetch(apiUrlPair);
    if (!response.ok) throw new Error('Erro na conversão')
    const data = await response.json()
    const resultado = data.conversion_result

    resultadoDiv.textContent = `${valor.toFixed(2)} ${de} = ${resultado.toFixed(2)} ${para}`

  } catch (error) {
    console.error(error)
    resultadoDiv.textContent = 'Erro ao converter ou buscar bandeiras.'
  }
};

preencherMoedas()
