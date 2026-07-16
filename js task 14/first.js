let attendance = prompt("Enter a attendance please!");
let marks = prompt("Enter a marks please!");

if(attendance < 75 && marks < 40){
    alert("Fail due to both")
}else if(attendance < 75){
    alert("Poor attendance")
}else if(marks < 40){
    alert("Fail")
}else{
    alert("Pass")
}