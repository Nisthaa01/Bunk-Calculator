const check = () => {
 let held=Number(document.getElementById("held").value); // held is a var which stores the value input by the user in number
 let attended = Number(document.getElementById("attended").value);
 let result= document.getElementById("result");
  
 if (held<=0 || attended < 0 || attended>held){
    result.innerText="Please enter valid numbers";
    return;
 }

 const percent=(attended/held)*100;
 let message;

 if (percent>=75){
    let canBunk=Math.floor(attended/0.75 - held); // clac how many more classes i can skip and still keep 75% attendance.
    message= "You can bunk "  +canBunk+  " classes ";
 }else{
    let need = 3*held - 4* attended; // calc no of classes to be attended to score 75 % 
    message="Attend the next " +need+  " classes ";
 }

 result.innerText=percent.toFixed(2) + "% - " + message;
}