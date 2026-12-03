(() => {
  const guidance = {
    pt: {
      goals: {
        aprender:"Priorize conteúdos para iniciantes, com programa claro e possibilidade de experimentar antes de pagar.",
        trabalho:"Compare formações práticas, reputação do fornecedor e aplicação real no mercado.",
        negocio:"Procure soluções adequadas ao tamanho do negócio e confira custos recorrentes e limitações.",
        produtividade:"Comece por ferramentas simples; avalie facilidade de uso, privacidade e custo total."
      },
      levels:{
        "Estou começando":"Dê preferência a explicações passo a passo e suporte acessível.",
        "Já tenho alguma experiência":"Procure conteúdo intermediário e exemplos concretos.",
        "Quero avançar":"Verifique profundidade, atualização e evidências antes de investir."
      },
      budgets:{
        zero:"Comece por recursos gratuitos e não assuma compromissos recorrentes.",
        baixo:"Defina um limite e compare o preço final, renovação e política de reembolso.",
        flex:"Mesmo com orçamento flexível, compare alternativas e confirme todas as condições."
      },
      heading:"Sua orientação inicial",
      note:"Esta é uma orientação geral, não uma indicação de produto. Antes de comprar, confira evidências, custo total, suporte e condições."
    },
    en: {
      goals:{
        learn:"Prioritize beginner-friendly content, a clear curriculum, and a way to preview before paying.",
        career:"Compare practical training, provider reputation, and real-world applicability.",
        business:"Look for solutions suited to your business size and check recurring costs and limitations.",
        productivity:"Start with simple tools; assess usability, privacy, and total cost."
      },
      levels:{
        "I am starting":"Prefer step-by-step guidance and accessible support.",
        "I have some experience":"Look for intermediate material and concrete examples.",
        "I want to advance":"Check depth, freshness, and evidence before investing."
      },
      budgets:{
        free:"Start with free resources and avoid recurring commitments.",
        low:"Set a limit and compare the final price, renewal, and refund policy.",
        flexible:"Even with a flexible budget, compare alternatives and verify every term."
      },
      heading:"Your starting guidance",
      note:"This is general guidance, not a product endorsement. Check evidence, full costs, support and terms before buying."
    }
  };
  function init() {
    const form=document.querySelector("#radar-form");
    if(!form)return;
    const result=document.querySelector("#result");
    const lang=document.documentElement.lang.toLowerCase().startsWith("en")?"en":"pt";
    form.addEventListener("submit",function(event){
      event.preventDefault();
      const g=guidance[lang];
      const goal=form.querySelector("#goal");
      const level=form.querySelector("#level");
      const budget=form.querySelector("#budget");
      if(!goal||!level||!budget||!result)return;
      const title=document.createElement("strong");
      title.textContent=g.heading;
      const list=document.createElement("ul");
      [g.goals[goal.value],g.levels[level.value],g.budgets[budget.value]].filter(Boolean).forEach(function(value){
        const li=document.createElement("li");li.textContent=value;list.appendChild(li);
      });
      const note=document.createElement("p");note.className="muted";note.textContent=g.note;
      result.replaceChildren(title,list,note);
      result.classList.add("show");
      result.scrollIntoView({behavior:"smooth",block:"nearest"});
    });
  }
  document.addEventListener("DOMContentLoaded",init);
})();