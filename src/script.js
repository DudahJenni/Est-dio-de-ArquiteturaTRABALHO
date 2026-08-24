// ============================================
// AMETHYST STUDIO - INTERATIVIDADE COMPLETA
// ============================================

// ============================================
// 1. CONTROLE DE FONTE (ZOOM)
// ============================================
let tamanhoFonte = 16;

document.getElementById('btnAumentarFonte').addEventListener('click', function() {
  if (tamanhoFonte < 30) {
    tamanhoFonte += 2;
    document.documentElement.style.fontSize = tamanhoFonte + 'px';
    localStorage.setItem('amethyst-font-size', tamanhoFonte);
  }
});

document.getElementById('btnDiminuirFonte').addEventListener('click', function() {
  if (tamanhoFonte > 10) {
    tamanhoFonte -= 2;
    document.documentElement.style.fontSize = tamanhoFonte + 'px';
    localStorage.setItem('amethyst-font-size', tamanhoFonte);
  }
});

function carregarFonteSalva() {
  const fonteSalva = localStorage.getItem('amethyst-font-size');
  if (fonteSalva) {
    tamanhoFonte = parseInt(fonteSalva);
    document.documentElement.style.fontSize = tamanhoFonte + 'px';
  }
}

// ============================================
// 2. ALTERNAR TEMA (Modo Claro/Escuro)
// ============================================
let temaEscuro = false;

function alternarTema() {
  temaEscuro = !temaEscuro;
  document.body.classList.toggle('dark-mode', temaEscuro);
  
  const btnTema = document.getElementById('btnTema');
  if (temaEscuro) {
    btnTema.textContent = '☀️ Modo Claro';
    btnTema.style.background = 'rgba(139, 92, 246, 0.3)';
  } else {
    btnTema.textContent = '🌙 Modo Escuro';
    btnTema.style.background = 'rgba(255,255,255,0.08)';
  }
  
  localStorage.setItem('amethyst-theme', temaEscuro ? 'dark' : 'light');
}

document.getElementById('btnTema').addEventListener('click', alternarTema);

function carregarTemaSalvo() {
  const temaSalvo = localStorage.getItem('amethyst-theme');
  const btnTema = document.getElementById('btnTema');
  
  if (temaSalvo === 'dark') {
    temaEscuro = true;
    document.body.classList.add('dark-mode');
    btnTema.textContent = '☀️ Modo Claro';
    btnTema.style.background = 'rgba(139, 92, 246, 0.3)';
  } else if (temaSalvo === 'light') {
    temaEscuro = false;
    document.body.classList.remove('dark-mode');
    btnTema.textContent = '🌙 Modo Escuro';
    btnTema.style.background = 'rgba(255,255,255,0.08)';
  } else {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      temaEscuro = true;
      document.body.classList.add('dark-mode');
      btnTema.textContent = '☀️ Modo Claro';
      btnTema.style.background = 'rgba(139, 92, 246, 0.3)';
      localStorage.setItem('amethyst-theme', 'dark');
    }
  }
}

