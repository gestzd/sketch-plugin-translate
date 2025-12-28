import sketch from 'sketch'
import {UI} from 'sketch/ui'
const fs=require('@skpm/fs')
const path=require('path')
const temp={1:1,2:"b",3:"c"}
const {Readable}=require('stream')
const csv=require('csv-parser')
let csvCache={}     

  
export function translate(stringId,langCode,callback){
    console.log("translate function enter")
    var isCsvCacheValid= !(Object.keys(csvCache).length===0)
    if(isCsvCacheValid){
        //继续后续操作
        

    }else{
        
        // var filePath=readCsvPath();
        // var csvObj=parseCsv(filePath);
        // if(Object.keys(csvObj).length===0){
        //     sketch.UI.getInputFromUser(
        //         "input csv file path",
        //         {
        //             initialValue:'/Users/yongzhu/Downloads/translation.csv'
        //         },
        //         (err,value)=>{
        //             if(err){
        //                 console.log(err)
        //                 return false;
        //             }else{
        //                 console.log(`value:${value}`)
        //                 saveCsvPath(value);
        //                 filePath=readCsvPath();
        //                 parseCsv(filePath);
                        
        //                 return true;
        //             }
        //         }

        //     )


        // }else{
        //     // callback(csvObj);
        //     if(typeof callback==="function"){
        //         callback(csvObj)
        //     }else{
        //         console.log("callback error")
        //     }
        // }
        
            sketch.UI.getInputFromUser(
                "input csv file path",
                {
                    initialValue:'/Users/yongzhu/Downloads/translation.csv'
                },
                (err,value)=>{
                    if(err){
                        console.log(err)
                        return false;
                    }else{
                        console.log(`value:${value}`)
                        saveCsvPath(value);
                        var filePath=readCsvPath();
                        parseCsv(filePath,"txt_hello26","eng13",callback);
                        
                        return true;
                    }
                }

            )


    }


}
export function readCsvPath(){
    // const pluginRootPath=path.resolve(__dirname,"..")
    
    const jsonFilePath=path.join(NSHomeDirectory(),"Library/Application Support/com.bohemiancoding.sketch3/Plugins/my-plugin/config.json")
    console.log(`getSavedCsvPath:${jsonFilePath}`)
    if(!fs.existsSync(jsonFilePath)){
        console.log(`csv path not exist,${jsonFilePath}`)
        return ""
    }else{
        const jsonContent=fs.readFileSync(jsonFilePath,'utf8');
        const config=jsonContent?JSON.parse(jsonContent):{};
        const savedPath=config.savedPath||null;
        console.log(`get saved csv path:${savedPath}`)


        return savedPath;

    }
    
}
function saveCsvPath(savedCsvPathValue){
    try{
        let config={};
        const jsonFilePath=path.join(NSHomeDirectory(),"Library/Application Support/com.bohemiancoding.sketch3/Plugins/my-plugin/config.json")
        if(fs.existsSync(jsonFilePath)){
            const jsonContent=fs.readFileSync(jsonFilePath,'utf8');
            config=jsonContent?JSON.parse(jsonContent):{};
        }else{

        }
        config.savedPath=savedCsvPathValue;
        console.log(`savedCsvPathValue:${config.savedPath}`)
        fs.writeFileSync(jsonFilePath,JSON.stringify(config,null,2),"utf8");
        return true;

    }catch(e){
        console.error(`save csv path file`,e)
        return false;
    }


}

export function parseCsv(filePath,stringId,langCode,callback){
    const results={}
    let headerArray=[]
    console.log("parseCsv function enter")
    const nsData=NSData.dataWithContentsOfFile(filePath);
    if(!nsData)return '';
    const nsString=NSString.alloc().initWithData_encoding(nsData,4);
    console.log(`nsString length:${nsString.length()}`)
    const csvContent=String(nsString);
    const readableStream=new Readable();
    readableStream._read=()=>{};
    readableStream.push(csvContent);
    readableStream.push(null);

    readableStream.pipe(csv(
        {
            separator:',',
            strict:false
        }
        ))
        .on('headers',(headers)=>{
            headerArray=headers;
            headerArray.forEach((item)=>{
                console.log(`heads:${item}`)
            })

        })
        .on('data',(data)=>{
            const {id,...translations}=data;
            results[id]=translations;
        })
        .on('end',()=>{
            const parseCount=Object.keys(results).length;
            console.log(`parse result length: ${parseCount}`)
            try{
                const binaryCacheePath=path.join(NSHomeDirectory(),"Library/Application Support/com.bohemiancoding.sketch3/Plugins/my-plugin/translation_cache.bin")
                const jsonStr=JSON.stringify(results)
                const buffer=Buffer.from(jsonStr,'utf8')

                const nsData=NSData.alloc().initWithBytes_length(buffer,buffer.length);
                nsData.writeToFile_atomically(binaryCacheePath,true);
                console.log('bytes cache saved')

                const nsData2=NSData.dataWithContentsOfFile(binaryCacheePath);
                const buffer2=Buffer.from(nsData2.bytes(),nsData2.length());
                const jsonStr2=buffer.toString('utf8');
                const results2=JSON.parse(jsonStr2)||{};
                const parseCount2=Object.keys(results2).length;
                console.log(`rebuild types successful ${parseCount2}`)
                const targetTranslations=results[stringId?.trim()];
                // const targetTranslations=results[stringId];
                console.log(`targetTranslations:${targetTranslations}`)
                const targetText=targetTranslations[langCode?.trim()]
                // const targetText=targetTranslations[langCode]
                console.log(`targetText:${targetText}`)


                callback(targetText);


            }catch(err){
                console.error('bytes saved error',err.message)
            }
            


        })
        .on('error',(err)=>{
            console.error('parse error',err.message)
        })


    
}

export default function onRun(){
    // translate(null,null,null)
    console.log("onRun")
}

// module.exports= {temp,add}
// module.exports = { temp, add, loadCount };