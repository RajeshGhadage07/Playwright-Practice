let marks = [85, 97, 44, 37, 76, 60];
 for (i = 0; i < marks.length; i++){
     let num = marks[i];
     let isPrime = true;
     if(num <=1){
         isPrime= false;
     }else {
        for (let j=2; j<num; j++){
            if(num%j === 0){
                isPrime = false;
                break;
            }
         }
     }
     if(isPrime){
         console.log("Prime number:" , num)
     }else{
         console.log(num, "is not prime number")
     }
    }