// ============================================
// 3. DADOS DOS ESTILOS COM IMAGENS
// ============================================
const dadosEstilos = {
  moderno: {
    nome: '🏙️ MODERNO CONTEMPORÂNEO',
    descricao: 'Linhas retas, espaços abertos e integração com a tecnologia.',
    cores: 'Branco, preto, cinza e tons neutros',
    materiais: 'Vidro, aço, concreto e superfícies lisas',
    recomendacao: 'Projetos com iluminação planejada, mobiliário funcional e design minimalista.',
    icone: '🏙️',
    imagem: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80'
  },
  rustico: {
    nome: '🌿 RÚSTICO ORGÂNICO',
    descricao: 'Conexão com a natureza, materiais naturais e aconchego.',
    cores: 'Terrosos, verdes, marrons e tons quentes',
    materiais: 'Madeira, pedra, fibras naturais e cerâmica',
    recomendacao: 'Projetos com lareira, jardins internos e integração com a paisagem.',
    icone: '🌿',
    imagem: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80'
  },
  classico: {
    nome: '🏛️ CLÁSSICO ELEGANTE',
    descricao: 'Sofisticação, história e detalhes refinados.',
    cores: 'Azul marinho, dourado, branco e tons nobres',
    materiais: 'Mármore, madeira nobre, tecidos finos e metais dourados',
    recomendacao: 'Projetos com molduras, colunas, lustres e mobiliário atemporal.',
    icone: '🏛️',
    imagem: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80'
  },
  industrial: {
    nome: '🏗️ INDUSTRIAL CRIATIVO',
    descricao: 'Autenticidade, originalidade e personalidade marcante.',
    cores: 'Tijolo aparente, metais, concreto e tons escuros',
    materiais: 'Tijolo, ferro, cobre, madeira de demolição e vidro',
    recomendacao: 'Projetos com pé-direito alto, estruturas expostas e iluminação pendente.',
    icone: '🏗️',
    imagem: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80'
  },
  sustentavel: {
    nome: '🌱 SUSTENTÁVEL ECOLÓGICO',
    descricao: 'Respeito ao meio ambiente, eficiência energética e materiais renováveis.',
    cores: 'Verde, marrom, branco e cores da natureza',
    materiais: 'Madeira certificada, bambu, materiais reciclados e sistemas ecológicos',
    recomendacao: 'Projetos com captação de água, energia solar e ventilação natural.',
    icone: '🌱',
    imagem: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&w=800&q=80'
  },
  contemporaneo: {
    nome: '🎨 CONTEMPORÂNEO ECLÉTICO',
    descricao: 'Mistura de estilos, cores ousadas e elementos de destaque.',
    cores: 'Cores vibrantes, contrastes e tons neutros como base',
    materiais: 'Mistura de texturas, metais, vidro e elementos artísticos',
    recomendacao: 'Projetos com peças de destaque, arte e personalidade marcante.',
    icone: '🎨',
    imagem: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80'
  }
};

