// Conteúdo do guia, em português (pt) e inglês (en).
// Cada artigo: categoria, pergunta, resposta (parágrafos), pontos-chave e referências.
// "nivel" marca a urgência: "112" (emergência), "medico" (procurar médico em breve).
// Para acrescentar um artigo, copia um bloco e muda o texto. Revê sempre com a tua prática clínica.

const PUBMED = (t) => "https://pubmed.ncbi.nlm.nih.gov/?term=" + encodeURIComponent(t);

const REFS = {
  finucane2020: { txt: "Finucane LM et al. (2020). International framework for red flags for potential serious spinal pathologies. JOSPT, 50(7), 350–372.", url: PUBMED("International Framework for Red Flags for Potential Serious Spinal Pathologies") },
  nice59: { txt: "NICE (2016, atualizada 2020). Low back pain and sciatica in over 16s: assessment and management (NG59).", url: "https://www.nice.org.uk/guidance/ng59" },
  nice158: { txt: "NICE (2020). Venous thromboembolic diseases: diagnosis, management and thrombophilia testing (NG158).", url: "https://www.nice.org.uk/guidance/ng158" },
  nhsStroke: { txt: "NHS. Stroke: symptoms (regra FAST).", url: "https://www.nhs.uk/conditions/stroke/symptoms/" },
  dahm2010: { txt: "Dahm KT et al. (2010). Advice to rest in bed versus advice to stay active for acute low-back pain and sciatica. Cochrane Database of Systematic Reviews, CD007612.", url: PUBMED("Advice to rest in bed versus advice to stay active for acute low-back pain and sciatica") },
  hayden2021: { txt: "Hayden JA et al. (2021). Exercise therapy for chronic low back pain. Cochrane Database of Systematic Reviews, CD009790.", url: PUBMED("Hayden Exercise therapy for chronic low back pain Cochrane 2021") },
  blanpied2017: { txt: "Blanpied PR et al. (2017). Neck pain: revision 2017. Clinical practice guidelines. JOSPT, 47(7), A1–A83.", url: PUBMED("Neck Pain: Revision 2017 Clinical Practice Guidelines") },
  bleakley2004: { txt: "Bleakley C, McDonough S, MacAuley D (2004). The use of ice in the treatment of acute soft-tissue injury: a systematic review of randomized controlled trials. Am J Sports Med, 32(1), 251–261.", url: PUBMED("The use of ice in the treatment of acute soft-tissue injury: a systematic review of randomized controlled trials") },
  french2006: { txt: "French SD et al. (2006). Superficial heat or cold for low back pain. Cochrane Database of Systematic Reviews, CD004750.", url: PUBMED("Superficial heat or cold for low back pain") },
  dubois2020: { txt: "Dubois B, Esculier JF (2020). Soft-tissue injuries simply need PEACE and LOVE. Br J Sports Med, 54(2), 72–73.", url: PUBMED("Soft-tissue injuries simply need PEACE and LOVE") },
  hotfiel2018: { txt: "Hotfiel T et al. (2018). Advances in delayed-onset muscle soreness (DOMS): part I. Sportverletz Sportschaden, 32(4), 243–250.", url: PUBMED("Advances in Delayed-Onset Muscle Soreness (DOMS) Part I Pathogenesis and Diagnostics") },
  cheung2003: { txt: "Cheung K, Hume P, Maxwell L (2003). Delayed onset muscle soreness: treatment strategies and performance factors. Sports Med, 33(2), 145–164.", url: PUBMED("Delayed onset muscle soreness: treatment strategies and performance factors") },
  carnes2010: { txt: "Carnes D et al. (2010). Adverse events and manual therapy: a systematic review. Man Ther, 15(4), 355–363.", url: PUBMED("Adverse events and manual therapy: a systematic review") },
  shrestha2018: { txt: "Shrestha N et al. (2018). Workplace interventions for reducing sitting at work. Cochrane Database of Systematic Reviews, CD010912.", url: PUBMED("Workplace interventions for reducing sitting at work") },
  who2020: { txt: "Bull FC et al. (2020). World Health Organization 2020 guidelines on physical activity and sedentary behaviour. Br J Sports Med, 54(24), 1451–1462.", url: PUBMED("World Health Organization 2020 guidelines on physical activity and sedentary behaviour") },
  moseley2015: { txt: "Moseley GL, Butler DS (2015). Fifteen years of explaining pain: the past, present, and future. J Pain, 16(9), 807–813.", url: PUBMED("Fifteen years of explaining pain: the past, present, and future") }
};

