const prompt=require("prompt-sync")();
const Menu=`
0:stop
1:Addition (+)
2:Soustraction (-)
3:Multiplication (*)
4:Division (/)
5:Puissance
6:Racine carrée
7:Factorielle
8:l’historique des calculs

`
console.log(Menu);

let tab=[];


while(true){
 let commend=Number(prompt("entree un nomber : "));
if(commend===0){
    console.log("message d'erreur approprié.")
    break;
}


  

let a=Number(prompt("entere premier nomber : "));
let b=Number(prompt("entere deuxiem nomber : "));

  function Addition(){
  let somme= a+b;
      console.log(somme);
      tab.push(somme);
  
}
  function Soustraction (){
    let naqiss= a-b;
      console.log(naqiss);
      tab.push(naqiss);
}

  function Multiplication (){
  let darb=a*b;
      console.log(darb);
      tab.push(darb);
}

  function Division(){
  let qissma=a/b;
      console.log(qissma);
      tab.push(qissma);
}

  function Puissance(){
  let ouss=a**b;
// let ouss=Math.pow(a,b);
      console.log(ouss);
      tab.push(ouss);
}

  function Racinecarrée (){
    let carre=Math.sqrt(a)
      let Racine=Math.sqrt(b)
      console.log(carre);
      console.log(Racine);
      tab.push(carre);
      tab.push(Racine);

}

  function Factorielle(n){

    if (n < 0) {
        console.log("Erreur : nombre négatif");
        return;
    }

    let result = 1;
    for (let i = 1; i <= n; i++) {
        result *= i;
    }
    console.log(result);
     
    tab.push(result);
}

function stocktab(){

console.log(tab)

}

switch(commend){
    case 1:
Addition();
break;
    case 2:
Soustraction();
break;
    case 3:
Multiplication();
break;
    case 4:
Division();
break; 
    case 5:
Puissance();
break; 
    case 6:
Racinecarrée();
break;    
    case 7:
console.log( Factorielle(a));

break;  
case 8: 
stocktab();
break;                        
}
     



}



