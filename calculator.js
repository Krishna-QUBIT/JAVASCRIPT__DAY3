function Test_Case1()
{
    var number_1=document.getElementById("A").value 
    var number_2=document.getElementById("B").value 
    var res1=parseInt(number_1)+parseInt(number_2)
    document.getElementById("C").value=res1
}
function Test_Case2()
{
    var number_1=document.getElementById("A").value 
    var number_2=document.getElementById("B").value 
    var res1=parseInt(number_1)-parseInt(number_2)
    document.getElementById("C").value=res1
}
function Test_Case3()
{
    var number_1=document.getElementById("A").value 
    var number_2=document.getElementById("B").value 
    var res1=parseInt(number_1)*parseInt(number_2)
    document.getElementById("C").value=res1
}
function Test_Case4()
{
    var number_1=document.getElementById("A").value 
    var number_2=document.getElementById("B").value 
    var res1=parseInt(number_1)/parseInt(number_2)
    if(parseInt(number_2)==0){
       document.getElementById("C").value="INVALID"
    }
    else{
    document.getElementById("C").value=res1
    }
}