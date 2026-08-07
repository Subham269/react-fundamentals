import { add,multiply } from './greet.js'
import {readFile, writeFile} from 'fs/promises'
console.log(add(2,3));
console.log(multiply(2,3));

console.log('1')
setTimeout(()=> {
    console.log('2(delayed)')
},1000)
console.log(3)

function getUser(id)
{
    return new Promise((resolve,reject) => {
    console.log('Fetching user...')
    setTimeout(()=> {
        resolve({id:id,name:'Subham'})
    },2000);
    });
}
async function getuser()
{
    try{
        console.log('loading....')
        const user= await getUser(245)
        console.log(user)
        console.log('I was surprised to see!!')
    }
    catch(error)
    {
        console.log('You are mistaken : ', error)
    }  
}
getuser()
console.log('She smiled and looked at me!')


async function word()
{
    try{
        const data= await readFile('data.txt','utf8')
        console.log(data)
    }
    catch(error)
    {
        console.log("Hey we got made a mistake which means our lives have meaning :", error)
    }
}

async function word1()
{
    try{
        await writeFile('output.txt','Cusp of Absurdist Nhilism')
        const data= await readFile('output.txt','utf8')
        console.log(data)
    }
    catch(error)
    {
        console.log("Hey we got made a mistake which means our lives have meaning :", error)
    }
}
word()
word1()