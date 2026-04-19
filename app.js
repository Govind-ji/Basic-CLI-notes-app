const fs=require('fs');
const command=process.argv[2];
const input=process.argv[3];
const loadnotes=()=>{
    try{
        const data=fs.readFileSync('notes.json').toString();
        return JSON.parse(data);
    }catch(e){
        return []; 
    }
};
const savenotes=(notes)=>{
    fs.writeFileSync('notes.json',JSON.stringify(notes));
}
if(command==='add'){
    const notes=loadnotes();
    notes.push(input);
    savenotes(notes);
    console.log('Note added successfully!');
}
else if(command==='list'){
    const notes=loadnotes();
    console.log('Your Notes:');
    notes.forEach((note,index)=>{
        console.log(`${index+1}. ${note}`);
    });
}
else if(command==='delete'){
    const notes=loadnotes();
    notes=notes.filter(note=>note!==input);
    savenotes(notes);
    console.log('Note deleted successfully!');
}
else {
    console.log("Invalid command");
}