const CATEGORIAS = [
  { id: "urgencia", pt: "Quando procurar ajuda", en: "When to seek help" },
  { id: "normal", pt: "Isto é normal?", en: "Is this normal?" },
  { id: "gelo", pt: "Gelo ou calor", en: "Ice or heat" },
  { id: "fazer", pt: "O que posso fazer", en: "What can I do" },
  { id: "dor", pt: "Perceber a dor", en: "Understanding pain" }
];

const ARTIGOS = [
  // ---------- Quando procurar ajuda ----------
  {
    id: "emergencia", cat: "urgencia", nivel: "112", refs: ["nhsStroke", "finucane2020"],
    pt: { p: "Quando devo ligar já para o 112?",
      r: ["Alguns sintomas não podem esperar por uma consulta. Se tiver algum dos seguintes, ligue 112 ou vá à urgência agora."],
      l: ["Dor no peito, aperto ou falta de ar.", "Boca ao lado, fraqueza num braço ou perna, ou dificuldade em falar, de início súbito.", "Perda de controlo da bexiga ou do intestino, ou dormência na zona entre as pernas, com dor nas costas.", "Fraqueza nas pernas que aparece ou piora rapidamente.", "Dor forte depois de uma queda ou acidente importante.", "Dor de cabeça súbita e muito intensa, a pior da sua vida."] },
    en: { p: "When should I call emergency services right away?",
      r: ["Some symptoms cannot wait for an appointment. If you have any of the following, call your emergency number (112 in Europe) or go to the emergency department now."],
      l: ["Chest pain, tightness or shortness of breath.", "Face drooping, weakness in an arm or leg, or difficulty speaking that starts suddenly.", "Loss of bladder or bowel control, or numbness between the legs, together with back pain.", "Leg weakness that appears or gets worse quickly.", "Severe pain after a major fall or accident.", "A sudden, extremely severe headache, the worst of your life."] }
  },
  {
    id: "medico-breve", cat: "urgencia", nivel: "medico", refs: ["finucane2020", "nice158", "nice59"],
    pt: { p: "Quando devo procurar um médico nas próximas 24 a 48 horas?",
      r: ["Estes sinais não são sempre graves, mas precisam de ser avaliados por um médico em breve. Pode ligar para o SNS 24 (808 24 24 24) para saber onde ir."],
      l: ["Dor nas costas com febre ou mal-estar geral.", "Perda de peso sem explicação, ou história de cancro, com dor nova nas costas.", "Dor que não alivia em nenhuma posição e acorda durante a noite.", "Barriga da perna inchada, quente, vermelha e dolorosa, sobretudo depois de uma viagem longa, cirurgia ou imobilização.", "Articulação vermelha, quente e inchada, com febre.", "Formigueiro, dormência ou fraqueza num braço ou perna que vão piorando."] },
    en: { p: "When should I see a doctor within 24 to 48 hours?",
      r: ["These signs are not always serious, but they need to be checked by a doctor soon. In Portugal you can call SNS 24 (808 24 24 24); elsewhere, contact your doctor or local health advice line."],
      l: ["Back pain with fever or feeling generally unwell.", "Unexplained weight loss, or a history of cancer, with new back pain.", "Pain that is not relieved in any position and wakes you at night.", "A swollen, warm, red and painful calf, especially after a long journey, surgery or immobilisation.", "A red, hot, swollen joint with fever.", "Tingling, numbness or weakness in an arm or leg that keeps getting worse."] }
  },
  {
    id: "consulta", cat: "urgencia", nivel: null, refs: ["nice59", "blanpied2017"],
    pt: { p: "Quando devo marcar uma consulta com o meu osteopata ou médico?",
      r: ["A maior parte das dores de costas e de pescoço melhora em poucas semanas. Vale a pena marcar uma consulta se:"],
      l: ["A dor não melhora ao fim de 2 a 4 semanas, mesmo mantendo-se ativo.", "A dor desce pela perna abaixo do joelho, ou pelo braço até à mão.", "A dor o impede de trabalhar, dormir ou fazer as atividades do dia a dia.", "A dor volta muitas vezes e quer perceber como a prevenir."] },
    en: { p: "When should I book an appointment with my osteopath or doctor?",
      r: ["Most back and neck pain improves within a few weeks. It is worth booking an appointment if:"],
      l: ["The pain does not improve after 2 to 4 weeks, even when you stay active.", "The pain travels down the leg below the knee, or down the arm to the hand.", "The pain stops you from working, sleeping or doing daily activities.", "The pain keeps coming back and you want to learn how to prevent it."] }
  },

  // ---------- Isto é normal? ----------
  {
    id: "dor-tratamento", cat: "normal", nivel: null, refs: ["carnes2010"],
    pt: { p: "Fiquei dorido depois do tratamento. É normal?",
      r: ["Sim, é frequente. Depois de terapia manual, muitas pessoas sentem dor ligeira, rigidez, cansaço ou uma ligeira dor de cabeça. Estas reações costumam aparecer nas primeiras 24 horas e desaparecer em 1 a 3 dias.", "Pode ajudar manter-se em movimento suave, aplicar calor numa zona rígida e beber água."],
      l: ["Contacte o seu osteopata se a dor for intensa, aumentar ao fim de 3 dias, ou vier com formigueiro, fraqueza ou tonturas fortes."] },
    en: { p: "I feel sore after my treatment. Is that normal?",
      r: ["Yes, it is common. After manual therapy, many people feel mild pain, stiffness, tiredness or a slight headache. These reactions usually start within the first 24 hours and settle within 1 to 3 days.", "Gentle movement, applying heat to a stiff area and drinking water can help."],
      l: ["Contact your osteopath if the pain is severe, gets worse after 3 days, or comes with tingling, weakness or marked dizziness."] }
  },
  {
    id: "doms", cat: "normal", nivel: null, refs: ["hotfiel2018", "cheung2003"],
    pt: { p: "Tenho dores musculares um ou dois dias depois do exercício. É normal?",
      r: ["Sim. Chama-se dor muscular de início tardio. Aparece 12 a 24 horas depois de um exercício novo ou mais intenso, é mais forte entre as 24 e as 72 horas e desaparece em cerca de uma semana. Não significa que se tenha lesionado.", "Os músculos ficam doridos ao toque e ao movimento, mas raramente doem em repouso."],
      l: ["Pode continuar a mexer-se: movimento leve costuma aliviar.", "Se a dor for súbita durante o exercício, localizada num ponto, ou com inchaço marcado, pode ser uma lesão e deve ser avaliada.", "Urina escura com dor muscular muito intensa depois de exercício exige ida ao médico no próprio dia."] },
    en: { p: "My muscles ache one or two days after exercise. Is that normal?",
      r: ["Yes. It is called delayed onset muscle soreness. It starts 12 to 24 hours after new or harder exercise, peaks between 24 and 72 hours and goes away in about a week. It does not mean you are injured.", "Muscles feel sore to touch and movement, but rarely hurt at rest."],
      l: ["You can keep moving: light activity usually helps.", "Pain that starts suddenly during exercise, is in one specific spot, or comes with marked swelling may be an injury and should be checked.", "Dark urine with very intense muscle pain after exercise needs a doctor the same day."] }
  },
  {
    id: "rigidez-manha", cat: "normal", nivel: null, refs: ["nice59"],
    pt: { p: "Acordo com as costas rígidas, mas melhora ao longo da manhã. É normal?",
      r: ["Uma rigidez ligeira ao acordar, que passa em menos de 30 minutos depois de se mexer, é comum e costuma ser benigna. Movimento suave ao levantar e um duche quente ajudam."],
      l: ["Fale com o seu médico se a rigidez durar mais de 30 minutos todas as manhãs, durante semanas, sobretudo se tiver menos de 45 anos. Pode ser um sinal de uma doença inflamatória que vale a pena despistar."] },
    en: { p: "I wake up with a stiff back that improves during the morning. Is that normal?",
      r: ["Mild stiffness on waking that eases within 30 minutes of moving is common and usually harmless. Gentle movement when you get up and a warm shower help."],
      l: ["Talk to your doctor if the stiffness lasts more than 30 minutes every morning for weeks, especially if you are under 45. It can be a sign of an inflammatory condition worth checking."] }
  },
  {
    id: "dor-exercicio", cat: "normal", nivel: null, refs: ["hayden2021", "moseley2015"],
    pt: { p: "Os exercícios que me deram doem um pouco. Devo parar?",
      r: ["Um desconforto ligeiro durante os exercícios é aceitável e muitas vezes faz parte da recuperação. Uma regra simples: a dor durante o exercício não deve passar de 3 a 4 em 10, e deve voltar ao que era no dia seguinte."],
      l: ["Pare e fale com quem lhe prescreveu os exercícios se a dor aumentar 2 ou mais pontos e não aliviar em 24 horas.", "Pare se aparecer formigueiro, dormência ou fraqueza."] },
    en: { p: "The exercises I was given hurt a little. Should I stop?",
      r: ["Mild discomfort during exercise is acceptable and is often part of recovery. A simple rule: pain during exercise should stay at or below 3 to 4 out of 10, and be back to its usual level the next day."],
      l: ["Stop and talk to whoever prescribed the exercises if the pain rises by 2 or more points and does not settle within 24 hours.", "Stop if you develop tingling, numbness or weakness."] }
  },

  // ---------- Gelo ou calor ----------
  {
    id: "gelo-ou-calor", cat: "gelo", nivel: null, refs: ["bleakley2004", "french2006", "dubois2020"],
    pt: { p: "Gelo ou calor: qual devo usar?",
      r: ["Depende do tipo de dor."],
      l: ["Lesão recente (entorse, pancada, distensão), com a zona inchada, quente ou vermelha: o frio pode aliviar a dor nas primeiras 48 a 72 horas.", "Rigidez, contratura ou dor de costas sem lesão recente: o calor costuma aliviar melhor.", "Dor muscular depois do exercício: as duas opções podem aliviar; escolha a que lhe sabe melhor.", "Em caso de dúvida, use o que lhe dá mais alívio, sem exagerar no tempo."] },
    en: { p: "Ice or heat: which should I use?",
      r: ["It depends on the type of pain."],
      l: ["Recent injury (sprain, knock, strain) with a swollen, warm or red area: cold can ease pain in the first 48 to 72 hours.", "Stiffness, muscle tightness or back pain without a recent injury: heat usually works better.", "Muscle soreness after exercise: both can help; choose the one that feels better.", "If in doubt, use whichever gives you more relief, without overdoing the time."] }
  },
  {
    id: "como-gelo", cat: "gelo", nivel: null, refs: ["bleakley2004", "dubois2020"],
    pt: { p: "Como e durante quanto tempo devo pôr gelo?",
      r: ["Aplique o frio durante 10 a 20 minutos de cada vez, até de 2 em 2 horas, nos primeiros dias depois da lesão. Ponha sempre um pano fino entre o gelo e a pele."],
      l: ["Não adormeça com gelo aplicado.", "Não aplique em pele com má sensibilidade, feridas abertas ou má circulação.", "O frio alivia a dor, mas não acelera a cicatrização. Movimento suave e progressivo, dentro do que a dor permite, é importante para recuperar."] },
    en: { p: "How and for how long should I apply ice?",
      r: ["Apply cold for 10 to 20 minutes at a time, up to every 2 hours, in the first days after the injury. Always place a thin cloth between the ice and your skin."],
      l: ["Do not fall asleep with ice on.", "Do not apply it to skin with poor sensation, open wounds or poor circulation.", "Cold eases pain but does not speed up healing. Gentle, gradual movement within what the pain allows is important for recovery."] }
  },
  {
    id: "como-calor", cat: "gelo", nivel: null, refs: ["french2006"],
    pt: { p: "Como devo aplicar calor?",
      r: ["Use um saco de água quente, uma almofada térmica ou um duche quente, durante 15 a 20 minutos. O calor deve ser agradável, nunca a queimar."],
      l: ["Não use calor numa zona vermelha, quente e inchada, nem numa lesão das últimas 48 horas.", "Não adormeça com uma almofada elétrica ligada.", "O calor funciona melhor quando é seguido de movimento suave."] },
    en: { p: "How should I apply heat?",
      r: ["Use a hot water bottle, a heat pad or a warm shower for 15 to 20 minutes. Heat should feel comfortable, never burning."],
      l: ["Do not use heat on an area that is red, hot and swollen, or on an injury from the last 48 hours.", "Do not fall asleep with an electric heat pad switched on.", "Heat works best when followed by gentle movement."] }
  },

  // ---------- O que posso fazer ----------
  {
    id: "lombar-repouso", cat: "fazer", nivel: null, refs: ["dahm2010", "nice59", "hayden2021"],
    pt: { p: "Com dor lombar, é melhor repousar ou mexer-me?",
      r: ["Mexer-se. Ficar de cama atrasa a recuperação. Manter as atividades do dia a dia, dentro do que a dor permite, ajuda a melhorar mais depressa e a voltar mais cedo ao trabalho.", "Pode ter de abrandar nos primeiros dias, mas evite ficar parado muito tempo."],
      l: ["Caminhadas curtas várias vezes ao dia são uma boa forma de começar.", "Mude de posição com frequência.", "Na dor que dura mais de 3 meses, o exercício regular é dos tratamentos com melhor evidência."] },
    en: { p: "With low back pain, is it better to rest or keep moving?",
      r: ["Keep moving. Bed rest slows recovery. Carrying on with daily activities, as far as the pain allows, helps you recover faster and return to work sooner.", "You may need to slow down for the first few days, but avoid staying still for long."],
      l: ["Short walks several times a day are a good way to start.", "Change position often.", "For pain lasting more than 3 months, regular exercise is one of the treatments with the best evidence."] }
  },
  {
    id: "cervical", cat: "fazer", nivel: null, refs: ["blanpied2017"],
    pt: { p: "Tenho dor no pescoço. O que posso fazer?",
      r: ["Na maioria dos casos, a dor no pescoço melhora com movimento suave e com o tempo. Mexer o pescoço dentro do que é confortável, várias vezes ao dia, ajuda mais do que mantê-lo imóvel."],
      l: ["Faça pausas ao computador e ao telemóvel, mudando de posição.", "Exercícios de mobilidade e de fortalecimento do pescoço e dos ombros têm boa evidência.", "Procure ajuda se a dor descer pelo braço com formigueiro ou fraqueza, ou se vier com tonturas, alterações da visão ou dificuldade em engolir."] },
    en: { p: "I have neck pain. What can I do?",
      r: ["In most cases, neck pain improves with gentle movement and time. Moving your neck within a comfortable range several times a day helps more than keeping it still."],
      l: ["Take breaks from the computer and phone, and change position.", "Mobility and strengthening exercises for the neck and shoulders have good evidence.", "Seek help if the pain travels down the arm with tingling or weakness, or comes with dizziness, vision changes or difficulty swallowing."] }
  },
  {
    id: "treinar-dorido", cat: "fazer", nivel: null, refs: ["cheung2003", "hotfiel2018"],
    pt: { p: "Posso treinar com dores musculares do treino anterior?",
      r: ["Sim, com bom senso. A dor muscular tardia não é uma lesão, e treinar não a agrava. Durante 1 a 3 dias, a força e a coordenação podem estar um pouco reduzidas."],
      l: ["Prefira um treino mais leve ou de outra zona do corpo.", "Evite nesses dias esforços máximos, sprints e saltos intensos, quando o risco de lesão é maior.", "Aumente o treino de forma gradual: o corpo adapta-se e as dores diminuem nas sessões seguintes."] },
    en: { p: "Can I train with muscle soreness from my last workout?",
      r: ["Yes, sensibly. Delayed onset muscle soreness is not an injury, and training does not make it worse. For 1 to 3 days, strength and coordination may be slightly reduced."],
      l: ["Choose a lighter session or work a different part of the body.", "On those days avoid maximal efforts, sprints and intense jumping, when the risk of injury is higher.", "Increase training gradually: the body adapts and soreness decreases in the following sessions."] }
  },
  {
    id: "depois-tratamento", cat: "fazer", nivel: null, refs: ["carnes2010"],
    pt: { p: "O que posso fazer depois de um tratamento de osteopatia?",
      r: ["Pode fazer a sua vida normal. Nas primeiras 24 horas, prefira atividade leve a moderada e evite esforços muito intensos se se sentir dorido."],
      l: ["Movimento suave e caminhadas são bem-vindos.", "Faça os exercícios que lhe foram recomendados.", "Se tiver dúvidas sobre um desporto ou esforço específico, pergunte ao seu osteopata."] },
    en: { p: "What can I do after an osteopathy treatment?",
      r: ["You can carry on with normal life. In the first 24 hours, prefer light to moderate activity and avoid very intense effort if you feel sore."],
      l: ["Gentle movement and walking are welcome.", "Do the exercises you were recommended.", "If you are unsure about a specific sport or effort, ask your osteopath."] }
  },
  {
    id: "sentado", cat: "fazer", nivel: null, refs: ["shrestha2018", "who2020"],
    pt: { p: "Trabalho sentado muitas horas. O que posso fazer?",
      r: ["Não existe uma postura perfeita: a melhor postura é a próxima. O mais importante é não ficar muito tempo na mesma posição."],
      l: ["Levante-se e mexa-se 2 a 3 minutos a cada 30 a 60 minutos.", "Alterne entre sentado e de pé, se tiver essa possibilidade.", "Procure fazer pelo menos 150 minutos de atividade física moderada por semana, como recomenda a OMS."] },
    en: { p: "I work sitting down for many hours. What can I do?",
      r: ["There is no perfect posture: the best posture is your next one. What matters most is not staying in the same position for too long."],
      l: ["Get up and move for 2 to 3 minutes every 30 to 60 minutes.", "Alternate between sitting and standing if you can.", "Aim for at least 150 minutes of moderate physical activity per week, as recommended by the WHO."] }
  },
  {
    id: "medicamentos", cat: "fazer", nivel: null, refs: ["nice59"],
    pt: { p: "Posso tomar medicamentos para a dor?",
      r: ["Esta app não aconselha medicamentos nem doses. A escolha depende da sua saúde, de outros medicamentos que tome e do tipo de dor. Fale com o seu médico ou farmacêutico antes de tomar analgésicos ou anti-inflamatórios, sobretudo se tiver problemas de estômago, rins, coração ou tensão alta, ou se estiver grávida."],
      l: [] },
    en: { p: "Can I take painkillers?",
      r: ["This app does not advise on medicines or doses. The right choice depends on your health, other medicines you take and the type of pain. Talk to your doctor or pharmacist before taking painkillers or anti-inflammatories, especially if you have stomach, kidney or heart problems, high blood pressure, or are pregnant."],
      l: [] }
  },

  // ---------- Perceber a dor ----------
  {
    id: "dor-dano", cat: "dor", nivel: null, refs: ["moseley2015", "nice59"],
    pt: { p: "Ter dor significa que tenho uma lesão grave?",
      r: ["Não necessariamente. A dor é um sinal de proteção do corpo, e a sua intensidade nem sempre corresponde à gravidade do problema. Muitas dores fortes de costas, por exemplo, não têm nenhuma lesão grave por trás e melhoram bem.", "O stress, o sono, o cansaço e o medo de se mexer também influenciam a dor. Perceber isto ajuda muitas pessoas a recuperar a confiança no movimento."],
      l: ["Os exames de imagem (raio-X, ressonância) raramente são necessários na dor de costas sem sinais de alarme, e muitas alterações que mostram também aparecem em pessoas sem dor."] },
    en: { p: "Does pain mean I have a serious injury?",
      r: ["Not necessarily. Pain is a protective signal from the body, and how much it hurts does not always match how serious the problem is. Many intense back pains, for example, have no serious damage behind them and recover well.", "Stress, sleep, tiredness and fear of moving also affect pain. Understanding this helps many people regain confidence in movement."],
      l: ["Scans (X-ray, MRI) are rarely needed for back pain without red flags, and many changes they show also appear in people without pain."] }
  },
  {
    id: "inflamacao", cat: "dor", nivel: null, refs: ["dubois2020"],
    pt: { p: "O que é a inflamação e é sempre má?",
      r: ["A inflamação é a primeira fase da cicatrização. Depois de uma lesão, a zona pode ficar vermelha, quente, inchada e dorida durante alguns dias: é o corpo a trazer sangue e células de reparação.", "Na maior parte dos casos é normal e vai diminuindo. Proteger a zona nos primeiros dias e depois retomar o movimento de forma gradual ajuda a recuperar."],
      l: ["Procure um médico se a zona inchada, quente e vermelha vier com febre, se piorar ao fim de 2 a 3 dias, ou se não conseguir apoiar ou mexer o membro."] },
    en: { p: "What is inflammation, and is it always bad?",
      r: ["Inflammation is the first phase of healing. After an injury, the area may be red, warm, swollen and sore for a few days: this is the body bringing blood and repair cells.", "In most cases it is normal and settles. Protecting the area for the first days and then gradually returning to movement helps recovery."],
      l: ["See a doctor if the swollen, warm, red area comes with fever, gets worse after 2 to 3 days, or you cannot bear weight on or move the limb."] }
  }
];
