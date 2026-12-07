let marks = [85, 97, 44, 37, 76, 60];

//step1 travels through each item of array, basically check each item of arry
for (i=0; i < marks.length; i++){
    //step2 access and store 1st item from array
    let num = marks[i]; //marks[0] 1st time, marks[1] 2nd time
    let isPrime = true;

    //step3 check if item is not 1 or less then 1
    if(num <= 1){
        // console.log("not a prime no.");
        isPrime= false;
    }else{
        //step4 actual logic of mod
        //step 5 so we need second for loop for division
        //step6 condition in for should be always less then actual number, as per prime logic
        for(let j = 2; j<num; j++){
            //step 7 now we have value for division i.e. j use it
            //step 8  check if output of mod operation is equals to 0 then its not a prime number.
            if(num % j  === 0){
                isPrime =false;
                // console.log("not a prime no.");
                break;
            }
        }

    }

    if(isPrime){
        console.log("number is prime",num);
    }else{
        console.log("number is not prime",num)
    }



}