/*
    O Que deve ser utilizado

    - Variáveis
    - Operadores
    - Laços de repetição
    - Estruturas de decisões

    ## Objetivo

    Crie uma variável para armazenar o nome e a quantidade de experiência (XP) de um herói, 
    depois utilize uma estrutura de decisão para apresentar alguma das mensagens abaixo:

    Se XP for menor do que 1.000 = Ferro                
    Se XP for entre 1.001 e 2.000 = Bronze              
    Se XP for entre 2.001 e 5.000 = Prata               
    Se XP for entre 5.001 e 7.000 = Ouro                
    Se XP for entre 7.001 e 8.000 = Platina             
    Se XP for entre 8.001 e 9.000 = Ascendente          
    Se XP for entre 9.001 e 10.000= Imortal             
    Se XP for maior ou igual a 10.001 = Radiante        

    ## Saída

    Ao final deve se exibir uma mensagem:
    "O Herói de nome **{nome}** está no nível de **{nivel}**"

*/

let heroes = [
    {nome:"Mulher Maravilha", xp:2500},
    {nome:"Homem de Ferro", xp:6800},
    {nome:"Homem-Aranha", xp:8200}, 
    {nome:"Capitão América", xp:1900},
    {nome:"Capitã Marvel", xp:11500},
    {nome:"Batman", xp:990},
    {nome:"Flash", xp:10000},
    {nome:"Pantera Negra", xp:7900}
    ]

    for(i=0; i<=7; i++) {
        if(heroes[i].xp <=1000){
            console.log("O Herói de Nome " + heroes[i].nome + " está no nível de Ferro")
        }else  if(heroes[i].xp >1000 && heroes[i].xp <=2000){
            console.log("O Herói de Nome " + heroes[i].nome + " está no nível de Bronze")
        }else  if(heroes[i].xp >2000 && heroes[i].xp <=5000){
            console.log("O Herói de Nome " + heroes[i].nome + " está no nível de Prata")
        }else  if(heroes[i].xp >5000 && heroes[i].xp <=7000){
            console.log("O Herói de Nome " + heroes[i].nome + " está no nível de Ouro")
        }else  if(heroes[i].xp >7000 && heroes[i].xp <=8000){
            console.log("O Herói de Nome " + heroes[i].nome + " está no nível de Platina")
        }else  if(heroes[i].xp >8000 && heroes[i].xp <=9000){
            console.log("O Herói de Nome " + heroes[i].nome + " está no nível de Ascendente")
        }else  if(heroes[i].xp >9000 && heroes[i].xp <=10000){
            console.log("O Herói de Nome " + heroes[i].nome + " está no nível de Imortal")
        }else  if(heroes[i].xp >=10001){
            console.log("O Herói de Nome " + heroes[i].nome + " está no nível de Radiante")
        }
    }



















