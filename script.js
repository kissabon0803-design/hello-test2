let count =0;
document.getElementById("button1").addEventListener("click",function(){
    const name = document.getElementById("input").value;
if (name === ""){
   document.getElementById("result").textContent = "-------";
} else {
  document.getElementById("result").textContent = name
}
});



document.getElementById("up").addEventListener("click",function(){
count ++;
document.getElementById("num").textContent = "フォロワー" + count + "人";
});
document.getElementById("down").addEventListener("click",function(){
    if (count > 0){
count --;
    }
document.getElementById("num").textContent = "フォロワー" + count + "人";
});
document.getElementById("reset").addEventListener("click",function(){
count =0;
    document.getElementById("num").textContent = "フォロワー" + count + "人";
});

