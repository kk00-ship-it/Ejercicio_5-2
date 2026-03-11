function Init() {

    let num1 = parseFloat(document.getElementById("num1").value);
    let num2 = parseFloat(document.getElementById("num2").value);

    let X = Maxim(num1,num2);
    document.getElementById("output").innerHTML = X;
}



function Maxim(a,b){

        if(a>b){
            result = a;
        }else{
            result = b;
        }

        return result;
    }

        