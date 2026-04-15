let s = "sachinoie"
 let o=0
let a =0

for(let i=0; i<s.length; i++){

   if(s[i]==='a'||s[i]==='e' || s[i]==='i' || s[i]==='o' || s[i]==='u'){
    a++
  }
  else{
    o++
  }

}console.log("vowels:" + a + " consonants: " + o)


let p ="sachinoie"

let q="*"
let c =""
for(let t of p){

    if(t==='a'||t==='e' || t==='i' || t==='o' || t==='u'){
        c= c+q}

        else{
            c+=t
        }

}
console.log(c)