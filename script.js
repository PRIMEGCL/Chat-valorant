document.addEventListener('DOMContentLoaded', () => {
    const conversationDisplay = document.getElementById('conversation-display');
    const choicesArea = document.getElementById('choices-area');
    const restartButton = document.getElementById('restart-button');

    const conversationNodes = {
        start: {
            message: "Olá! Bem-vindo(a) ao Chat Valorant! Sobre o que quer conversar?",
            choices: [
                { text: "Dicas de Rank", nextNodeId: "tips" },
                { text: "Agentes", nextNodeId: "agents" },
                { text: "Mapas", nextNodeId: "maps" },
                { text: "Armas e Equipamentos", nextNodeId: "weapons" },
                { text: "Estratégias e Teamplay", nextNodeId: "strategy" },
                { text: "Curiosidades Valorant", nextNodeId: "funfacts" },
                { text: "Noticias e Atualizações", nextNodeId: "news" }
            ]
        },

        // =================== DICAS ===================
        tips: {
            message: "Dicas de Rank: pratique mira, comunicação e controle de spike. Quer dicas específicas?",
            choices:[
                { text:"Mira", nextNodeId:"tips_aim" }, 
                { text:"Comunicação", nextNodeId:"tips_comm" },
                { text:"Controle de Spike", nextNodeId:"tips_spike" },
                { text:"Estratégia Avançada", nextNodeId:"tips_advanced" },
                { text:"Voltar ao menu", nextNodeId:"start" }
            ]
        },
        tips_aim: { message:"Treine mira diariamente: use deathmatch, recoil e flick shots.", choices:[{ text:"Voltar ao menu", nextNodeId:"start" }]},
        tips_comm: { message:"Use callouts claros e combine estratégias com o time.", choices:[{ text:"Voltar ao menu", nextNodeId:"start" }]},
        tips_spike: { message:"Aprenda tempos de spike, defina prioridades e cubra ângulos.", choices:[{ text:"Voltar ao menu", nextNodeId:"start" }]},
        tips_advanced: { message:"Aprenda rotas, controle de utilidades e timings de rotação.", choices:[{ text:"Voltar ao menu", nextNodeId:"start" }]},

        // =================== AGENTES ===================
        agents: {
            message: "Agentes Valorant: cada um possui habilidades únicas. Quer detalhes de qual tipo?",
            choices:[
                { text:"Duelistas", nextNodeId:"agents_duelist" },
                { text:"Controladores", nextNodeId:"agents_controller" },
                { text:"Sentinelas", nextNodeId:"agents_sentinel" },
                { text:"Iniciadores", nextNodeId:"agents_initiator" },
                { text:"Voltar ao menu", nextNodeId:"start" }
            ]
        },
        agents_duelist: { message:"Duelistas: Jett, Phoenix, Reyna, Raze e Yoru. Foco em eliminar inimigos e abrir caminho.", choices:[{ text:"Voltar aos agentes", nextNodeId:"agents" }]},
        agents_controller: { message:"Controladores: Brimstone, Omen, Viper, Astra. Dominam áreas e bloqueiam visão inimiga.", choices:[{ text:"Voltar aos agentes", nextNodeId:"agents" }]},
        agents_sentinel: { message:"Sentinelas: Sage, Killjoy, Cypher, Chamber. Defendem sites e dão suporte ao time.", choices:[{ text:"Voltar aos agentes", nextNodeId:"agents" }]},
        agents_initiator: { message:"Iniciadores: Sova, Skye, Breach, KAY/O. Criam oportunidades e desestabilizam inimigos.", choices:[{ text:"Voltar aos agentes", nextNodeId:"agents" }]},

        // =================== MAPAS ===================
        maps: {
            message: "Mapas Valorant: Cada mapa tem ângulos e estratégias únicas. Quer detalhes de qual?",
            choices:[
                { text:"Bind", nextNodeId:"map_bind" },
                { text:"Haven", nextNodeId:"map_haven" },
                { text:"Split", nextNodeId:"map_split" },
                { text:"Ascent", nextNodeId:"map_ascent" },
                { text:"Icebox", nextNodeId:"map_icebox" },
                { text:"Fracture", nextNodeId:"map_fracture" },
                { text:"Voltar ao menu", nextNodeId:"start" }
            ]
        },
        map_bind: { message:"Bind: mapa com teletransportes. Use smokes e controle de sites para dominar.", choices:[{ text:"Voltar aos mapas", nextNodeId:"maps" }]},
        map_haven: { message:"Haven: mapa com 3 sites. Comunicação e rotação rápida são essenciais.", choices:[{ text:"Voltar aos mapas", nextNodeId:"maps" }]},
        map_split: { message:"Split: mapa com muitas escadas e plataformas. Controle de meio é crucial.", choices:[{ text:"Voltar aos mapas", nextNodeId:"maps" }]},
        map_ascent: { message:"Ascent: mapa com área central aberta. Controle do meio decide rounds.", choices:[{ text:"Voltar aos mapas", nextNodeId:"maps" }]},
        map_icebox: { message:"Icebox: mapa vertical com muitas linhas de visão. Posicionamento é vital.", choices:[{ text:"Voltar aos mapas", nextNodeId:"maps" }]},
        map_fracture: { message:"Fracture: mapa assimétrico com entradas diferentes. Comunicação é chave.", choices:[{ text:"Voltar aos mapas", nextNodeId:"maps" }]},

        // =================== ARMAS ===================
        weapons: {
            message: "Armas Valorant: cada arma tem recoil e dano diferentes. Quer detalhes de qual tipo?",
            choices:[
                { text:"Rifles", nextNodeId:"weapons_rifles" },
                { text:"Pistolas", nextNodeId:"weapons_pistols" },
                { text:"Snipers", nextNodeId:"weapons_snipers" },
                { text:"SMGs", nextNodeId:"weapons_smgs" },
                { text:"Shotguns", nextNodeId:"weapons_shotguns" },
                { text:"Voltar ao menu", nextNodeId:"start" }
            ]
        },
        weapons_rifles: { message:"Rifles: Vandal e Phantom são os mais usados. Domine o recoil para precisão.", choices:[{ text:"Voltar às armas", nextNodeId:"weapons" }]},
        weapons_pistols: { message:"Pistolas: Classic, Sheriff e Ghost. Essenciais para rounds econômicos.", choices:[{ text:"Voltar às armas", nextNodeId:"weapons" }]},
        weapons_snipers: { message:"Snipers: Operator e Marshal. Alta precisão, mas lento de movimentar.", choices:[{ text:"Voltar às armas", nextNodeId:"weapons" }]},
        weapons_smgs: { message:"SMGs: Spectre e Stinger. Alta cadência, bom para rounds iniciais.", choices:[{ text:"Voltar às armas", nextNodeId:"weapons" }]},
        weapons_shotguns: { message:"Shotguns: Bucky e Judge. Perfeitas para curtas distâncias.", choices:[{ text:"Voltar às armas", nextNodeId:"weapons" }]},

        // =================== ESTRATÉGIAS ===================
        strategy: {
            message:"Estratégias: comunicação, utilitários e rotações rápidas. Quer mais detalhes?",
            choices:[
                { text:"Execuções de Site", nextNodeId:"strategy_site" },
                { text:"Retakes", nextNodeId:"strategy_retakes" },
                { text:"Teamplay Avançado", nextNodeId:"strategy_teamplay" },
                { text:"Voltar ao menu", nextNodeId:"start" }
            ]
        },
        strategy_site: { message:"Para executar um site, smokes e flashes coordenadas são essenciais.", choices:[{ text:"Voltar às estratégias", nextNodeId:"strategy" }]},
        strategy_retakes: { message:"Retakes: utilize utilitários e comunicação precisa para recuperar sites.", choices:[{ text:"Voltar às estratégias", nextNodeId:"strategy" }]},
        strategy_teamplay: { message:"Teamplay avançado: combine ultimates e role swaps com seu time.", choices:[{ text:"Voltar às estratégias", nextNodeId:"strategy" }]},

        // =================== CURIOSIDADES ===================
        funfacts: {
            message:"Curiosidades Valorant: você sabia que Jett foi inspirada em personagens de anime?",
            choices:[
                { text:"Mais curiosidades", nextNodeId:"funfacts_more" },
                { text:"Voltar ao menu", nextNodeId:"start" }
            ]
        },
        funfacts_more: { message:"O mapa Icebox era chamado de 'Yeti' durante desenvolvimento. Muitas armas têm skins temáticas.", choices:[{ text:"Voltar ao menu", nextNodeId:"start" }]},

        // =================== NOTÍCIAS ===================
        news: {
            message:"Noticias Valorant: confira atualizações, novos agentes e patches recentes.",
            choices:[
                { text:"Último Patch", nextNodeId:"news_patch" },
                { text:"Novos Agentes", nextNodeId:"news_agents" },
                { text:"Eventos", nextNodeId:"news_events" },
                { text:"Voltar ao menu", nextNodeId:"start" }
            ]
        },
        news_patch: { message:"Último patch trouxe ajustes de balanceamento em armas e agentes.", choices:[{ text:"Voltar às notícias", nextNodeId:"news" }]},
        news_agents: { message:"Novo agente KAY/O adicionado recentemente.", choices:[{ text:"Voltar às notícias", nextNodeId:"news" }]},
        news_events: { message:"Evento Battle Pass ativo com skins exclusivas.", choices:[{ text:"Voltar às notícias", nextNodeId:"news" }]}
    };

    let currentNodeId = 'start';

    function addMessage(text, sender){
        const msg = document.createElement('div');
        msg.classList.add('message', sender+'-message');
        msg.textContent = text;
        conversationDisplay.appendChild(msg);
        msg.scrollIntoView({ behavior:"smooth", block:"end" });
    }

    function displayNode(nodeId){
        const node = conversationNodes[nodeId];
        if(!node) return;
        addMessage(node.message, 'bot');
        choicesArea.innerHTML = '';
        node.choices.forEach(choice => {
            const btn = document.createElement('button');
            btn.classList.add('choice-button');
            btn.textContent = choice.text;
            btn.addEventListener('click', () => handleChoice(choice.text, choice.nextNodeId));
            choicesArea.appendChild(btn);
        });
    }

    function handleChoice(text, nextNodeId){
        addMessage(text, 'user');
        currentNodeId = nextNodeId;
        setTimeout(() => displayNode(nextNodeId), 300);
    }

    restartButton.addEventListener('click', () => {
        conversationDisplay.innerHTML = '';
        currentNodeId = 'start';
        displayNode(currentNodeId);
    });

    displayNode(currentNodeId);
});
