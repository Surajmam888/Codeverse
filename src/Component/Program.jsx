import React from 'react'

const Program = () => {
  return (



    <div>
    program 1

    const str = "Suraj";
    let reversed = "";

   f or(let i = str.length-1; i>=0; i--){
      reversed += str[i];
      }
    console.log(reversed);



    Program 2

    const arr = [10, 45, 2, 89, 33];
    let max = arr[0]; 

    for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
    max = arr[i]; 
    }
    }
    console.log(max); 

    program 3
      
    let arr = [11,3,6,99,11,3,8,9,20] 

    let newArr = [...new Set(arr)];
      
    </div>
  )
}

export default Program