// ============================================
// 4. QUESTIONÁRIO DE PRÉ-PROJETO
// ============================================
document.getElementById('formQuestionario').addEventListener('submit', function(e) {
  e.preventDefault();

  // COLETAR RESPOSTAS
  const nome = document.getElementById('nomeCliente').value.trim();
  const pessoas = document.querySelector('input[name="pessoas"]:checked');
  const criancas = document.querySelector('input[name="criancas"]:checked');
  const animais = document.querySelector('input[name="animais"]:checked');
  const area = document.getElementById('areaProjeto').value.trim();
  const comodos = document.querySelector('input[name="comodos"]:checked');
  const andares = document.querySelector('input[name="andares"]:checked');
  const estilo = document.querySelector('input[name="estilo"]:checked');
  const orcamento = document.querySelector('input[name="orcamento"]:checked');

  // VALIDAÇÕES
  if (nome === '') {
    alert('⚠️ Por favor, digite seu nome!');
    document.getElementById('nomeCliente').focus();
    return;
  }

  if (area === '' || isNaN(area) || parseFloat(area) <= 0) {
    alert('⚠️ Por favor, digite uma área válida (em m²)!');
    document.getElementById('areaProjeto').focus();
    return;
  }

  const perguntas = [pessoas, criancas, animais, comodos, andares, estilo, orcamento];
  const nomesPerguntas = [
    'Quantas pessoas moram na casa?',
    'Há crianças na família?',
    'Animais de estimação?',
    'Quantos cômodos?',
    'Quantos andares?',
    'Qual estilo arquitetônico?',
    'Qual orçamento estimado?'
  ];
  
  for (let i = 0; i < perguntas.length; i++) {
    if (!perguntas[i]) {
      alert('⚠️ Por favor, responda a pergunta: ' + nomesPerguntas[i]);
      return;
    }
  }

  // CÁLCULO DA ESTIMATIVA
  const areaNum = parseFloat(area);
  
  const valoresBase = {
    moderno: 180,
    rustico: 160,
    classico: 200,
    industrial: 170,
    sustentavel: 190,
    contemporaneo: 185
  };

  const multiplicadorAndares = {
    '1': 1,
    '2': 1.3,
    '3': 1.5
  };

  const multiplicadorComodos = {
    '2': 0.8,
    '3': 1,
    '4': 1.2,
    '5': 1.4
  };

  const multiplicadorAnimais = {
    'nenhum': 1,
    'cachorro': 1.05,
    'gato': 1.05,
    'ambos': 1.1
  };

  const multiplicadorCriancas = {
    'nao': 1,
    'sim': 1.08
  };

  const multiplicadorPessoas = {
    '1': 0.9,
    '2': 1,
    '3': 1.1,
    '5': 1.2
  };

  const valorBase = areaNum * (valoresBase[estilo.value] || 170);
  const valorComPessoas = valorBase * (multiplicadorPessoas[pessoas.value] || 1);
  const valorComCriancas = valorComPessoas * (multiplicadorCriancas[criancas.value] || 1);
  const valorComAnimais = valorComCriancas * (multiplicadorAnimais[animais.value] || 1);
  const valorComAndares = valorComAnimais * (multiplicadorAndares[andares.value] || 1);
  const valorComComodos = valorComAndares * (multiplicadorComodos[comodos.value] || 1);

  const estimativaFinal = Math.round(valorComComodos / 100) * 100;
  const estimativaMin = Math.round(estimativaFinal * 0.85 / 100) * 100;
  const estimativaMax = Math.round(estimativaFinal * 1.15 / 100) * 100;

  const orcamentoMap = {
    'baixo': 15000,
    'medio': 40000,
    'alto': 80000,
    'luxo': 120000
  };
  const orcamentoCliente = orcamentoMap[orcamento.value] || 0;

  let estimativaFinalAjustada = estimativaFinal;
  let observacaoOrcamento = '';

  if (orcamentoCliente > estimativaFinal * 1.3) {
    estimativaFinalAjustada = Math.round(estimativaFinal * 1.15 / 100) * 100;
    observacaoOrcamento = '💡 Seu orçamento está acima da média para este tipo de projeto. Podemos incluir acabamentos premium e soluções exclusivas!';
  } else if (orcamentoCliente < estimativaFinal * 0.7) {
    observacaoOrcamento = '💡 Seu orçamento está abaixo da média. Podemos criar um projeto enxuto com opções mais econômicas sem perder a qualidade!';
  } else {
    observacaoOrcamento = '✅ Seu orçamento está alinhado com a estimativa do projeto!';
  }

  const estiloDados = dadosEstilos[estilo.value];

  // EXIBIR RESULTADO - Esconder formulário e mostrar resultado
  document.getElementById('formQuestionario').style.display = 'none';
  const resultadoDiv = document.getElementById('resultadoQuestionario');
  resultadoDiv.classList.remove('hidden');

  // 1. ESTILO COM IMAGEM
  document.getElementById('estiloResultado').innerHTML = `
    <div style="text-align: center; padding: 20px 0;">
      <div style="font-size: 4rem;">${estiloDados.icone}</div>
      <h2 style="color: #6C2BD9; font-family: var(--font-serif); font-size: 2.2rem; margin: 10px 0;">${estiloDados.nome}</h2>
      <p style="color: var(--text-muted); font-size: 1.1rem;">${estiloDados.descricao}</p>
      
      <div style="margin: 20px auto; max-width: 600px; border-radius: 12px; overflow: hidden; box-shadow: var(--shadow-hover); border: 3px solid var(--amethyst-soft);">
        <img src="${estiloDados.imagem}" alt="${estiloDados.nome}" style="width: 100%; height: auto; display: block; transition: var(--transition);">
      </div>
      <p style="font-size: 0.8rem; color: var(--gray); margin-top: 5px;">📷 Exemplo de referência para ${estiloDados.nome}</p>
    </div>
  `;

  // 2. DETALHES DO PROJETO
  const pessoasTexto = {
    '1': '1 pessoa (Sozinho)',
    '2': '2 pessoas (Casal)',
    '3': '3 a 4 pessoas',
    '5': '5 ou mais pessoas'
  };

  const criancasTexto = {
    'nao': '❌ Não',
    'sim': '✅ Sim'
  };

  const animaisTexto = {
    'nenhum': '❌ Nenhum',
    'cachorro': '🐕 Cachorro',
    'gato': '🐈 Gato',
    'ambos': '🐕🐈 Ambos'
  };

  const comodosTexto = {
    '2': '🏠 2 cômodos',
    '3': '🏠 3 cômodos',
    '4': '🏠 4 cômodos',
    '5': '🏠 5+ cômodos'
  };

  const andaresTexto = {
    '1': '📐 1 andar',
    '2': '📐 2 andares',
    '3': '📐 3 ou mais andares'
  };

  document.getElementById('detalhesResultado').innerHTML = `
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin: 20px 0;">
      <div style="background: var(--bg-color); padding: 14px; border-radius: 10px; border-left: 3px solid var(--amethyst);">
        <p style="font-weight: 300; font-size: 0.85rem; color: var(--gray);">👤 Cliente</p>
        <p style="font-weight: 600; color: var(--text-color);">${nome}</p>
      </div>
      <div style="background: var(--bg-color); padding: 14px; border-radius: 10px; border-left: 3px solid var(--amethyst);">
        <p style="font-weight: 300; font-size: 0.85rem; color: var(--gray);">👨‍👩‍👧‍👦 Pessoas</p>
        <p style="font-weight: 600; color: var(--text-color);">${pessoasTexto[pessoas.value]}</p>
      </div>
      <div style="background: var(--bg-color); padding: 14px; border-radius: 10px; border-left: 3px solid var(--amethyst);">
        <p style="font-weight: 300; font-size: 0.85rem; color: var(--gray);">👶 Crianças</p>
        <p style="font-weight: 600; color: var(--text-color);">${criancasTexto[criancas.value]}</p>
      </div>
      <div style="background: var(--bg-color); padding: 14px; border-radius: 10px; border-left: 3px solid var(--amethyst);">
        <p style="font-weight: 300; font-size: 0.85rem; color: var(--gray);">🐕 Animais</p>
        <p style="font-weight: 600; color: var(--text-color);">${animaisTexto[animais.value]}</p>
      </div>
      <div style="background: var(--bg-color); padding: 14px; border-radius: 10px; border-left: 3px solid var(--amethyst);">
        <p style="font-weight: 300; font-size: 0.85rem; color: var(--gray);">📐 Área</p>
        <p style="font-weight: 600; color: var(--text-color);">${areaNum} m²</p>
      </div>
      <div style="background: var(--bg-color); padding: 14px; border-radius: 10px; border-left: 3px solid var(--amethyst);">
        <p style="font-weight: 300; font-size: 0.85rem; color: var(--gray);">🏠 Cômodos</p>
        <p style="font-weight: 600; color: var(--text-color);">${comodosTexto[comodos.value]}</p>
      </div>
      <div style="background: var(--bg-color); padding: 14px; border-radius: 10px; border-left: 3px solid var(--amethyst);">
        <p style="font-weight: 300; font-size: 0.85rem; color: var(--gray);">📐 Andares</p>
        <p style="font-weight: 600; color: var(--text-color);">${andaresTexto[andares.value]}</p>
      </div>
      <div style="background: var(--bg-color); padding: 14px; border-radius: 10px; border-left: 3px solid var(--amethyst);">
        <p style="font-weight: 300; font-size: 0.85rem; color: var(--gray);">🎨 Estilo</p>
        <p style="font-weight: 600; color: var(--text-color);">${estiloDados.nome}</p>
      </div>
    </div>
  `;

  // 3. ESTIMATIVA DE INVESTIMENTO
  document.getElementById('estimativaResultado').innerHTML = `
    <div style="background: var(--panel-bg); border-radius: 12px; padding: 20px; margin: 15px 0; border: 2px solid var(--amethyst-soft);">
      <h3 style="font-family: var(--font-serif); color: var(--amethyst); text-align: center; margin-bottom: 15px;">
        💰 Estimativa de Investimento
      </h3>
      <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 15px; text-align: center;">
        <div style="padding: 12px; background: var(--bg-color); border-radius: 10px;">
          <p style="font-size: 0.8rem; color: var(--gray);">Mínimo</p>
          <p style="font-size: 1.4rem; font-weight: 700; color: var(--text-color);">R$ ${estimativaMin.toLocaleString()}</p>
        </div>
        <div style="padding: 12px; background: var(--amethyst-soft); border-radius: 10px; border: 2px solid var(--amethyst);">
          <p style="font-size: 0.8rem; color: var(--gray);">Estimado</p>
          <p style="font-size: 1.8rem; font-weight: 700; color: var(--amethyst);">R$ ${estimativaFinalAjustada.toLocaleString()}</p>
        </div>
        <div style="padding: 12px; background: var(--bg-color); border-radius: 10px;">
          <p style="font-size: 0.8rem; color: var(--gray);">Máximo</p>
          <p style="font-size: 1.4rem; font-weight: 700; color: var(--text-color);">R$ ${estimativaMax.toLocaleString()}</p>
        </div>
      </div>
      <p style="text-align: center; margin-top: 12px; font-size: 0.9rem; color: var(--gray);">
        ${observacaoOrcamento}
      </p>
      <p style="text-align: center; margin-top: 8px; font-size: 0.8rem; color: var(--gray);">
        * Estimativa baseada em ${areaNum}m² • ${pessoasTexto[pessoas.value]} • ${animaisTexto[animais.value]}
      </p>
    </div>
  `;

  // 4. RECOMENDAÇÕES
  document.getElementById('recomendacoesResultado').innerHTML = `
    <div style="background: var(--amethyst-soft); border-radius: 12px; padding: 20px; margin-top: 15px; border-left: 5px solid var(--amethyst);">
      <h4 style="color: var(--amethyst-dark); margin-bottom: 8px; font-family: var(--font-serif);">💎 Recomendações para seu Projeto</h4>
      <p style="color: var(--text-color);">${estiloDados.recomendacao}</p>
      
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 12px;">
        <div style="background: var(--panel-bg); padding: 10px 14px; border-radius: 8px;">
          <p style="font-size: 0.8rem; color: var(--gray);">🎨 Paleta de Cores</p>
          <p style="font-weight: 600; color: var(--text-color); font-size: 0.9rem;">${estiloDados.cores}</p>
        </div>
        <div style="background: var(--panel-bg); padding: 10px 14px; border-radius: 8px;">
          <p style="font-size: 0.8rem; color: var(--gray);">🧱 Materiais Sugeridos</p>
          <p style="font-weight: 600; color: var(--text-color); font-size: 0.9rem;">${estiloDados.materiais}</p>
        </div>
      </div>
      
      <div style="margin-top: 15px; padding: 12px; background: var(--panel-bg); border-radius: 8px; text-align: center;">
        <p style="font-size: 0.9rem; color: var(--text-muted);">
          📞 Agende uma consulta para transformarmos esse estilo em realidade! 
          <a href="#contato" style="color: var(--amethyst); font-weight: 600; text-decoration: none;">Clique aqui</a>
        </p>
      </div>
    </div>
  `;

  // Scroll para o resultado
  resultadoDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

// ============================================
// 5. REINICIAR QUESTIONÁRIO
// ============================================
document.getElementById('btnReiniciar').addEventListener('click', function() {
  document.getElementById('formQuestionario').style.display = 'block';
  document.getElementById('resultadoQuestionario').classList.add('hidden');
  
  document.getElementById('nomeCliente').value = '';
  document.getElementById('areaProjeto').value = '';
  
  document.querySelectorAll('input[type="radio"]').forEach(input => {
    input.checked = false;
  });
  
  document.getElementById('questionario').scrollIntoView({ behavior: 'smooth', block: 'start' });
});

// ============================================
// 6. ANIMAÇÃO DE ENTRADA DOS CARDS
// ============================================
function animarCards() {
  const cards = document.querySelectorAll('.card, .game-card');
  
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, 150 * index);
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  cards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(40px)';
    card.style.transition = 'all 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    setTimeout(() => {
      observer.observe(card);
    }, 100 * index);
  });
}

