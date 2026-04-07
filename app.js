function countPositivesSumNegatives(input) {
 
   if(input == null || input.length == 0){
        return [];
    }

    let positives = 0
    let negatives = 0 

     for (el of input) {
        if(el > 0) {
         positives = positives + 1
        } else {
        negatives = negatives + el
        }
     }
     return  [positives, negatives]
  
}
