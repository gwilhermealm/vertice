// const diaDaSemana= "segunda"
let diaDaSemana= "quarta";
// var ativida1 = "trabalho"
let atividade1 = "trabalho";
// var tempoatv1 = 8
 let tempoatv1 = 8;
// var ativida2 = "faculdade"
 let atividade2 = "faculdade";
// var tempoatv2 = 3
 let tempoatv2 = 3;
// var totaltempo = tempoatv1+tempoatv2
 let totaltempo = tempoatv1+tempoatv2;

switch (diaDaSemana){
    case "segunda":
    console.log(`primeira atividade do dia ${atividade1} durou ${tempoatv1}, segunda atividade ${atividade2} durou ${tempoatv2} o totall de tempo das duas atividade é ${totaltempo}`);


    break;
    case "terca":
     
     console.log(`primeira atividade do dia ${atividade1} durou ${tempoatv1}, segunda atividade ${atividade2} durou ${tempoatv2} o totall de tempo das duas atividade é ${totaltempo}`);



    break;

    case "quarta":
     atividade2= "estudar"
      tempoatv2=1
      totaltempo = tempoatv1+tempoatv2;
      console.log(`primeira atividade do dia ${atividade1} durou ${tempoatv1}, segunda atividade ${atividade2} durou ${tempoatv2} o totall de tempo das duas atividade é ${totaltempo}`);



    break;
    case "quinta":

    console.log(`primeira atividade do dia ${atividade1} durou ${tempoatv1}, segunda atividade ${atividade2} durou ${tempoatv2} o totall de tempo das duas atividade é ${totaltempo}`);

    break;
    case "sexta":
      atividade2= "estudar"
      tempoatv2=1
      console.log(`primeira atividade do dia ${atividade1} durou ${tempoatv1}, segunda atividade ${atividade2} durou ${tempoatv2} o totall de tempo das duas atividade é ${totaltempo}`);

    break;
    case "sabado":
          atividade1="trabalho"
          atividade2= "folga"
          tempoatv1=4
          tempoatv2=0
          totaltempo = tempoatv1+tempoatv2;

          console.log(`primeira atividade do dia ${atividade1} durou ${tempoatv1}, segunda atividade ${atividade2} durou ${tempoatv2} o totall de tempo das duas atividade é ${totaltempo}`);
    break;
    case "domingo":
     console.log("folga")

    break
    default:
       console.log("digite um dia da semana")
    break;
     







}