// ============================================
// 7. BOTÃO DE VOLTA AO TOPO
// ============================================
function criarBotaoTopo() {
  const btnTopo = document.createElement('button');
  btnTopo.innerHTML = '↑';
  btnTopo.setAttribute('aria-label', 'Voltar ao topo');
  btnTopo.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    background: #6C2BD9;
    color: white;
    border: none;
    border-radius: 50%;
    width: 54px;
    height: 54px;
    font-size: 26px;
    cursor: pointer;
    box-shadow: 0 4px 24px rgba(108, 43, 217, 0.4);
    transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    opacity: 0;
    transform: scale(0.8);
    z-index: 999;
    font-weight: bold;
  `;

  btnTopo.addEventListener('mouseenter', () => {
    btnTopo.style.transform = 'scale(1.12)';
    btnTopo.style.boxShadow = '0 6px 32px rgba(108, 43, 217, 0.6)';
  });

  btnTopo.addEventListener('mouseleave', () => {
    btnTopo.style.transform = 'scale(1)';
    btnTopo.style.boxShadow = '0 4px 24px rgba(108, 43, 217, 0.4)';
  });

  btnTopo.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  document.body.appendChild(btnTopo);

  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      btnTopo.style.opacity = '1';
      btnTopo.style.transform = 'scale(1)';
    } else {
      btnTopo.style.opacity = '0';
      btnTopo.style.transform = 'scale(0.8)';
    }
  });

  return btnTopo;
}

// ============================================
// 8. ATUALIZAR ESTILO DO BOTÃO DE TEMA
// ============================================
function atualizarEstiloBotaoTema() {
  const btnTema = document.getElementById('btnTema');
  if (document.body.classList.contains('dark-mode')) {
    btnTema.style.background = 'rgba(139, 92, 246, 0.3)';
    btnTema.style.borderColor = 'rgba(139, 92, 246, 0.3)';
  } else {
    btnTema.style.background = 'rgba(255,255,255,0.08)';
    btnTema.style.borderColor = 'rgba(255,255,255,0.15)';
  }
}

// ============================================
// 9. INICIALIZAÇÃO
// ============================================
document.addEventListener('DOMContentLoaded', function() {
  carregarFonteSalva();
  carregarTemaSalvo();
  animarCards();
  criarBotaoTopo();
  atualizarEstiloBotaoTema();
  
  const observerTema = new MutationObserver(function() {
    atualizarEstiloBotaoTema();
  });
  observerTema.observe(document.body, {
    attributes: true,
    attributeFilter: ['class']
  });

  console.log('💎 AMETHYST STUDIO');
  console.log('✦ Transformando espaços, criando almas');
  console.log('📍 Serra Gaúcha - RS');
  console.log('🏛️ Questionário de Pré-Projeto ativo!');
});

// ============================================
// 10. PREVENIR ERROS (Fallback)
// ============================================
document.addEventListener('DOMContentLoaded', function() {
  const elementos = ['btnAumentarFonte', 'btnDiminuirFonte', 'btnTema', 'formQuestionario', 'btnReiniciar'];
  elementos.forEach(id => {
    if (!document.getElementById(id)) {
      console.warn('⚠️ Elemento "' + id + '" não encontrado no DOM');
    }
  });
});

// ============================================
// 11. ADAPTAR PARA TELAS PEQUENAS
// ============================================
window.addEventListener('resize', function() {
  const btnTopo = document.querySelector('button[aria-label="Voltar ao topo"]');
  if (window.innerWidth < 480 && btnTopo) {
    btnTopo.style.width = '44px';
    btnTopo.style.height = '44px';
    btnTopo.style.fontSize = '20px';
    btnTopo.style.bottom = '20px';
    btnTopo.style.right = '20px';
  } else if (btnTopo) {
    btnTopo.style.width = '54px';
    btnTopo.style.height = '54px';
    btnTopo.style.fontSize = '26px';
    btnTopo.style.bottom = '30px';
    btnTopo.style.right = '30px';
  }
});

console.log('✅ Amethyst Studio carregado com sucesso!');