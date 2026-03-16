///////////////1////////////////

let s="Hello";
let s2="World";
document.write(s.concat(" ",s2));

document.writeln(`<br>`)
document.writeln(`<br>`)

//////////////////2//////////////////

let s3="JavaScript";
let a=s3.length;

document.write(a);

document.writeln(`<br>`)
document.writeln(`<br>`)

////////////////3///////////////

let s4="Programming";

document.write(s4.at(0));

document.writeln(`<br>`)
document.writeln(`<br>`)

//////////////4//////////////

let s5="Coding is fun";

document.write(s5.substr(0,6));

document.writeln(`<br>`)
document.writeln(`<br>`)

////////////////////5///////////

let s6="cat";

document.write(s6.replace("a", "e"))

document.writeln(`<br>`)
document.writeln(`<br>`)

//////////////////6//////////////

let s7="javascript";

document.write(s7.toUpperCase())

document.writeln(`<br>`)
document.writeln(`<br>`)

/////////////////7///////////////


let s8="apple, banana, orange";

document.write(s8.split(","))
console.log(s8.split(","));

document.writeln(`<br>`)
document.writeln(`<br>`)

/////////////8////////////////

let a1=["hello", "world"];

document.write(a1.join(" "))

document.writeln(`<br>`)
document.writeln(`<br>`)

////////////////9///////////////

let s9=" hello world ";

document.write(s9.trim());

document.writeln(`<br>`)
document.writeln(`<br>`)


////////////////10/////////////////

let s10="hello world";

document.write(s10.includes("world"));

document.writeln(`<br>`)
document.writeln(`<br>`)

////////////////////11//////////////////

let s11 ="hello";

document.write(s11.split("").reverse().join(""));

document.writeln(`<br>`)
document.writeln(`<br>`)

////////////////12////////////////


let s12="elephant";

document.write(s12.split("e").length - 1);

document.writeln(`<br>`)
document.writeln(`<br>`)

///////////////////13//////////////////

let s13="racecar";

let s14=s13.split("").reverse().join("");

if(s13 === s14)
    document.write("true")
else
    document.writeln("false");

document.writeln(`<br>`)
document.writeln(`<br>`)

///////////////////14////////////

 let s15 = "hello world";

let s16= s15.split(" ");

s16[0]=s16[0].at(0).toUpperCase()+s16[0].slice(1);
s16[1]=s16[1].at(0).toUpperCase()+s16[1].slice(1);

document.write(s16.join(" "));



document.writeln(`<br>`);
document.writeln(`<br>`);

////////////////////15/////////////////

let n=1234.5678;

document.write(n.toFixed(2));

document.writeln(`<br>`);
document.writeln(`<br>`);

/////////////////16/////////////

let s17="There are 3 apples and 2 oranges";

document.write(s17.match(/\d+/g));

document.writeln(`<br>`);
document.writeln(`<br>`);

////////////////17/////////////////

let email="example@email.com";

if (email.includes('@') && email.includes('.'))
document.write("true")

else
    document.write("false")


document.writeln(`<br>`);
document.writeln(`<br>`);

////////////////18////////////////////

let s18 = "This is a bad word";

document.writeln(s18.replace("bad","good"))

document.writeln(`<br>`);
document.writeln(`<br>`);

///////////////////19/////////////////////

let s19="aabbc";
let result="";

for(let char of s19){
    if (!result.includes(char))
        result+=char;
}

document.write(result);


document.writeln(`<br>`);
document.writeln(`<br>`);

/////////////////20/////////////////

let s20 = "hello";

document.write(s20.split("").sort().join(""))

document.writeln(`<br>`);
document.writeln(`<br>`);

/////////////////////21////////////////

let s21="listen";
let ss21="silent";

if(s21.split("").sort().join("") === ss21.split("").sort().join("")){
    document.write("true");
}
else{
document.write("false");
}

document.writeln(`<br>`);
document.writeln(`<br>`);

////////////////22//////////////////////

let s22="The quick brown fox";

document.write(s22.split(" ").reverse().join(" "))

document.writeln(`<br>`);
document.writeln(`<br>`);

////////////////////23/////////////////

let s23="Web development is fascinating";

let longest=s23.split(" ").reduce((a,b) => a.length >=b.length ? a:b);
document.write(longest);

document.writeln(`<br>`);
document.writeln(`<br>`);
///////////////////24//////////////////

let s24="A man, a plan, a canal, Panama!";

let clean="";

for(let i =0; i<s24; i++){
    let char = s24[i].toLowerCase();
    if (char >="a" && char <="z"){
        clean += char;
    }
}

let rever = clean.split("").reverse().join("");
if (clean === rever){
    document.write("Palindrome")
}
else{
    document.write("Not a Palindrome")
}

document.writeln(`<br>`);
document.writeln(`<br>`);
//////////////////////25///////////////

let s25="mississippi";
let chars=[];
let counts=[];

for(let char of s25){
    let index = chars.indexOf(char);

    if (index===-1){
        chars.push(char);
        counts.push(1);
    }
    else {
        counts[index]++;
    }
}

for (let i = 0; i < chars.length; i++) {
    document.write(chars[i] + ": " + counts[i] + " | ");}

document.writeln(`<br>`);
document.writeln(`<br>`);

/////////////////26////////////////////

let s26="Hello World";

s26=s26.replaceAll("a",1);
s26=s26.replaceAll("e",2);
s26=s26.replaceAll("i",3);
s26=s26.replaceAll("o",4);
s26=s26.replaceAll("u",5);

document.writeln(s26);

document.writeln(`<br>`);
document.writeln(`<br>`);

///////////////////////27///////////////

let s27="JavaScript is fun";

document.write(s27.startsWith("Java"));

document.writeln(`<br>`);
document.writeln(`<br>`);

////////////////////28///////////////////

let s28="img.png";

document.write(s28.endsWith("png"));

document.writeln(`<br>`);
document.writeln(`<br>`);

///////////////////////29/////////////////

let s29="ha";

document.write(s29.repeat(3))

document.writeln(`<br>`);
document.writeln(`<br>`);

/////////////////////30//////////////////

let s30= "Hello World";

document.write(s30.indexOf("o"))

document.writeln(`<br>`);
document.writeln(`<br>`);