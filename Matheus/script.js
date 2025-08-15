function mudarBotao(){ // Função que muda a mensagem quando o botão é clicado
  const mensagem=document.getElementById("mensagem"); // Seleciona o elemento com o id "mensagem"
    const button=document.getElementById("Titulo");
      
      const but=document.getElementById("botao");
      const verificarCupom ="diadecomprar";
      const testarCupom =document.getElementById("cupom").value;
      if(verificarCupom == testarCupom) {
        mensagem.innerHTML=" Parabéns, você acaba de ganhar 50% de desconto em todos os produtos. <br> Aproveite!";
        button.innerText="Ultimas unidades!"; 
        but.innerText="Quero aproveitar";
      }
      else{
        mensagem.innerHTML="Cupom inválido, tente novamente!";
      }
           
}
          