
const copy = {
pt:{
q:[["Qual é o seu objetivo principal?",["Aprender uma habilidade nova","Melhorar meu trabalho ou negócio","Organizar minha rotina","Criar conteúdo ou projetos"]],["Qual é seu ponto de partida?",["Estou começando do zero","Já tenho alguma experiência","Tenho experiência e quero avançar"]],["O que mais pesa na sua decisão?",["Preço e custo total","Facilidade de usar","Qualidade e profundidade","Suporte e segurança"]],["Como prefere avançar?",["Quero aprender no meu ritmo","Preciso de orientação passo a passo","Quero uma ferramenta prática","Ainda estou descobrindo"]]],
result:["Seu caminho começa pelo objetivo, não pelo produto.","Antes de comprar, compare opções que atendam ao seu nível e ao seu orçamento.","Não recomendamos um produto sem dados suficientes para avaliar. Use o Radar 5D para analisar cada opção com transparência."]
},
en:{
q:[["What is your main goal?",["Learn a new skill","Improve my work or business","Organize my routine","Create content or projects"]],["Where are you starting from?",["I am starting from zero","I have some experience","I am experienced and want to advance"]],["What matters most in your decision?",["Price and total cost","Ease of use","Quality and depth","Support and safety"]],["How would you like to move forward?",["Learn at my own pace","Get step-by-step guidance","Use a practical tool","I am still exploring"]]],
result:["Start with your goal, not with a product.","Compare options that match your level and budget before buying.","We do not recommend a product without enough evidence to assess it. Use the 5D Radar to evaluate each option transparently."]
}
};
let lang=document.documentElement.lang.startsWith("en")?"en":"pt",answers=[],step=0;
const $=s=>document.querySelector(s);
function renderStep(){const c=copy[lang],host=$("#wizard");if(!host)return;host.innerHTML=`<div class="eyebrow">${lang==="pt"?"ETAPA":"STEP"} ${step+1} / 4</div><div class="progress"><span style="width:${(step+1)*25}%"></span></div><div class="step active"><h3>${c.q[step][0]}</h3><div class="options">${c.q[step][1].map((v,i)=>`<button class="option" data-i="${i}">${v}</button>`).join("")}</div></div>`;host.querySelectorAll(".option").forEach(b=>b.addEventListener("click",()=>{answers[step]=Number(b.dataset.i);if(step<3){step++;renderStep()}else showResult()}))}
function showResult(){const c=copy[lang];$("#wizard").style.display="none";const r=$("#result");r.classList.add("show");r.innerHTML=`<div class="eyebrow">${lang==="pt"?"SEU MAPA INICIAL":"YOUR STARTING MAP"}</div><h3>${c.result[0]}</h3><div class="resultbox"><strong>${c.result[1]}</strong><p>${c.result[2]}</p><p class="muted">${lang==="pt"?"Suas respostas":"Your answers"}: ${answers.map((a,i)=>copy[lang].q[i][1][a]).join(" · ")}</p></div><button class="btn ghost" id="again">${lang==="pt"?"Refazer diagnóstico":"Retake the guide"}</button>`;$("#again").onclick=()=>{answers=[];step=0;r.classList.remove("show");$("#wizard").style.display="block";renderStep()}}
document.addEventListener("DOMContentLoaded",renderStep);
