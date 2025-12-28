import sketch from 'sketch'
// import {temp} from "./util"
const {temp,add} =require(`./my-util`)
import UI from 'sketch'
// documentation: https://developer.sketchapp.com/reference/api/

export default function() {
  sketch.UI.message("It's alive 🙌") 
  var csvPath="null"
  
    sketch.UI.getInputFromUser(
    `Input csv path:`,
    {
      initialValue: `/Users/yongzhu/Downloads/1.csv`
    },
    (err,value)=>{
      if(err){
        return
      }
      csvPath=value;
      console.log("csvPath:"+csvPath)
      try{
        const nsData=NSData.dataWithContentsOfFile(csvPath);
        if(!nsData)return '';
        const nsString=NSString.alloc().initWithData_encoding(nsData,4);
        console.log(`nsString length:${nsString.length()}`)
        // sketch.UI.message('nsString length'+nsString)
        console.log(temp[1]);
        add();
        console.log(temp[1]);
        return
      }catch(e){
        console.error("read file filed",e);
        return ;
      }
      

    } 
  )

  
}
